-- ================================================================
-- BFC · WEB (Supabase de la web: kmlobikkamhnzkmbtckg) · Cerrar site_reviews
-- y pasar el /admin a Supabase Auth.
-- Correr en: Dashboard de ESE proyecto → SQL Editor → New query → Run.
-- NO es el proyecto de BFC ID.
--
-- Qué queda después:
--   - Cualquiera (clave pública anon) puede LEER solo las reseñas aprobadas.
--   - Cualquiera puede ENVIAR una reseña, pero siempre entra pendiente
--     (approved = false), con nombre de 1 a 80 letras, texto de 1 a 500
--     y de 1 a 5 estrellas. El formulario de la web sigue andando igual.
--   - Ver pendientes, aprobar y borrar: solo usuarios logueados que estén
--     en public.site_admins (el /admin nuevo entra con email y contraseña).
--
-- Idempotente: se puede correr más de una vez.
-- ================================================================

-- ── 1. Quiénes administran el panel ───────────────────────────────
create table if not exists public.site_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);
alter table public.site_admins enable row level security;
-- Sin políticas: nadie la lee ni la escribe por la API. Se carga desde el SQL Editor.
revoke all on public.site_admins from anon, authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.site_admins where user_id = auth.uid());
$$;
revoke all on function public.is_site_admin() from public, anon;
grant execute on function public.is_site_admin() to authenticated;

-- ── 2. site_reviews: borrar todas las políticas actuales ──────────
alter table public.site_reviews enable row level security;

do $$
declare r record;
begin
  for r in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'site_reviews'
  loop
    execute format('drop policy %I on public.site_reviews', r.policyname);
    raise notice 'Política borrada en site_reviews: %', r.policyname;
  end loop;
end $$;

-- ── 3. Límites de los datos (NOT VALID: no revisa las reseñas viejas) ──
alter table public.site_reviews drop constraint if exists site_reviews_rating_rango;
alter table public.site_reviews add constraint site_reviews_rating_rango
  check (rating between 1 and 5) not valid;

alter table public.site_reviews drop constraint if exists site_reviews_largos;
alter table public.site_reviews add constraint site_reviews_largos
  check (char_length(btrim(author_name)) between 1 and 80
     and char_length(btrim(review_text)) between 1 and 500
     and (discipline is null or char_length(discipline) <= 40)) not valid;

-- ── 4. Políticas nuevas ───────────────────────────────────────────
create policy "leer_aprobadas" on public.site_reviews
  for select to anon, authenticated
  using (approved = true);

create policy "enviar_pendiente" on public.site_reviews
  for insert to anon, authenticated
  with check (approved = false);

create policy "admin_lee_todo" on public.site_reviews
  for select to authenticated
  using ((select public.is_site_admin()));

create policy "admin_aprueba" on public.site_reviews
  for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

create policy "admin_borra" on public.site_reviews
  for delete to authenticated
  using ((select public.is_site_admin()));

-- ── 5. Permisos de tabla (doble cierre) ───────────────────────────
revoke all on public.site_reviews from anon, authenticated;
grant select, insert on public.site_reviews to anon;
grant select, insert, update, delete on public.site_reviews to authenticated;

-- ── 6. Verificación ───────────────────────────────────────────────
select policyname, cmd, roles::text, qual, with_check
  from pg_policies
 where schemaname = 'public' and tablename = 'site_reviews'
 order by policyname;
-- Tienen que quedar 5: admin_aprueba (UPDATE), admin_borra (DELETE),
-- admin_lee_todo (SELECT), enviar_pendiente (INSERT), leer_aprobadas (SELECT).


-- ================================================================
-- PASO APARTE · Dar de alta tu usuario del panel (una sola vez)
-- 1) Authentication → Users → Add user → Create new user:
--    tu email y una contraseña NUEVA (no uses la vieja del panel),
--    con "Auto Confirm User" tildado.
-- 2) Cambiá el email de abajo y corré solo estas líneas:
-- ================================================================
-- insert into public.site_admins (user_id, email)
-- select id, email from auth.users where email = 'TU-EMAIL-ACA'
-- on conflict (user_id) do nothing;
--
-- Recomendado: Authentication → Sign In / Providers → apagar
-- "Allow new users to sign up". Igual, quien se registre no entra al
-- panel si no está en site_admins.
