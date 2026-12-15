# Cronograma e passo a passo

## Cronograma

| Etapa | Datas | No fim dela, dá para mostrar... |
| --- | --- | --- |
| Preparação | 11 a 14/12 | Todos com Git funcionando e o `CREDITOS.md` com todos os nomes |
| Sprint 1 | 15 a 21/12 | Modelo de dados aprovado; menu, cabeçalho e login publicados; telas com dados de mentira |
| Sprint 2 (ritmo leve) | 22/12 a 04/01 | Mural e quiz gravando no banco; login diário, admin, créditos e cronograma funcionando |
| Sprint 3 | 05 a 11/01 | Ranking, perfil, gráfico e regras com pontos do banco; teste de segurança; ensaio geral |
| **Entrega** | **12/01** | Portal completo no endereço público |
| Teste com o professor | 13 a 19/01 | Dados reais carregados; só correção, nada novo |
| Evento | 20 a 28/01 | Plantão diário; ranking final conferido em 28/01 |

Se uma sprint não fechar a meta, a equipe corta um item Should ou Could. A data de entrega não muda.

Cada passo traz **Pesquise** (o que estudar antes) e **Pronto quando** (como saber que terminou). Passos marcados **Todos** são feitos juntos, em chamada. Ninguém pula para a etapa seguinte com um passo **Todos** aberto.

---

## Preparação (11 a 14/12)

1. **Todos: instalar as ferramentas.** Git, VS Code, Live Server, conta no GitHub; configurar nome e e-mail no Git.
   - Pesquise: "git config user.name", "Live Server VS Code".
   - Pronto quando: cada um mandou no grupo o usuário do GitHub.
2. **Felipe: preparar o repositório.** `.gitignore` com `*.xlsx`, `*.csv` e `.env` antes de qualquer outro arquivo. Convidar todos (Settings → Collaborators). Proteger o `main` exigindo PR com 1 aprovação. Subir esta pasta `docs/`.
   - Pesquise: "GitHub branch protection", ".gitignore".
   - Pronto quando: um push direto no `main` é recusado.
3. **Felipe: criar o quadro.** GitHub → Projects → Board (A fazer, Fazendo, Em revisão, Feito), um cartão por história Must.
   - Pronto quando: o quadro tem os 20 cartões Must.
4. **Todos: ensaio do Git.** Cada um cria o ramo `creditos-seunome`, escreve o nome na linha 3 do `CREDITOS.md` e abre PR. Os conflitos são resolvidos juntos, em chamada.
   - Pesquise: "GitHub Flow", "resolver conflito no VS Code".
   - Pronto quando: todos os nomes estão no `CREDITOS.md` do `main`.
5. **Todos: planejamento (domingo, 14/12).** Preencher os donos em `03-equipe-e-frentes.md`; escolher facilitador e guardião do quadro; votar as propostas de framework e de uso de IA (`04-decisoes-tecnicas.md`).
   - Pronto quando: todo cartão da Sprint 1 tem dono.

---

## Sprint 1 (15 a 21/12): dados, esqueleto e login

### Todos: modelo de dados e contratos (segunda, 15/12)

Em chamada, sigam o roteiro de [07-modelo-de-dados.md](07-modelo-de-dados.md) (conceitos, mapa, colunas, regras e o teste da história da Ana). Em resumo, desenhem as tabelas e decidam as colunas:

- **docentes**: quem pode entrar (vem da planilha). Qual coluna identifica a pessoa?
- **logins_diarios**: como impedir 2 registros da mesma pessoa no mesmo dia?
- **publicacoes**: a foto, o dia (aba) e o dono. Como marcar "apagada" sem apagar de verdade?
- **curtidas**: quem curtiu qual foto e quando. Como impedir curtir a mesma foto duas vezes?
- **workshops**, **perguntas** e **respostas_quiz**: onde fica a resposta certa, e quem pode ler essa coluna?
- **cronograma**: os itens da programação, por dia.
- **configuracao**: os valores de pontos e as datas.

Não existe tabela de "pontos": os pontos são calculados a partir das outras.

Na mesma chamada, confirmem os nomes dos **contratos** de `03-equipe-e-frentes.md`.

- Pesquise: "modelagem de dados", "chave estrangeira", "constraint UNIQUE", "draw.io diagrama ER".
- Pronto quando: o desenho passou pela revisão do tech lead e os contratos estão confirmados. Só depois disso alguém cria tabela no Supabase.

### Fundação

Veja o guia detalhado em [frentes/fundacao.md](frentes/fundacao.md).

1. Estrutura de pastas e uma página vazia por tela.
2. Até 16/12: um `montarLayout` simples, mesmo feio, para as outras frentes usarem.
3. `css/tokens.css` com cores, fontes e espaços do Figma.
4. `css/base.css`: menu lateral no computador, menu que abre e fecha no celular, cabeçalho com o tema da SECOD.
5. Publicar no GitHub Pages.
- Pronto quando: o endereço público abre no celular, o menu navega entre as páginas, sem rolagem lateral.

### Acesso

1. Felipe cria o projeto no Supabase e convida o Acesso. Criar `js/supabase.js`, o único lugar com a URL e a chave `anon`.
   - Pesquise: "supabase-js CDN", "anon key vs service_role".
2. Até 16/12: o **dublê** de `exigirLogin()` (veja `03-equipe-e-frentes.md`).
3. Tabela `docentes` com 5 e-mails **inventados**, mais os e-mails da equipe.
4. Login por código: a pessoa digita o e-mail, recebe 6 números, digita e entra.
   - Pesquise: "Supabase Auth signInWithOtp", "verifyOtp".
5. Depois do login, conferir se o e-mail está em `docentes`. Se não estiver, sair e mostrar "acesso negado" (B06).
6. Trocar o dublê pelo `exigirLogin()` de verdade.
- Atenção: o e-mail padrão do Supabase envia poucos e-mails por hora. Pesquisem já "Supabase custom SMTP" e "Resend"; a troca entra na Sprint 3.
- Pronto quando: um e-mail de teste da lista entra; um e-mail fora da lista vê "acesso negado".

### Mural, Quiz e Ranking

Cada frente monta a sua tela seguindo o Figma, com as variáveis de `tokens.css`, o `montarLayout` da Fundação e um array JavaScript com dados de mentira. Nenhuma linha de banco ainda.

- Mural: as 6 abas (20 a 25/01), os cartões de foto com botão de curtir e o formulário de nova publicação.
- Quiz: a lista dos 4 workshops, a pergunta com alternativas e o progresso (1 de 2).
- Ranking: o pódio dos 3 primeiros e a lista geral.
- Pesquise: "array de objetos JavaScript", "createElement vs innerHTML", "addEventListener", "template literals".
- Pronto quando: a tela navega e reage a cliques com os dados de mentira, no computador e no celular.

### Todos: ponto de checagem (domingo, 21/12)

Olhem o código juntos: o layout está escrito uma vez só? Cada frente mexeu só nos seus arquivos? Se estiver virando bagunça, decidam agora se mudam de abordagem.

---

## Sprint 2 (22/12 a 04/01): ligar as telas ao banco

Ritmo leve por causa das festas: cada um combina no planejamento os dias em que vai trabalhar.

### Todos: criar as tabelas (22/12)

O Acesso escreve `sql/01-tabelas.sql` com o modelo aprovado e abre PR; uma pessoa de cada frente revisa; só então roda no Supabase. Toda tabela nasce com RLS ligado.

- Pesquise: "CREATE TABLE Postgres", "Supabase SQL editor", "enable row level security".
- Pronto quando: as tabelas existem no Supabase e o arquivo SQL está no repositório.

### Acesso

1. **Login diário (B23):** ao entrar, registrar o dia em `logins_diarios`; o banco recusa o segundo registro do dia; só contam os dias do evento.
   - Pesquise: "INSERT ON CONFLICT DO NOTHING", "timezone America/Sao_Paulo".
2. **Regras de segurança** em `sql/acesso.sql`: cada docente lê a lista do ranking, mas só grava em nome de si mesmo (a regra "só admin grava em `docentes`" é da frente Admin).
   - Pesquise: "Supabase RLS policies auth.email()".
- Pronto quando: entrar 2 vezes no mesmo dia gera 1 registro; um docente comum não grava em `docentes`, nem pelo console.

### Mural

1. Criar o bucket de fotos no Storage do Supabase.
2. **Publicar (B08):** diminuir a foto antes de enviar e gravar na aba do dia. Pode postar em dia que passou; aba de dia futuro fechada. O banco recusa a segunda foto da mesma pessoa no mesmo dia.
   - Pesquise: "Supabase Storage upload", "comprimir imagem com canvas JavaScript", "foto HEIC iPhone no navegador".
3. **Editar e apagar:** apagar marca como apagada (soft delete).
4. **Curtir e descurtir (B09):** não curtir a própria foto nem curtir 2 vezes a mesma.
5. **Listar por aba (B07):** as mais novas primeiro.
- Pronto quando: os critérios de aceite da B07, B08 e B09 passam, inclusive tentando burlar pelo console.

### Quiz

1. Cadastrar 4 workshops e 8 perguntas **de teste** pelo painel do Supabase (B11).
2. Uma função no banco recebe a pergunta e a alternativa, grava a resposta e devolve só "certo" ou "errado". O navegador nunca lê a resposta certa.
   - Pesquise: "Supabase RPC", "Postgres function SECURITY DEFINER", "column privileges".
3. **Responder (B10):** 1 resposta por pergunta; janela de datas lida de `configuracao`.
- Pronto quando: o F12 não revela a resposta certa; responder 2 vezes a mesma pergunta é recusado.

### Fundação

1. **Créditos (B13).**
2. **Cronograma na Início (B18):** a tela lê a tabela `cronograma`, com itens de teste.
3. **Link "Admin" no menu:** só aparece se `exigirLogin()` devolver `admin: true`.
4. Revisar os PRs do Grupo II com foco no celular.
- Pronto quando: mudar um item na tabela `cronograma` muda a tela, sem mexer no código.

### Admin

1. **Tela de admin (B24):** campos de e-mail, nome e curso, e um botão "Adicionar" que grava em `docentes`, com o e-mail em minúsculas e sem espaços.
   - Pesquise: "supabase insert", "toLowerCase trim JavaScript", "input type email".
2. **Regra no banco** em `sql/admin.sql`: só quem tem `admin = true` grava em `docentes`.
   - Pesquise: "Supabase RLS policy insert", "função que verifica se o usuário é admin".
3. Terminou? Ajude o Ranking: combinem no Grupo II quem faz a tela de Regras (B25) ou o gráfico do Perfil (B21).
- Pronto quando: um admin adiciona um e-mail e essa pessoa consegue entrar; um docente comum, mesmo abrindo `admin.html` direto ou usando o console, tem a gravação recusada pelo banco.

### Ranking

A parte mais difícil: a consulta que soma os pontos de cada docente a partir de logins, publicações, curtidas e respostas do quiz, lendo os valores de `configuracao`. Escrevam no SQL editor do Supabase e testem com linhas de mentira. Entreguem o dublê de `buscarMeusPontos()` logo no início.

- Pesquise: "SQL JOIN", "GROUP BY", "SUM CASE WHEN", "ROW_NUMBER OVER PARTITION BY", "CREATE VIEW".
- Pronto quando: a consulta devolve, para os docentes de teste, os pontos calculados à mão numa planilha.

---

## Sprint 3 (05 a 11/01): pontos, ranking e testes

De 09 a 11/01 não entra nada novo, só correção.

### Ranking

1. **Ranking (B12)** com o desempate oficial.
2. **Pontos no topo (B16):** preencher o `#pontos-topo` do cabeçalho.
3. **Perfil (B17):** nome, pontos, posição, histórico.
4. **Gráfico (B21):** barras por etapa, com CSS ou SVG.
   - Pesquise: "gráfico de barras com CSS", "SVG rect".
5. **Regras (B25):** lendo os valores de `configuracao`.
- Pronto quando: os pontos de 5 docentes de teste batem com a conta à mão, nas 5 telas.

### Acesso

1. **E-mail que aguenta o evento:** SMTP próprio no Supabase (depende do domínio/servidor que o Felipe pediu até 05/01).
   - Pesquise: "Supabase custom SMTP", "Resend domínio verificado", "rate limit".
2. **Teste de invasão caseiro:** logado como docente comum, tentar pelo console ler a resposta certa, gravar ponto para outro, apagar a foto de outro, curtir 2 vezes. Tudo deve ser recusado.
- Pronto quando: 20 códigos saem em sequência sem bloqueio e todas as tentativas de invasão falham.

### Mural e Quiz

1. Fotos sem travar o celular: miniaturas e carregamento sob demanda.
   - Pesquise: "loading lazy img", "Supabase image transformation".
2. Mensagens claras para cada erro: sem internet, foto grande demais, já postou hoje, já respondeu.
3. Se sobrar tempo: filtro do mural (B15) e cronômetro do quiz (B20).

### Fundação

1. Revisão geral no celular: todas as telas, conforme o Figma.
2. Página de erro amigável e ícone do site.

### Todos: ensaio geral (sexta, 09/01)

Cada um chama 2 pessoas de fora da equipe, com e-mails de teste, para o roteiro completo no próprio celular: entrar, postar foto, curtir 4 fotos, responder 2 perguntas, ver ranking e perfil. Cada problema vira cartão.

- Pronto quando: os defeitos do ensaio estão resolvidos até domingo, 11/01, à noite. Depois disso, o `main` congela.

---

## Entrega, teste e evento (12 a 28/01)

### Entrega (segunda, 12/01)

1. Marcar a versão entregue no Git (pesquise: "git tag", "GitHub releases").
2. Felipe envia ao professor: o link, um roteiro de teste de 1 página e a lista do que ficou de fora.
- Pronto quando: o professor confirmou que recebeu e conseguiu entrar.

### Semana de teste (13 a 19/01)

1. **Planilha real (Felipe + Acesso):** limpar (linha vazia, cabeçalhos `nome`, `email`, `curso`, e-mails minúsculos), salvar como CSV e importar em `docentes`. O arquivo não entra no repositório.
2. **Conteúdo real (Quiz + Fundação):** as 8 perguntas e o cronograma; conferir `configuracao`.
3. **Professor testa:** cada defeito vira cartão; cada correção passa por PR. Nada novo entra.
4. **Limpeza (19/01):** cópia do banco, depois apagar publicações, curtidas, respostas do quiz e logins de teste.
   - Pesquise: "Supabase backup", "DELETE com WHERE".
- Pronto quando: em 19/01 à noite, o ranking está vazio, um e-mail real entra, e as perguntas e o cronograma reais aparecem.

### Plantão do evento (20 a 28/01)

1. **Escala:** cada dia tem uma pessoa de plantão no grupo com a organização, e uma de reserva.
2. **Conferência diária:** à noite, conferir à mão os pontos de 3 docentes contra o ranking.
3. **Correção urgente:** só defeito que impede usar o portal; ramo, PR e revisão rápida, mesmo com pressa.
4. **Ranking final (28/01):** antes do anúncio, exportar CSV, tirar print e conferir os 10 primeiros à mão.

### Depois do evento

Retrospectiva final: o que deu certo, o que mudariam, o que cada um aprendeu.
