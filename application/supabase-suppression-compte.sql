-- DUELIT : suppression du compte depuis le jeu.
-- À coller dans Supabase > SQL Editor, puis « Run ». À faire une seule fois.
create or replace function public.duelit_delete_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  r record;
begin
  if uid is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  -- Efface les données du joueur dans les tables du jeu liées à son compte.
  for r in
    select c.conrelid::regclass as tbl, a.attname as col
    from pg_catalog.pg_constraint c
    join pg_catalog.pg_class t on t.oid = c.conrelid
    join pg_catalog.pg_namespace n on n.oid = t.relnamespace
    join pg_catalog.pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    where c.contype = 'f'
      and c.confrelid = 'auth.users'::regclass
      and pg_catalog.cardinality(c.conkey) = 1
      and c.confdeltype in ('a', 'r')
      and n.nspname = 'public'
      and t.relname like 'duelit\_%'
    -- les profils en dernier
    order by (t.relname = 'duelit_profiles')
  loop
    execute pg_catalog.format('delete from %s where %I = $1', r.tbl, r.col) using uid;
  end loop;

  delete from public.duelit_profiles where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.duelit_delete_account() from public, anon;
grant execute on function public.duelit_delete_account() to authenticated;
