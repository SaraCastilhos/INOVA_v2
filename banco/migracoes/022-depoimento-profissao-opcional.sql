-- ================================================
-- Migração 022 — Profissão opcional ao publicar depoimento
-- Rodar manualmente no SQL Editor do Supabase.
-- Idempotente: pode ser executado mais de uma vez sem efeito colateral.
-- ================================================
--
-- Se o usuário já tiver profissão da CBO preenchida no perfil, ela continua
-- sendo copiada automaticamente para o depoimento (mantendo o vínculo com
-- o guia). Se não tiver, a publicação não trava mais: aceita o texto livre
-- informado no envio ou usa 'Experiência profissional' como padrão.

create or replace function public.set_experience_profession()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  v_cbo    text;
  v_title  text;
  v_status text;
begin
  if auth.uid() is null then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    new.profession := old.profession;
    new.profession_cbo := old.profession_cbo;
    new.profession_status := old.profession_status;
    return new;
  end if;

  select profession_cbo, profession_title, profession_status
    into v_cbo, v_title, v_status
  from public.profiles
  where id = auth.uid();

  if v_cbo is not null and v_title is not null then
    new.profession := v_title;
    new.profession_cbo := v_cbo;
    new.profession_status := v_status;
  else
    new.profession := coalesce(
      nullif(left(btrim(new.profession), 120), ''),
      'Experiência profissional'
    );
    new.profession_cbo := null;
    new.profession_status := null;
  end if;

  return new;
end;
$$;
