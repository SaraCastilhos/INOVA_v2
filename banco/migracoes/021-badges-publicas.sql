-- ================================================
-- Migração 021 — Visibilidade pública opcional em user_badges
-- Rodar manualmente no SQL Editor do Supabase.
-- Idempotente: pode ser executado mais de uma vez sem efeito colateral.
-- ================================================
--
-- Mantém todas as conquistas privadas por padrão (is_public = false) e
-- permite que cada usuário escolha individualmente quais badges deseja
-- exibir no próprio perfil público, sem ranking e sem permitir alterar
-- user_id, badge_id ou earned_at.

alter table public.user_badges
  add column if not exists is_public boolean not null default false;

drop policy if exists "Anyone can view public badges" on public.user_badges;
create policy "Anyone can view public badges" on public.user_badges
  for select using (is_public = true);

drop policy if exists "Users can update own badge visibility" on public.user_badges;
create policy "Users can update own badge visibility" on public.user_badges
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Garante que o usuário autenticado só possa atualizar a coluna is_public
-- (nunca inserir, apagar ou trocar badge_id/user_id).
revoke update on public.user_badges from anon, authenticated;
grant update (is_public) on public.user_badges to authenticated;
