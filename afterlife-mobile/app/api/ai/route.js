// 섬지기 AI 할 일 추천 — 로그인한 사용자만, 서버에서 Claude API를 호출해요.
export const dynamic = 'force-dynamic';

const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qzalsgkdzggyxljhqmjy.supabase.co';
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_ZwVZw2GRtE-5CcyPtI1bXg_orOAOh0s';
const MODEL = process.env.AI_MODEL || 'claude-haiku-5-5';
const ACTIONS = ['journal', 'mood', 'album', 'play', 'comm', 'write', 'walk', 'rest', 'help'];
const DAILY_LIMIT = 40;
const usage = new Map(); // 인스턴스별 간단한 하루 사용량 제한

async function userOf(token) {
  const r = await fetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_KEY, Authorization: `Bearer ${token}` } });
  if (!r.ok) return null;
  return r.json();
}

function buildPrompt(digest, prev) {
  return `당신은 반려동물과 함께하거나 떠나보낸 보호자의 마음을 돌보는 앱 'AFTER LIFE'의 섬지기입니다. 아래 기록(JSON)을 읽고 오늘 하루를 위한 짧은 쪽지를 만드세요.
규칙: 한국어, 따뜻하고 담백한 존댓말. 진단·훈계·과장 금지. 슬픔을 서둘러 극복하라고 하지 말 것. 기록에 없는 사실을 지어내지 말 것.
자해나 극단적인 생각의 신호가 보이면 todos 첫 항목을 action "help"로 하고 전문 상담 연결을 부드럽게 권할 것.
todos는 정확히 3개, action은 ${ACTIONS.join('|')} 중 하나, title은 18자 이내의 구체적인 행동 문장.${prev.length ? `\n이전에 추천한 것(${prev.join(', ')})과는 겹치지 않는 새로운 제안을 할 것.` : ''}
JSON만 출력: {"greeting":"36자 이내","insight":"기록에서 읽힌 흐름 한 문장(50자 이내)","todos":[{"action":"..","title":".."}]}
기록: ${JSON.stringify(digest).slice(0, 6000)}`;
}

export async function POST(req) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: 'ai_off' }, { status: 503 });
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return Response.json({ error: 'login_required' }, { status: 401 });
  const user = await userOf(token).catch(() => null);
  if (!user || !user.id) return Response.json({ error: 'login_required' }, { status: 401 });

  const day = new Date().toISOString().slice(0, 10);
  const uk = `${user.id}:${day}`;
  const n = (usage.get(uk) || 0) + 1;
  if (n > DAILY_LIMIT) return Response.json({ error: 'limit' }, { status: 429 });
  usage.set(uk, n);
  if (usage.size > 5000) usage.clear();

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'bad_request' }, { status: 400 }); }
  const digest = body && typeof body.digest === 'object' ? body.digest : {};
  const prev = Array.isArray(body && body.prev) ? body.prev.filter((x) => typeof x === 'string').slice(0, 6).map((x) => x.slice(0, 30)) : [];

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL, max_tokens: 500, temperature: 1, messages: [{ role: 'user', content: buildPrompt(digest, prev) }] }),
  }).catch(() => null);
  if (!r || !r.ok) return Response.json({ error: 'upstream' }, { status: 502 });
  const j = await r.json();
  const text = (j.content || []).map((c) => c.text || '').join('');
  try {
    const v = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    const todos = (v.todos || []).filter((t) => t && ACTIONS.includes(t.action) && typeof t.title === 'string').slice(0, 3).map((t) => ({ action: t.action, title: t.title.slice(0, 24) }));
    if (todos.length < 3) throw new Error('short');
    return Response.json({ greeting: String(v.greeting || '').slice(0, 60), insight: String(v.insight || '').slice(0, 80), todos });
  } catch {
    return Response.json({ error: 'parse' }, { status: 502 });
  }
}
