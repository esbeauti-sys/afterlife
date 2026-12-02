// 앱이 Supabase에 연결할 때 쓰는 공개 설정 (공개 키라서 브라우저에 내려가도 괜찮아요)
export const dynamic = 'force-dynamic';

const URL_DEFAULT = 'https://qzalsgkdzggyxljhqmjy.supabase.co';
const KEY_DEFAULT = 'sb_publishable_ZwVZw2GRtE-5CcyPtI1bXg_orOAOh0s';

export function GET() {
  return Response.json(
    {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL || URL_DEFAULT,
      key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || KEY_DEFAULT,
      ai: !!process.env.ANTHROPIC_API_KEY,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
