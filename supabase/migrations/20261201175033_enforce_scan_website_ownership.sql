-- Ensure a scan record can only ever reference a website owned by the same user.
alter table public.websites
  add constraint websites_id_user_unique unique (id, user_id);

alter table public.scan_runs
  add constraint scan_runs_website_owner_fkey
  foreign key (website_id, user_id)
  references public.websites (id, user_id)
  on delete cascade;
