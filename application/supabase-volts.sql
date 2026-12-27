-- DUELIT : les Volts ⚡ (gagnés en ligne, dépensés dans la boutique).
-- À coller dans Supabase > SQL Editor, puis « Run ». Peut être relancé sans risque.

create table if not exists public.duelit_wallets(
  user_id uuid primary key references auth.users(id) on delete cascade,
  volts integer not null default 0 check (volts >= 0),
  day date, earned_today integer not null default 0
);
create table if not exists public.duelit_items(
  user_id uuid not null references auth.users(id) on delete cascade,
  item text not null, price integer not null, bought_at timestamptz not null default now(),
  primary key (user_id, item)
);
create table if not exists public.duelit_volt_games(
  match text not null, user_id uuid not null references auth.users(id) on delete cascade,
  game text not null, started_at timestamptz not null default now(),
  ended_at timestamptz, won boolean, volts integer not null default 0,
  primary key (match, user_id)
);
create index if not exists duelit_volt_games_user on public.duelit_volt_games(user_id, started_at desc);

-- personne ne peut écrire ou lire directement : tout passe par les fonctions
alter table public.duelit_wallets enable row level security;
alter table public.duelit_items enable row level security;
alter table public.duelit_volt_games enable row level security;
revoke all on public.duelit_wallets, public.duelit_items, public.duelit_volt_games from anon, authenticated;

-- le porte-monnaie, créé avec 200 Volts de bienvenue
create or replace function public.duelit_wallet() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); w public.duelit_wallets;
begin
  if uid is null then raise exception 'AUTH_REQUIRED'; end if;
  insert into public.duelit_wallets(user_id, volts) values (uid, 200) on conflict (user_id) do nothing;
  select * into w from public.duelit_wallets where user_id = uid;
  return jsonb_build_object('volts', w.volts,
    'today', case when w.day = current_date then w.earned_today else 0 end, 'max', 300,
    'items', coalesce((select jsonb_agg(i.item order by i.item) from public.duelit_items i where i.user_id = uid), '[]'::jsonb));
end $$;

-- les prix (0 = n'existe pas ou gratuit)
create or replace function public.duelit_price(p_item text) returns integer
language plpgsql immutable set search_path = '' as $$
declare n integer;
begin
  if p_item ~ '^av:[0-9]{1,3}$' then
    n := substr(p_item, 4)::integer;
    return case when n between 17 and 23 then 300 when n between 24 and 143 then 100 else 0 end;
  end if;
  return case p_item
    when 'pool:longue' then 400
    when 'cadre:bois' then 150 when 'cadre:glace' then 250 when 'cadre:feu' then 250
    when 'cadre:neon' then 400 when 'cadre:or' then 600 when 'cadre:volt' then 1000
    when 'fond:neige' then 100 when 'fond:foret' then 150 when 'fond:basket' then 150
    when 'fond:neon' then 200 when 'fond:espace' then 250 when 'fond:lave' then 300 when 'fond:or' then 600 when 'fond:volt' then 1000
    when 'kart:moteur1' then 150 when 'kart:moteur2' then 300 when 'kart:moteur3' then 500 when 'kart:turbo1' then 100 when 'kart:turbo2' then 200
    when 'kart:turbo3' then 400 when 'kart:volant1' then 100 when 'kart:volant2' then 200 when 'kart:volant3' then 400 when 'kart:flamme' then 200
    when 'kart:glace' then 200 when 'kart:neon' then 300 when 'kart:or' then 600 when 'ballon:bleu' then 100 when 'ballon:rose' then 100
    when 'ballon:or' then 400 when 'tapis:violet' then 100 when 'tapis:nuit' then 100 when 'queue:feu' then 150 when 'queue:glace' then 150
    when 'queue:or' then 400 when 'boule:lave' then 150 when 'boule:galaxie' then 150 when 'boule:or' then 400 when 'dos:feu' then 100
    when 'dos:glace' then 100 when 'dos:or' then 400
    when 'fond:coucher' then 1500 when 'moto:rouge' then 200 when 'moto:verte' then 200 when 'moto:noire' then 300 when 'moto:feu' then 400
    when 'moto:or' then 800 when 'moto:moteur1' then 150 when 'moto:moteur2' then 300 when 'moto:moteur3' then 500 when 'moto:freins1' then 100
    when 'moto:freins2' then 200 when 'moto:freins3' then 400 when 'moto:guidon1' then 100 when 'moto:guidon2' then 200 when 'moto:guidon3' then 400
    when 'pays:br' then 300 when 'pays:ar' then 300 when 'pays:es' then 250 when 'pays:eng' then 250 when 'pays:it' then 200
    when 'pays:nl' then 200 when 'pays:ma' then 150 when 'pays:hr' then 150 when 'pays:sn' then 150 when 'pays:dk' then 100
    else 0 end;
end $$;

create or replace function public.duelit_buy(p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); p integer := public.duelit_price(p_item);
begin
  if uid is null then raise exception 'AUTH_REQUIRED'; end if;
  if coalesce(p, 0) <= 0 then raise exception 'UNKNOWN_ITEM'; end if;
  perform public.duelit_wallet();
  perform 1 from public.duelit_wallets where user_id = uid for update;
  if exists (select 1 from public.duelit_items where user_id = uid and item = p_item) then return public.duelit_wallet(); end if;
  update public.duelit_wallets set volts = volts - p where user_id = uid and volts >= p;
  if not found then raise exception 'NOT_ENOUGH_VOLTS'; end if;
  insert into public.duelit_items(user_id, item, price) values (uid, p_item, p);
  return public.duelit_wallet();
end $$;

-- début d'une partie en ligne : chaque joueur connecté s'inscrit
create or replace function public.duelit_volts_start(p_match text, p_game text) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'AUTH_REQUIRED'; end if;
  if p_match is null or length(p_match) not between 8 and 80 or p_game !~ '^[a-z0-9]{2,16}$' then raise exception 'BAD_MATCH'; end if;
  if (select count(*) from public.duelit_volt_games where user_id = uid and started_at > now() - interval '1 day') >= 300 then return; end if;
  insert into public.duelit_volt_games(match, user_id, game) values (p_match, uid, p_game) on conflict do nothing;
  delete from public.duelit_volt_games where user_id = uid and started_at < now() - interval '3 days';
end $$;

-- fin d'une partie : 10 Volts, 20 de plus pour une victoire, 50 pour la première partie du jour.
-- Il faut un vrai adversaire connecté, 40 secondes de jeu (12 pour Duel Dunk), 5 parties payées par jour avec la même personne, 300 Volts par jour.
create or replace function public.duelit_volts_end(p_match text, p_won boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); g public.duelit_volt_games; w public.duelit_wallets;
  others integer; winners integer; pairs integer; gain integer := 0; today integer; why text := '';
begin
  if uid is null then raise exception 'AUTH_REQUIRED'; end if;
  perform public.duelit_wallet();
  select * into w from public.duelit_wallets where user_id = uid for update;
  today := case when w.day = current_date then w.earned_today else 0 end;
  -- un joueur à la fois sur la même partie
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_match));
  select * into g from public.duelit_volt_games where match = p_match and user_id = uid;
  if g.match is null or g.ended_at is not null then return jsonb_build_object('gain', 0, 'why', 'none', 'volts', w.volts); end if;

  select count(*), count(*) filter (where won) into others, winners
    from public.duelit_volt_games where match = p_match and user_id <> uid;
  -- parties déjà payées aujourd'hui avec ces joueurs (à plusieurs : celui rencontré le moins souvent)
  select coalesce(min(c), 0) into pairs from (
    select (select count(*) from public.duelit_volt_games a join public.duelit_volt_games b on a.match = b.match
            where a.user_id = uid and b.user_id = o.user_id and a.volts > 0 and a.ended_at::date = current_date) as c
    from public.duelit_volt_games o where o.match = p_match and o.user_id <> uid) x;

  if others = 0 then why := 'alone';
  elsif now() - g.started_at < (case when g.game = 'dunk' then interval '12 seconds' else interval '40 seconds' end) then why := 'short';
  elsif pairs >= 5 then why := 'pair';
  elsif today >= 300 then why := 'max';
  else
    gain := 10;
    if p_won and winners < greatest(1, (others + 1) / 2) then gain := gain + 20; end if;
    if today = 0 then gain := gain + 50; end if;
    gain := least(gain, 300 - today);
  end if;

  update public.duelit_volt_games set ended_at = now(), won = coalesce(p_won, false), volts = gain where match = p_match and user_id = uid;
  update public.duelit_wallets set volts = volts + gain, day = current_date, earned_today = today + gain
    where user_id = uid returning * into w;
  return jsonb_build_object('gain', gain, 'why', why, 'volts', w.volts, 'today', w.earned_today);
end $$;

revoke all on function public.duelit_wallet(), public.duelit_buy(text), public.duelit_volts_start(text, text), public.duelit_volts_end(text, boolean) from public, anon;
grant execute on function public.duelit_wallet(), public.duelit_buy(text), public.duelit_volts_start(text, text), public.duelit_volts_end(text, boolean) to authenticated;
