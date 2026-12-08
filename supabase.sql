-- شغّل هذا الملف كاملاً في Supabase > SQL Editor
create table public.profiles(id uuid primary key references auth.users on delete cascade, email text, is_admin boolean default false, created_at timestamptz default now());
create table public.logs(id text primary key, user_id uuid not null references auth.users on delete cascade default auth.uid(), type text not null, data jsonb not null, created_at timestamptz default now());
create index on public.logs(user_id, created_at desc);
alter table public.profiles enable row level security;
alter table public.logs enable row level security;
create or replace function public.is_admin() returns boolean language sql security definer set search_path=public stable as $$ select coalesce((select is_admin from public.profiles where id=auth.uid()),false) $$;
create policy "own profile" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "own logs read" on public.logs for select using (user_id=auth.uid() or public.is_admin());
create policy "own logs insert" on public.logs for insert with check (user_id=auth.uid());
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into public.profiles(id,email) values(new.id,new.email); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
-- بعد أن تنشئ حسابك داخل التطبيق، اجعل نفسك مشرفاً (بدّل الإيميل):
-- update public.profiles set is_admin=true where email='you@example.com';
