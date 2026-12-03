-- Tri des annonces repérées dans le back-office : statut, photo (back-office seulement), lien du portail.
-- À appliquer une fois sur la base du site (Supabase). Ne change rien à ce que le site public affiche.
alter table public.theme_listings
  add column if not exists statut text not null default 'a_trier',
  add column if not exists image_url text,
  add column if not exists lien_portail text,
  add column if not exists portail text;

update public.theme_listings set statut = case when published then 'publie' else 'retire' end;

alter table public.theme_listings alter column url drop not null;
alter table public.theme_listings alter column agence drop not null;

alter table public.theme_listings
  add constraint theme_listings_statut_check check (statut in ('a_trier','retenu','publie','ecarte','retire')),
  add constraint theme_listings_image_check check (image_url is null or image_url ~ '^https://'),
  add constraint theme_listings_lien_portail_check check (lien_portail is null or lien_portail ~ '^https://'),
  add constraint theme_listings_lien_present check (url is not null or lien_portail is not null);

create unique index if not exists theme_listings_lien_portail_key on public.theme_listings (lien_portail) where lien_portail is not null;

-- published et statut restent toujours d'accord, quel que soit celui qu'on écrit.
create or replace function public.theme_listings_sync() returns trigger
language plpgsql set search_path to 'public' as $$
begin
  if tg_op = 'INSERT' then
    if new.published then new.statut := 'publie';
    elsif new.statut = 'publie' then new.published := true; end if;
  else
    if new.statut is distinct from old.statut then
      new.published := (new.statut = 'publie');
    elsif new.published is distinct from old.published then
      new.statut := case when new.published then 'publie' else 'retire' end;
    end if;
  end if;
  if new.published and (new.url is null or coalesce(btrim(new.agence), '') = '') then
    raise exception 'agence_ou_lien_manquant';
  end if;
  return new;
end $$;

drop trigger if exists theme_listings_sync on public.theme_listings;
create trigger theme_listings_sync before insert or update on public.theme_listings
  for each row execute function public.theme_listings_sync();

-- L'ancienne page du back-office ne voit que ce qu'elle voyait : en ligne et retirées.
create or replace function public.admin_theme_listings(p_token text)
 returns json language plpgsql security definer set search_path to 'public' as $function$
begin
  if not public.admin_check(p_token) then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(json_build_object('id', id, 'theme', theme_slug, 'type', type, 'lieu', lieu, 'surface', surface, 'prix', prix, 'travaux', travaux, 'agence', agence, 'url', url, 'published', published, 'maj', to_char(updated_at at time zone 'Europe/Paris', 'YYYY-MM-DD')) order by published desc, created_at desc), '[]'::json) from theme_listings where statut in ('publie','retire'));
end $function$;

-- La nouvelle page : tout, avec la photo et le lien du portail.
create or replace function public.admin_veille_listings(p_token text)
 returns json language plpgsql security definer set search_path to 'public' as $function$
begin
  if not public.admin_check(p_token) then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(json_build_object('id', id, 'theme', theme_slug, 'type', type, 'lieu', lieu, 'surface', surface, 'prix', prix, 'travaux', travaux, 'agence', agence, 'url', url, 'lienPortail', lien_portail, 'portail', portail, 'image', image_url, 'statut', statut, 'cree', to_char(created_at at time zone 'Europe/Paris', 'YYYY-MM-DD'), 'maj', to_char(updated_at at time zone 'Europe/Paris', 'YYYY-MM-DD')) order by created_at desc, id), '[]'::json) from theme_listings);
end $function$;

create or replace function public.admin_trier_theme_listing(p_token text, p_id uuid, p_action text, p_agence text default null, p_url text default null)
 returns boolean language plpgsql security definer set search_path to 'public' as $function$
declare
  v_statut text;
  v_agence text := nullif(btrim(coalesce(p_agence, '')), '');
  v_url text := nullif(btrim(coalesce(p_url, '')), '');
begin
  if not public.admin_check(p_token) then raise exception 'forbidden'; end if;
  v_statut := case p_action when 'publier' then 'publie' when 'retenir' then 'retenu' when 'ecarter' then 'ecarte' when 'retirer' then 'retire' when 'remettre' then 'a_trier' else null end;
  if v_statut is null then raise exception 'action_inconnue'; end if;
  if v_url is not null and v_url !~ '^https://' then raise exception 'lien_invalide'; end if;
  update theme_listings set
    agence = coalesce(v_agence, agence),
    url = coalesce(v_url, url, case when v_statut = 'publie' and lower(coalesce(v_agence, agence, '')) = 'particulier' then lien_portail end),
    statut = v_statut,
    updated_at = now()
  where id = p_id;
  return found;
end $function$;

revoke all on function public.theme_listings_sync() from public, anon, authenticated;
