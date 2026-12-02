-- AFTER LIFE 백엔드 스키마 (Supabase)
-- 프로필 · 개인 기록 동기화 · 커뮤니티 · 공동 보호자 · 사진 저장소

-- ---------- 프로필 (커뮤니티에 보이는 닉네임/캐릭터) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nick text not null default '보호자' check (char_length(nick) <= 20),
  av jsonb,
  pet jsonb,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profiles: anyone can read" on public.profiles for select to anon, authenticated using (true);
create policy "profiles: insert own" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles: update own" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- ---------- 개인 기록 (아이 정보 · 마음 · 일기 · 앨범 · 편지 등, 한 덩어리 JSON) ----------
create table if not exists public.user_data (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
create policy "user_data: read own" on public.user_data for select to authenticated using (user_id = (select auth.uid()));
create policy "user_data: insert own" on public.user_data for insert to authenticated with check (user_id = (select auth.uid()));
create policy "user_data: update own" on public.user_data for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "user_data: delete own" on public.user_data for delete to authenticated using (user_id = (select auth.uid()));

-- ---------- 커뮤니티 ----------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  board text not null check (board in ('b0','b1','b2','b3','b4')),
  body text not null check (char_length(body) between 1 and 1000),
  media jsonb not null default '[]'::jsonb,
  flower_count int not null default 0,
  comment_count int not null default 0,
  report_count int not null default 0,
  created_at timestamptz not null default now(),
  edited_at timestamptz
);
create index if not exists posts_created_idx on public.posts (created_at desc);
create index if not exists posts_user_idx on public.posts (user_id);
alter table public.posts enable row level security;
create policy "posts: read visible" on public.posts for select to anon, authenticated using (report_count < 3 or user_id = (select auth.uid()));
create policy "posts: insert own" on public.posts for insert to authenticated with check (user_id = (select auth.uid()));
create policy "posts: update own" on public.posts for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "posts: delete own" on public.posts for delete to authenticated using (user_id = (select auth.uid()));
-- 카운트 칸은 트리거만 바꿀 수 있게
revoke update on public.posts from anon, authenticated;
grant update (board, body, media, edited_at) on public.posts to authenticated;

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at);
create index if not exists comments_user_idx on public.comments (user_id);
alter table public.comments enable row level security;
create policy "comments: anyone can read" on public.comments for select to anon, authenticated using (true);
create policy "comments: insert own" on public.comments for insert to authenticated with check (user_id = (select auth.uid()));
create policy "comments: delete own" on public.comments for delete to authenticated using (user_id = (select auth.uid()));

create table if not exists public.flowers (
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index if not exists flowers_user_idx on public.flowers (user_id);
alter table public.flowers enable row level security;
create policy "flowers: read own" on public.flowers for select to authenticated using (user_id = (select auth.uid()));
create policy "flowers: insert own" on public.flowers for insert to authenticated with check (user_id = (select auth.uid()));
create policy "flowers: delete own" on public.flowers for delete to authenticated using (user_id = (select auth.uid()));

create table if not exists public.reports (
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  reason text,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index if not exists reports_user_idx on public.reports (user_id);
alter table public.reports enable row level security;
create policy "reports: insert own" on public.reports for insert to authenticated with check (user_id = (select auth.uid()));

create or replace function public.bump_post_counts() returns trigger
language plpgsql security definer set search_path = '' as $$
declare d int := case when tg_op = 'INSERT' then 1 else -1 end;
        pid uuid := coalesce(new.post_id, old.post_id);
begin
  if tg_table_name = 'flowers' then
    update public.posts set flower_count = greatest(0, flower_count + d) where id = pid;
  elsif tg_table_name = 'comments' then
    update public.posts set comment_count = greatest(0, comment_count + d) where id = pid;
  elsif tg_table_name = 'reports' then
    update public.posts set report_count = report_count + d where id = pid;
  end if;
  return null;
end $$;
revoke execute on function public.bump_post_counts() from public, anon, authenticated;
create trigger flowers_count after insert or delete on public.flowers for each row execute function public.bump_post_counts();
create trigger comments_count after insert or delete on public.comments for each row execute function public.bump_post_counts();
create trigger reports_count after insert on public.reports for each row execute function public.bump_post_counts();

-- ---------- 공동 보호자 (초대 코드로 아이 정보·사진을 함께 보기) ----------
create table if not exists public.shared_pets (
  code text primary key check (code ~ '^AL-[A-Z0-9]{4}$'),
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  pet jsonb not null,
  photos jsonb not null default '[]'::jsonb,
  albums jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists shared_pets_owner_idx on public.shared_pets (owner);
create table if not exists public.pet_members (
  code text not null references public.shared_pets on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (code, user_id)
);
create index if not exists pet_members_user_idx on public.pet_members (user_id);
alter table public.shared_pets enable row level security;
alter table public.pet_members enable row level security;
create policy "shared_pets: owner or member can read" on public.shared_pets for select to authenticated
  using (owner = (select auth.uid()) or exists (select 1 from public.pet_members m where m.code = shared_pets.code and m.user_id = (select auth.uid())));
create policy "shared_pets: insert own" on public.shared_pets for insert to authenticated with check (owner = (select auth.uid()));
create policy "shared_pets: update own" on public.shared_pets for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create policy "shared_pets: delete own" on public.shared_pets for delete to authenticated using (owner = (select auth.uid()));
create policy "pet_members: read own" on public.pet_members for select to authenticated using (user_id = (select auth.uid()));
create policy "pet_members: leave" on public.pet_members for delete to authenticated using (user_id = (select auth.uid()));

-- 초대 코드로 참여 (코드를 아는 사람만 들어올 수 있도록 함수로만 참여)
create or replace function public.join_pet(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r public.shared_pets;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  select * into r from public.shared_pets where code = upper(p_code);
  if not found then raise exception 'not_found'; end if;
  if r.owner = auth.uid() then raise exception 'own_pet'; end if;
  insert into public.pet_members (code, user_id) values (r.code, auth.uid()) on conflict do nothing;
  return jsonb_build_object('code', r.code, 'owner', r.owner, 'pet', r.pet, 'photos', r.photos, 'albums', r.albums, 'updated_at', r.updated_at,
    'owner_nick', (select nick from public.profiles where id = r.owner));
end $$;
revoke execute on function public.join_pet(text) from public, anon;
grant execute on function public.join_pet(text) to authenticated;

-- ---------- 사진 저장소 ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community', 'community', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- 내 사진: 내 폴더({user_id}/...)만 읽고 쓰기
create policy "photos: own folder" on storage.objects for all to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
-- 공동 보호자: 함께하는 아이의 주인 폴더 사진 읽기
create policy "photos: co-guardian read" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and exists (
    select 1 from public.pet_members m join public.shared_pets s on s.code = m.code
    where m.user_id = (select auth.uid()) and s.owner::text = (storage.foldername(name))[1]));
-- 커뮤니티 사진: 누구나 보기(공개 버킷), 올리기/지우기는 내 폴더만
create policy "community: upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'community' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "community: delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'community' and (storage.foldername(name))[1] = (select auth.uid())::text);
