<p align="center">
  <img src="public/images/logo-inova.png" alt="INOVA" width="180">
</p>

<h1 align="center">INOVA — Plataforma de Apoio à Orientação Profissional (v2)</h1>

<p align="center">
  Evolução do Trabalho de Conclusão de Curso de <strong>Sara Amabili Castilhos</strong> (Desenvolvimento Web)<br>
  <a href="https://inovav2.vercel.app"><strong>inovav2.vercel.app</strong></a> ·
  <a href="https://github.com/SaraCastilhos/INOVA/tree/tcc-v1">Ver entrega original do TCC (<code>tcc-v1</code>)</a>
</p>

![Página inicial do INOVA v2](docs/prints/landing.png)

## Sobre o projeto

O INOVA é um sistema web de apoio à orientação profissional, voltado principalmente a jovens do Ensino Médio do Vale do Paranhana/RS e, secundariamente, a adultos em transição ou reorientação de carreira. Ele nasce de um problema concreto: a dificuldade de acesso a informações confiáveis sobre profissões e cursos da região, somada à dificuldade de autoconhecimento na hora de decidir o que seguir.

O objetivo é reduzir a indecisão e a ansiedade ligadas à escolha profissional, funcionando como **ferramenta complementar** — o INOVA não substitui a avaliação de um psicólogo ou orientador profissional habilitado.

## Evolução em relação ao TCC (`tcc-v1`)

Esta versão foi separada da entrega acadêmica original (preservada na tag [`tcc-v1`](https://github.com/SaraCastilhos/INOVA/tree/tcc-v1)) para aprimorar usabilidade, fluxo de navegação, visual e regras da comunidade:

- **Entrada única e sem barreira de cadastro:** página inicial unificada dentro da navegação principal do app, levando diretamente para **Explorar meus interesses** ou **Encontrar cursos na região** sem exigir conta.
- **Caminho direto até onde estudar:** atalho para cursos presenciais do Vale do Paranhana e arredores logo na abertura, aba **Onde estudar** visível sem cortes no celular, filtros recolhíveis no mobile e destaque para **Onde estudar na região** + **Como ingressar** na ficha de cada profissão.
- **Busca tolerante a acentos e pontuação:** busca unificada no guia de profissões, depoimentos e fórum ignorando acentos, maiúsculas, pontuação simples e ordem parcial dos termos.
- **Conquistas públicas opcionais:** badges continuam privadas por padrão, com controle individual no perfil para escolher quais exibir no perfil público (sem ranking público e com o selo de especialista separado).
- **Depoimentos sem travar na CBO:** quem ainda não vinculou uma ocupação da CBO no perfil pode publicar normalmente como *Experiência profissional*, mantendo o vínculo automático para quem já cadastrou a profissão no perfil.
- **Refinamento visual:** paleta com azul primário mais luminoso (`#1F6AA5`), bússola RIASEC animada na abertura, menos bordas redundantes e fichas de profissão organizadas em cards.

## Telas

| Teste de interesses | Resultado |
| --- | --- |
| ![Pergunta do teste](docs/prints/teste-pergunta.png) | ![Resultado com código de Holland e hexágono](docs/prints/teste-resultado.png) |
| **Guia de profissões** | **Página de uma profissão** |
| ![Guia de profissões com filtros](docs/prints/guia.png) | ![Ficha do analista de desenvolvimento de sistemas](docs/prints/profissao.png) |

<p align="center">
  <img src="docs/prints/guia-celular.png" alt="Guia de profissões no celular" width="280"><br>
  <sub>No celular, as três abas do guia cabem lado a lado e os filtros ficam recolhidos por padrão.</sub>
</p>

## Funcionalidades

- **Uso sem conta:** o visitante faz o teste e navega pelo guia sem se cadastrar. O resultado fica só no navegador e é salvo na conta caso crie uma depois.
- **Cadastro e autenticação** por e-mail e senha, com recuperação de senha e exclusão da própria conta pelo perfil.
- **Teste de interesses RIASEC** (modelo de Holland — 6 tipos: Realista, Investigativo, Artístico, Social, Empreendedor, Convencional): adaptação pt-BR do **O\*NET Mini Interest Profiler** (30 itens, escala de 5 pontos). O resultado mostra o código de três letras, um hexágono com a pontuação de cada tipo e acesso direto às profissões compatíveis; quem tem conta guarda o histórico de tentativas.
- **Guia de carreiras:**
  - *Profissões* (80 fichas) com código CBO, descrição, atividades, habilidades, formação exigida, regulamentação, código RIASEC e salário de contratação com faixa (Novo CAGED), cada ficha com fontes públicas e data de acesso. Cada profissão tem uma página própria e pública em `/profissoes/[slug]`, com profissões parecidas e onde estudar na região.
  - *Onde estudar*: instituições do Vale do Paranhana/RS, Vale do Sinos e Porto Alegre, com os cursos oferecidos, se são gratuitas e como ingressar.
  - *Formas de ingresso* no ensino superior (ENEM, SISU, PROUNI, FIES, vestibular).
  - Página pública `/metodologia` explicando as fontes do guia e o funcionamento do teste.
- **Comunidade:**
  - *Depoimentos* de profissionais, com curtidas e comentários. O autor pode editar o próprio depoimento e encerrar seus comentários.
  - *Fórum* de discussão com tópicos e respostas. O autor edita e fecha os próprios tópicos; o admin fixa e modera qualquer conteúdo.
  - *Especialistas verificados*: quem atua ou já atuou na profissão do perfil (CBO) solicita o selo com comprovação; a equipe aprova ou recusa com motivo. O selo identifica experiência verificada na área, não habilitação para orientação vocacional.
  - *Moderação*: publicação imediata (pós-moderação), filtro automático de termos no banco e fila de denúncias.
- **Perfil e conquistas:** foto, bio, contato, profissão da CBO, tempo de experiência, formação, perfil público e badges privadas por padrão com visibilidade opcional.
- **Painel administrativo** (`/admin`, restrito a administradores): denúncias, depoimentos ocultos, pedidos/revogação do selo de especialista e termos bloqueados.

## Stack técnica

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **UI:** Tailwind CSS 4 + shadcn/ui (Radix UI)
- **Backend/banco:** Supabase (PostgreSQL + Auth + Storage), acessado via `@supabase/ssr`
- **Deploy:** Vercel

## Estrutura do projeto

```text
app/            rotas (App Router): início/app (?section=), autenticação,
                termos/privacidade, metodologia, profissoes/[slug] e admin
components/     seções do app (teste, carreiras, comunidade, perfil), admin/ e ui/
contexts/       AuthProvider — sessão, perfil, testes e badges do usuário logado
data/           conteúdo curado e versionado: profissões, cursos, CBO e instrumento do teste
lib/            tipos, busca normalizada, carregamento de data/ e clientes Supabase
scripts/        validadores do conteúdo, conferência de links e geração da lista da CBO
banco/          schema.sql (estado completo atual), migracoes/ (001–022),
                dados/ (carga da CBO) e admin-helpers.sql
docs/prints/    capturas de tela
```

## Como rodar localmente

Requer Node.js 20+ e um projeto Supabase.

1. `npm install`
2. Crie `.env.local` na raiz com:
   - `NEXT_PUBLIC_SUPABASE_URL` (URL base do projeto Supabase, sem `/rest/v1/`)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. No Supabase, execute `banco/schema.sql` e depois `banco/dados/cbo-ocupacoes.sql` no SQL Editor.
4. `npm run dev` e abra <http://localhost:3000>.

## Conteúdo curado (guia e teste)

O guia de profissões, o catálogo de cursos e os itens do teste vivem em `data/` como JSON versionado no git. Antes de commitar alterações de conteúdo:

```bash
npm run validate:professions   # regras e passo a passo em data/README.md
npm run validate:instruments   # regras e versionamento em data/instruments/README.md
npm run check:links            # confere se os links das fontes e dos cursos funcionam
```

O questionário é uma adaptação pt-BR **não oficial** do Mini Interest Profiler; os estudos de qualidade do instrumento (Rounds et al., 2016) são da versão original em inglês.

## Direitos autorais

© 2026 Sara Amabili Castilhos. Todos os direitos reservados.

O código está público para consulta e avaliação acadêmica. Nenhuma licença de uso, cópia, modificação ou distribuição é concedida sem autorização da autora.
