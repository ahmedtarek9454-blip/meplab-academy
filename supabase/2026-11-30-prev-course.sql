-- MEP LAB: "did you take a course with us before? which, and when?" on every profile (run once in Supabase → SQL Editor)
-- The site already works before this runs (it keeps the answer in the account metadata); after it, the answer is in profiles too.
alter table public.profiles add column if not exists prev_course text;
alter table public.profiles add column if not exists prev_course_when text;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone, department, university, grad_year, country, prev_course, prev_course_when)
  values (new.id, new.email,
          new.raw_user_meta_data->>'full_name',
          new.raw_user_meta_data->>'phone',
          nullif(new.raw_user_meta_data->>'department', ''),
          nullif(new.raw_user_meta_data->>'university', ''),
          nullif(new.raw_user_meta_data->>'grad_year', '')::integer,
          nullif(new.raw_user_meta_data->>'country', ''),
          nullif(new.raw_user_meta_data->>'prev_course', ''),
          nullif(new.raw_user_meta_data->>'prev_course_when', ''))
  on conflict (id) do nothing;
  return new;
end $$;

-- members who signed up before this ran: copy their answer from the account metadata
update public.profiles p set
  prev_course = coalesce(p.prev_course, nullif(u.raw_user_meta_data->>'prev_course', '')),
  prev_course_when = coalesce(p.prev_course_when, nullif(u.raw_user_meta_data->>'prev_course_when', ''))
from auth.users u where u.id = p.id and p.prev_course is null;
