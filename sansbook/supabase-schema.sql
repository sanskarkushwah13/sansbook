create or replace function public.generate_sansbook_account_code()
returns text language plpgsql set search_path = '' as $$
begin
  return 'SB-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
end;
$$;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null default 'reader' check (role in ('reader', 'author', 'admin')),
  account_code text unique default public.generate_sansbook_account_code(),
  phone text unique,
  email text,
  has_password boolean not null default false,
  preferred_channel text not null default 'email_otp',
  created_at timestamptz not null default now()
);

create table if not exists otp_challenges (
  id uuid primary key default gen_random_uuid(),
  identifier text not null,
  channel text not null check (channel in ('email', 'whatsapp', 'sms')),
  code_hash text not null,
  attempts int not null default 0,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists otp_challenges_lookup_idx on otp_challenges (identifier, channel, created_at desc);
alter table otp_challenges enable row level security;

create table if not exists books (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete set null,
  title text not null,
  author text not null,
  category text not null,
  tags text[] not null default '{}',
  language text not null default '',
  license text not null default 'Original Work (Owned)',
  doc_format text not null default 'text',
  folder_path text not null default 'repository/authors/general',
  description text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  file_name text,
  file_type text,
  file_url text,
  storage_path text,
  file_size bigint not null default 0,
  rights_confirmed boolean not null default false,
  chapters jsonb not null default '[]'::jsonb,
  views int not null default 0,
  downloads int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists library_items (
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  shelf text not null default 'want' check (shelf in ('want', 'reading', 'finished')),
  created_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

create table if not exists reading_progress (
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  page int not null default 0,
  percentage numeric not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

create table if not exists bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  page int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  page int not null default 0,
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists highlights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  page int not null default 0,
  text text not null,
  created_at timestamptz not null default now()
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references profiles(id) on delete set null,
  book_id uuid references books(id) on delete cascade,
  email text not null,
  reason text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  book_id uuid references books(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  reviewer_name text not null,
  rating int not null check (rating between 1 and 5),
  comment text not null default '',
  created_at timestamptz not null default now(),
  unique (book_id, user_id)
);

-- Foreign key & query indexes
create index if not exists books_owner_id_idx on books (owner_id);
create index if not exists books_status_idx on books (status);
create index if not exists library_items_book_id_idx on library_items (book_id);
create index if not exists reading_progress_book_id_idx on reading_progress (book_id);
create index if not exists bookmarks_user_book_idx on bookmarks (user_id, book_id);
create index if not exists bookmarks_book_id_idx on bookmarks (book_id);
create index if not exists notes_user_book_idx on notes (user_id, book_id);
create index if not exists notes_book_id_idx on notes (book_id);
create index if not exists highlights_user_book_idx on highlights (user_id, book_id);
create index if not exists highlights_book_id_idx on highlights (book_id);
create index if not exists reports_book_id_idx on reports (book_id);
create index if not exists reports_reporter_id_idx on reports (reporter_id);
create index if not exists reviews_user_id_idx on reviews (user_id);

alter table profiles enable row level security;
alter table books enable row level security;
alter table library_items enable row level security;
alter table reading_progress enable row level security;
alter table bookmarks enable row level security;
alter table notes enable row level security;
alter table highlights enable row level security;
alter table reports enable row level security;
alter table reviews enable row level security;

create policy "profiles read own" on profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles create own" on profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "profiles update own" on profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "approved books are public" on books
  for select to anon, authenticated
  using (
    status = 'approved'
    or owner_id = (select auth.uid())
    or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin')
  );
create policy "authors create books" on books
  for insert to authenticated
  with check (owner_id = (select auth.uid()) and rights_confirmed = true);
create policy "visitors create pending books" on books
  for insert to anon
  with check (owner_id is null and status = 'pending' and rights_confirmed = true);
create policy "owners or admins update books" on books
  for update to authenticated
  using (
    owner_id = (select auth.uid())
    or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin')
  )
  with check (
    owner_id = (select auth.uid())
    or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin')
  );
create policy "owners or admins delete books" on books
  for delete to authenticated
  using (
    owner_id = (select auth.uid())
    or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin')
  );

create policy "own library all" on library_items
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own progress all" on reading_progress
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own bookmarks all" on bookmarks
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own notes all" on notes
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own highlights all" on highlights
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "reports can be created" on reports
  for insert to anon, authenticated
  with check (length(trim(email)) > 0 and length(trim(reason)) > 0);
create policy "reporters or admins read reports" on reports
  for select to authenticated
  using (
    reporter_id = (select auth.uid())
    or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin')
  );
create policy "admins update reports" on reports
  for update to authenticated
  using (exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'))
  with check (exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'));
create policy "admins delete reports" on reports
  for delete to authenticated
  using (exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'));

create policy "reviews are public" on reviews
  for select to anon, authenticated using (true);
create policy "own reviews write" on reviews
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own reviews update" on reviews
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own reviews delete" on reviews
  for delete to authenticated
  using (user_id = (select auth.uid()));

-- Storage setup:
insert into storage.buckets (id, name, public)
values ('ebooks', 'ebooks', true)
on conflict (id) do nothing;

create policy "ebooks public read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'ebooks');
create policy "ebooks auth upload" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'ebooks');
create policy "ebooks auth update" on storage.objects
  for update to authenticated
  using (bucket_id = 'ebooks')
  with check (bucket_id = 'ebooks');
create policy "ebooks auth delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'ebooks');

create or replace function public.increment_book_views(book_uuid uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.books set views = views + 1 where id = book_uuid and status = 'approved';
end;
$$;

create or replace function public.increment_book_downloads(book_uuid uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.books set downloads = downloads + 1 where id = book_uuid and status = 'approved';
end;
$$;

grant execute on function public.increment_book_views(uuid) to anon, authenticated;
grant execute on function public.increment_book_downloads(uuid) to anon, authenticated;

-- Research News Community Blogs & Comments
create table if not exists community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  author_name text not null check (char_length(trim(author_name)) between 1 and 120),
  title text not null check (char_length(trim(title)) between 2 and 240),
  topic text not null default 'AI & LLMs',
  why_created text not null default '',
  body text not null check (char_length(trim(body)) between 10 and 20000),
  reference_url text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists community_comments (
  id uuid primary key default gen_random_uuid(),
  item_key text not null check (char_length(trim(item_key)) between 1 and 300),
  item_title text not null default '',
  user_id uuid references profiles(id) on delete set null,
  author_name text not null check (char_length(trim(author_name)) between 1 and 120),
  comment_type text not null default 'discussion' check (comment_type in ('discussion', 'why_it_exists', 'how_it_works', 'critique')),
  body text not null check (char_length(trim(body)) between 2 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists community_posts_created_idx on community_posts (created_at desc);
create index if not exists community_posts_user_id_idx on community_posts (user_id);
create index if not exists community_posts_topic_idx on community_posts (topic);
create index if not exists community_comments_item_idx on community_comments (item_key, created_at desc);
create index if not exists community_comments_user_id_idx on community_comments (user_id);

alter table community_posts enable row level security;
alter table community_comments enable row level security;

create policy "community posts are public" on community_posts
  for select to anon, authenticated using (true);
create policy "authenticated users create community posts" on community_posts
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "visitors create guest community posts" on community_posts
  for insert to anon with check (user_id is null);
create policy "owners or admins update community posts" on community_posts
  for update to authenticated
  using (user_id = (select auth.uid()) or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'))
  with check (user_id = (select auth.uid()) or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'));
create policy "owners or admins delete community posts" on community_posts
  for delete to authenticated
  using (user_id = (select auth.uid()) or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'));

create policy "community comments are public" on community_comments
  for select to anon, authenticated using (true);
create policy "authenticated users create comments" on community_comments
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "visitors create guest comments" on community_comments
  for insert to anon with check (user_id is null);
create policy "owners or admins delete comments" on community_comments
  for delete to authenticated
  using (user_id = (select auth.uid()) or exists (select 1 from profiles where profiles.id = (select auth.uid()) and profiles.role = 'admin'));

-- Per-User Private Calendar & Hour-Wise Study To-Do Planner
create table if not exists study_todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  task_date date not null,
  hour_slot text not null default '09:00',
  title text not null check (char_length(trim(title)) between 1 and 240),
  notes text not null default '',
  book_id text,
  source text not null default 'manual' check (source in ('manual', 'voice', 'ai')),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists study_todos_user_date_idx on study_todos (user_id, task_date, hour_slot);
alter table study_todos enable row level security;

create policy "users read own study todos" on study_todos
  for select to authenticated using (user_id = (select auth.uid()));
create policy "users insert own study todos" on study_todos
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "users update own study todos" on study_todos
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "users delete own study todos" on study_todos
  for delete to authenticated using (user_id = (select auth.uid()));
