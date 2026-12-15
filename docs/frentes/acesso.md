# Guia da frente Acesso

**Dono:** (nome) · **Grupo:** I (Fundação, Acesso e Mural) · **Histórias:** B04, B05, B06, B23 · **Revisa os PRs de:** alguém do Grupo II (combinar na reunião)

## O que é o Acesso

O Acesso é a **portaria** do shopping. Você responde a duas perguntas que todas as telas fazem:

1. **Quem é você?** O login por código enviado ao e-mail.
2. **Você pode entrar?** Só quem está na lista de `docentes` (a planilha de headcount).

E mais duas coisas que só você faz:

3. **A conexão com o banco** (`js/supabase.js`), que todas as frentes usam.
4. **O ponto de login diário** (B23): 1 ponto no primeiro acesso de cada dia do evento.

### O que você NÃO faz

- A tela de admin e a regra "só admin grava em `docentes`": são da frente **Admin**.
- Menu e cabeçalho: são da **Fundação**. A sua tela de login nem tem menu, porque quem está nela ainda não entrou.
- Somar pontos: é do **Ranking**. Você só **registra** que a pessoa entrou naquele dia; quem transforma isso em ponto é a consulta do Ranking.

### Como saber que fez bem

- As outras frentes escrevem `const docente = await exigirLogin();` e nunca pensam em login de novo.
- Um e-mail fora da lista nunca vê nada além de "acesso negado".
- No dia 20/01, centenas de docentes pedem código ao mesmo tempo e todos recebem.

> Sua frente é a mais sensível em segurança. Uma regra esquecida aqui expõe nome e e-mail de centenas de pessoas. Na dúvida, pergunte antes de liberar.

## Seus arquivos

| Arquivo | O que é |
| --- | --- |
| `index.html` | A tela de login (é a primeira página do site) |
| `css/telas/login.css` | Estilo do login, com prefixo `login-` |
| `js/supabase.js` | A conexão com o banco: o único lugar com a URL e a chave `anon` |
| `js/auth.js` | `exigirLogin()` e `sair()` |
| `js/telas/login.js` | A lógica da tela de login |
| `sql/01-tabelas.sql` | Você escreve, todos revisam (Sprint 2) |
| `sql/acesso.sql` | Regras de segurança de `docentes` e `logins_diarios` |

## Seus contratos

O que você **promete** às outras frentes:

| Contrato | Promessa |
| --- | --- |
| `supabase` em `js/supabase.js` | A conexão pronta para usar: `import { supabase } from '../supabase.js'` |
| `exigirLogin()` | Devolve `{ id, email, nome, curso, admin }` de quem está logado. Se ninguém estiver logado, manda para `index.html` e não devolve nada |
| `sair()` | Encerra a sessão e volta para o login |

O que você **usa** de outras frentes:

| Contrato | De quem |
| --- | --- |
| Variáveis de `tokens.css` e classes de `base.css` (`.botao`) | Fundação |

## Sprint 1 (15 a 21/12), dia a dia

O dia 16 é o mais importante: as outras frentes começam a usar o seu `exigirLogin()` no dia 17.

### Segunda, 15/12: modelo de dados e contratos

1. Reunião de todos: o roteiro está em [07-modelo-de-dados.md](../07-modelo-de-dados.md). Você é dono das tabelas `docentes` e `logins_diarios`: chegue tendo lido as perguntas delas.
2. Confirmem o formato do objeto que o `exigirLogin()` devolve.

### Terça, 16/12: a conexão e o dublê

1. O Felipe cria o projeto no Supabase e te convida.
2. Crie `js/supabase.js` com a URL e a chave `anon` do projeto.
   - Pesquise: "supabase-js CDN ES module", "anon key vs service_role".
   - **Nunca** use a chave `service_role` no site: ela ignora todas as regras de segurança.
3. Crie `js/auth.js` com o **dublê** do `exigirLogin()` (o exemplo está em [03-equipe-e-frentes.md](../03-equipe-e-frentes.md)) e um `sair()` que só volta para `index.html`.
4. Abra o PR no mesmo dia e avise o grupo.
- Pronto quando: a Fundação e o Mural conseguem importar `exigirLogin()` e receber o docente de teste.

### Quarta, 17/12: a lista de teste

1. No painel do Supabase, crie a tabela `docentes` provisória (só para testar o login; a definitiva vem do `01-tabelas.sql`).
2. Coloque 5 e-mails **inventados** e os e-mails reais da equipe. Nada da planilha de verdade.
   - Pesquise: "Supabase table editor", "Supabase SQL editor".
- Pronto quando: a tabela aparece no painel com as linhas de teste.

### Quinta, 18/12: a tela de login

1. `index.html`: campo de e-mail e botão "Receber código"; depois, campo de 6 números e botão "Entrar".
2. Configure o Supabase para mandar **código** em vez de link mágico.
   - Pesquise: "Supabase signInWithOtp", "Supabase email template token OTP", "shouldCreateUser".
- Pronto quando: digitar o seu e-mail faz chegar um código na sua caixa de entrada.

### Sexta, 19/12: entrar de verdade

1. Conferir o código digitado e abrir a sessão.
   - Pesquise: "Supabase verifyOtp", "supabase.auth.getSession".
2. Descubra: depois de recarregar a página, a pessoa continua logada? Onde o Supabase guarda isso?
   - Pesquise: "Supabase session localStorage".
- Pronto quando: você entra com o seu e-mail, recarrega a página e continua logado.

### Sábado, 20/12: só quem está na lista

1. Logo depois do login, buscar em `docentes` a linha com o e-mail de quem entrou (sempre em minúsculas).
2. Se não achar: encerrar a sessão e mostrar "acesso negado" com uma frase clara, por exemplo: "Este e-mail não está na lista do evento. Fale com a organização" (B06).
   - Pesquise: "toLowerCase", "supabase.auth.signOut".
- Pronto quando: um e-mail da lista entra; um e-mail fora da lista vê "acesso negado" e não fica logado.

### Domingo, 21/12: trocar o dublê

1. Troque o miolo do `exigirLogin()` pela versão de verdade: pega a sessão, busca o docente, devolve o objeto no **mesmo formato** do dublê.
2. Teste as telas das outras frentes: elas devem continuar funcionando sem ninguém mudar nada.
3. Ponto de checagem com a equipe.
- Pronto quando: abrir `mural.html` sem estar logado manda para o login; logado, mostra a tela.

## Sprint 2 (22/12 a 04/01)

1. **As tabelas definitivas (22/12):** escreva `sql/01-tabelas.sql` com o modelo aprovado e abra PR; uma pessoa de cada frente revisa; só então rode no Supabase. Toda tabela nasce com RLS ligado.
   - Pesquise: "CREATE TABLE", "REFERENCES", "UNIQUE", "enable row level security".
2. **Proteger os e-mails (LGPD):** o Ranking precisa mostrar o **nome** de todos, mas ninguém precisa ver o **e-mail** dos outros. Como deixar ler o nome sem expor o e-mail?
   - Pesquise: "Postgres column privileges", "Postgres VIEW", "Supabase RLS select".
3. **Regras de `docentes`** em `sql/acesso.sql`: cada docente lê só os dados liberados; ninguém grava pelo site (a exceção é o admin, regra da frente Admin).
4. **Login diário (B23):** quando o `exigirLogin()` confirma o docente, grava o dia em `logins_diarios`. O banco recusa o segundo registro do mesmo dia sem dar erro na tela.
   - Pesquise: "INSERT ON CONFLICT DO NOTHING", "upsert supabase ignoreDuplicates", "current_date AT TIME ZONE America/Sao_Paulo".
   - Pense: quem decide a data, o navegador ou o banco? (Dica: o relógio do celular pode estar errado ou ser alterado de propósito.)
5. **Regras de `logins_diarios`:** cada um só grava em nome de si mesmo.
- Pronto quando: entrar 2 vezes no mesmo dia gera 1 registro; pelo console, um docente não consegue ler o e-mail dos outros nem gravar login em nome de outra pessoa.

## Sprint 3 (05 a 11/01)

1. **E-mail que aguenta o evento:** o envio padrão do Supabase manda poucos e-mails por hora. Configure um SMTP próprio com o domínio ou o servidor de e-mail que o Felipe conseguir com a instituição.
   - Pesquise: "Supabase custom SMTP", "Supabase auth rate limits", "Resend", "SPF DKIM".
2. **Teste de invasão caseiro:** logado como docente comum, tente pelo console do navegador: ler o e-mail dos outros, gravar login para outra pessoa, gravar em `docentes`. Tudo deve ser recusado.
3. **E-mail caiu no spam?** Peça para 5 pessoas de fora, com Gmail, Outlook e o e-mail da instituição, testarem o recebimento do código.
- Pronto quando: 20 códigos saem em sequência sem bloqueio, chegam na caixa de entrada, e todas as tentativas de invasão falham.

## Semana de teste e evento

- **Importar a planilha real (B05), com o Felipe, entre 13 e 19/01:** tirar a linha vazia do topo, renomear os cabeçalhos para `nome`, `email` e `curso`, passar os e-mails para minúsculas e sem espaços, salvar como CSV e importar em `docentes`. O arquivo **nunca** entra no repositório.
  - Pesquise: "Supabase import CSV", "remover espaços e maiúsculas no Excel (MINÚSCULA, ARRUMAR)".
- **Plantão (20 a 28/01):** a dúvida mais comum vai ser "não recebi o código". Deixe pronto um roteiro de 4 perguntas: o e-mail está na planilha? Está escrito igual? Olhou o spam? Esperou 1 minuto antes de pedir de novo?
