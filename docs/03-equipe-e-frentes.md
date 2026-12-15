# Equipe e frentes: quem faz o quê e como as partes se encaixam

## A ideia em uma frase

Cada frente é **dona de alguns arquivos** e só mexe neles; as frentes se conectam por **contratos** — funções e variáveis com nome combinado, que uma frente oferece e as outras usam.

## Uma comparação: um shopping

- A **Fundação** constrói o prédio: corredores, placas, iluminação, o padrão das vitrines. Ela não monta nenhuma loja.
- O **Acesso** é a portaria: confere o crachá de quem entra e diz quem é a pessoa.
- **Mural**, **Quiz** e **Ranking** são as lojas: cada uma monta o seu interior do jeito dela, mas usa a luz e as placas do prédio, e confia na portaria para saber quem é o cliente.
- O **Admin** é a sala da administração: só quem tem a chave entra, e lá se cadastra quem pode passar pela portaria.

Ninguém da loja de roupas mexe na portaria. Se precisar de algo da portaria, pede para quem cuida dela. É exatamente assim no código.

## Donos das frentes

A equipe se divide em **dois grupos, com 3 frentes cada**. Cada frente tem um **dono** (responde por ela), mas o grupo trabalha junto: programa em dupla nas partes difíceis, tira dúvida entre si e cobre quem atrasar.

```mermaid
flowchart TB
    subgraph G1["Grupo I"]
        F["Fundação<br/>menu, cabeçalho, Início, Créditos"]
        A["Acesso<br/>login, acesso negado, login diário"]
        M["Mural<br/>6 abas, fotos, curtidas"]
    end
    subgraph G2["Grupo II"]
        Q["Quiz<br/>workshops, perguntas, respostas"]
        R["Ranking<br/>ranking, perfil, gráfico, regras"]
        AD["Admin<br/>adicionar e-mail à lista"]
    end
    G1 -. "revisa os PRs de" .-> G2
    G2 -. "revisa os PRs de" .-> G1
```

### Grupo I: Fundação + Acesso + Mural

| Frente | Dono | Histórias | Telas e partes |
| --- | --- | --- | --- |
| Fundação | Felipe | B01, B02, B03, B14, B13, B18 | Menu e cabeçalho, Início (cronograma), Créditos, cores e peças comuns, publicação do site |
| Acesso | (nome) | B04, B05, B06, B23 | Login, acesso negado; login diário e regras de segurança de `docentes` e `logins_diarios` |
| Mural | (nome) | B07, B08, B09, B15 | Mural com 6 abas, nova publicação, editar e apagar, curtidas |

### Grupo II: Quiz + Ranking + Admin

| Frente | Dono | Histórias | Telas e partes |
| --- | --- | --- | --- |
| Quiz | (nome) | B10, B11, B20 | Lista de workshops, perguntas, função que confere a resposta |
| Ranking | (nome) | B12, B16, B17, B21, B25 | Ranking, Perfil (com gráfico), Regras, pontos no topo, consulta de pontos |
| Admin | (nome) | B24 | Tela de admin e a regra no banco que só deixa admin gravar em `docentes` |

### Equilíbrio entre os grupos

| Frente | Peso | Por quê |
| --- | --- | --- |
| Fundação | ⭐⭐ | Muitas peças pequenas, mas todos dependem dela no 2º dia |
| Acesso | ⭐⭐⭐ | Login, segurança no banco e envio de e-mail (SMTP) |
| Mural | ⭐⭐ | Upload de foto e regras de curtida |
| Quiz | ⭐⭐⭐ | Conferir a resposta sem mostrar o gabarito |
| Ranking | ⭐⭐⭐ | A consulta de pontos é o SQL mais difícil do projeto, e são 5 telas |
| Admin | ⭐ | Uma tela com um campo e uma regra no banco |

O Admin é a frente mais leve. Quem ficar com ele termina cedo e **ajuda o Ranking**, que é a mais pesada: por exemplo, fazendo a tela de Regras (B25) ou o gráfico do Perfil (B21). Combinem isso no grupo.

### Fronteira entre Acesso e Admin

As duas mexem na tabela `docentes`, então a divisão precisa ser clara:

- **Acesso:** importar a planilha (B05), o login, e o `exigirLogin()` devolvendo `admin: true/false`.
- **Admin:** a tela `admin.html`, o campo e o botão que gravam um e-mail novo em `docentes`, e a regra no banco que só deixa **admin** gravar ali (`sql/admin.sql`).
- **Fundação:** só mostra o link "Admin" no menu quando `admin` for verdadeiro.

Esconder o link de quem não é admin é só conforto; a proteção de verdade é a regra no banco.

### Quem revisa quem

O PR é revisado por alguém do **outro grupo**: o Grupo I revisa o Grupo II, e o Grupo II revisa o Grupo I. Assim os dois grupos conhecem o projeto inteiro, e não só a sua metade. Combinem os pares na reunião e troquem a cada sprint.

## Papéis (somados ao trabalho de código)

| Papel | Quem | O que faz | Duração |
| --- | --- | --- | --- |
| Ponte com o professor (PO da equipe) | Felipe | Leva dúvidas e traz respostas; atualiza `01-produto-e-regras.md` | Projeto inteiro |
| Facilitador | Rotativo | Conduz a reunião da semana, cobra o check-in escrito, pergunta "alguém travou?" | 1 semana cada |
| Guardião do quadro | Rotativo | Mantém o Kanban em dia: cartão sem dono, cartão parado há 3 dias | 1 semana cada |
| Dono de frente | Um por frente | Responde pela sua funcionalidade, da tela ao banco | Projeto inteiro |
| Revisor | Todos | Revisa PR do outro grupo em até 48 h | Sempre |

Decisão travada: o dono da frente propõe, a equipe vota, a maioria decide. Dúvida sobre o que o cliente quer: a ponte pergunta ao professor.

## Mapa de arquivos: quem é dono de quê

```
secod/
│                                     GRUPO I
├── index.html              Acesso    (tela de login)
├── inicio.html             Fundação  (cronograma)
├── creditos.html           Fundação
├── mural.html              Mural
│                                     GRUPO II
├── quiz.html               Quiz
├── ranking.html            Ranking
├── perfil.html             Ranking
├── regras.html             Ranking
├── admin.html              Admin
├── componentes.html        Fundação  (vitrine das peças comuns; só a equipe usa)
│
├── css/
│   ├── tokens.css          Fundação  (cores, fontes, espaços do Figma)
│   ├── base.css            Fundação  (layout, menu, cabeçalho, botões, cartões, abas)
│   └── telas/
│       ├── inicio.css      Fundação
│       ├── login.css       Acesso
│       ├── mural.css       Mural
│       ├── quiz.css        Quiz
│       ├── ranking.css     Ranking   (também perfil e regras)
│       └── admin.css       Admin
├── js/
│   ├── supabase.js         Acesso    (conexão com o banco)
│   ├── auth.js             Acesso    (quem está logado)
│   ├── layout.js           Fundação  (desenha menu e cabeçalho)
│   ├── pontos.js           Ranking   (consulta de pontos, usada em várias telas)
│   └── telas/
│       ├── inicio.js       Fundação
│       ├── creditos.js     Fundação
│       ├── login.js        Acesso
│       ├── mural.js        Mural
│       ├── quiz.js         Quiz
│       ├── ranking.js      Ranking
│       ├── perfil.js       Ranking
│       ├── regras.js       Ranking
│       └── admin.js        Admin
├── sql/
│   ├── 01-tabelas.sql      Todos     (escrito pelo Acesso, revisado por todos)
│   ├── acesso.sql          Acesso    (regras de docentes e logins)
│   ├── mural.sql           Mural     (regras de fotos e curtidas)
│   ├── quiz.sql            Quiz      (função que confere a resposta)
│   ├── ranking.sql         Ranking   (consulta de pontos)
│   └── admin.sql           Admin     (só admin grava em docentes)
└── docs/                   Todos     (esta documentação)
```

Prefixo das classes CSS de cada frente (para não colidir): `inicio-`, `login-`, `mural-`, `quiz-`, `ranking-`, `admin-`. As classes sem prefixo (`.botao`, `.cartao`, `.aba`) são da Fundação.

Regra simples: **você só edita os arquivos da sua frente.** Precisou mudar o arquivo de outra frente? Abra um cartão no quadro pedindo, ou faça o PR e marque o dono como revisor — ele decide.

Como cada um mexe quase só nos próprios arquivos, os conflitos no Git ficam raros.

## Contratos: o que cada frente oferece às outras

Um contrato é uma promessa: "existe uma função com **este nome**, que recebe **isto** e devolve **aquilo**". Quem usa não precisa saber como ela funciona por dentro — só o nome e o que ela devolve.

```mermaid
flowchart LR
    subgraph G1["Grupo I"]
        F[Fundação]
        A[Acesso]
        M[Mural]
    end
    subgraph G2["Grupo II"]
        Q[Quiz]
        R[Ranking]
        AD[Admin]
    end
    F -->|"tokens.css, base.css, montarLayout"| M & Q & R & AD
    A -->|"supabase, exigirLogin, sair"| F & M & Q & R & AD
    R -->|"buscarMeusPontos (pontos no topo)"| F
    M & Q & AD -->|leem e gravam| B[(Banco Supabase)]
    R -->|"soma os pontos de logins, mural e quiz"| B
```

Repare nas setas que cruzam de um grupo para o outro: são os contratos que os dois grupos precisam combinar juntos na segunda, 15/12.

| Contrato | Quem oferece | O que faz | Quem usa |
| --- | --- | --- | --- |
| Variáveis de `css/tokens.css` (`--cor-primaria`, `--fonte-base`...) | Fundação | Cores, fontes e espaços do Figma | Todas as telas |
| Classes de `css/base.css` (`.botao`, `.cartao`, `.aba`...) | Fundação | Peças visuais comuns | Todas as telas |
| `montarLayout(paginaAtual)` em `js/layout.js` | Fundação | Desenha menu e cabeçalho e marca a página atual; deixa um espaço vazio `#pontos-topo` no cabeçalho | Todas as páginas |
| `supabase` em `js/supabase.js` | Acesso | A conexão com o banco | Todas as frentes |
| `exigirLogin()` em `js/auth.js` | Acesso | Devolve o docente logado `{ id, email, nome, curso, admin }`; se ninguém estiver logado, manda para o login | Todas as páginas |
| `sair()` em `js/auth.js` | Acesso | Faz logout | Menu (Fundação) |
| `buscarRanking()` em `js/pontos.js` | Ranking | Lista de docentes com pontos, já ordenada com o desempate | Ranking, Perfil |
| `buscarMeusPontos()` em `js/pontos.js` | Ranking | `{ total, login, mural, quiz, posicao }` de quem está logado | Perfil, gráfico, `#pontos-topo` |

Os nomes acima são a **proposta** do tech lead. A equipe confirma ou muda na segunda, 15/12 — depois disso, mudar um contrato exige avisar todos os que usam.

### Como uma tela usa os contratos

Exemplo do formato (não é o código pronto):

```html
<!-- mural.html -->
<body>
  <div id="layout"></div>        <!-- a Fundação desenha menu e cabeçalho aqui -->
  <main id="conteudo"></main>    <!-- a frente Mural desenha a tela aqui -->
  <script type="module" src="js/telas/mural.js"></script>
</body>
```

```js
// js/telas/mural.js
import { montarLayout } from '../layout.js';
import { exigirLogin } from '../auth.js';

const docente = await exigirLogin();   // contrato do Acesso
montarLayout('mural');                 // contrato da Fundação
// daqui para baixo, tudo é da frente Mural
```

Repare: a frente Mural escreve 2 linhas para ganhar menu, cabeçalho e login. Ela não precisa entender como essas partes funcionam por dentro.

Pesquise: "ES modules import export", "interface entre módulos", "separação de responsabilidades".

## Trabalhar em paralelo antes do contrato estar pronto: o dublê

Problema: no primeiro dia, o login ainda não existe. Como a frente Mural testa a tela dela?

Solução: quem oferece o contrato entrega **primeiro uma versão de mentira** (um "dublê"), com o nome e o formato certos, mas que devolve dados fixos. Exemplo:

```js
// js/auth.js — versão DUBLÊ, entregue pelo Acesso no 1º dia da Sprint 1
export async function exigirLogin() {
  return { id: 'teste-1', email: 'teste@exemplo.com', nome: 'Docente de Teste', curso: 'Teste', admin: true };
}
```

Todo mundo já pode programar usando `exigirLogin()`. Quando o Acesso terminar o login de verdade, troca o miolo da função — e **nenhuma outra frente precisa mudar nada**, porque o nome e o formato continuam iguais.

Ordem na Sprint 1:

1. **Segunda, 15/12:** a equipe confirma os nomes dos contratos.
2. **Até terça, 16/12:** Fundação entrega um `montarLayout` simples (mesmo feio) e o Acesso entrega o dublê do `exigirLogin`. O Ranking entrega o dublê do `buscarMeusPontos` na Sprint 2.
3. **Resto da sprint:** cada um faz a versão de verdade da sua parte, sem bloquear ninguém.

Pesquise: "stub", "mock", "programar contra uma interface".

## Um dia de trabalho de um dono de frente

1. Abra o quadro e pegue o próximo cartão da sua frente (mova para Fazendo).
2. No VS Code, vá para o `main`, sincronize e crie um ramo: `mural-curtidas`, por exemplo.
3. Pesquise o que o cartão pede (os termos estão no passo a passo).
4. Programe **só nos seus arquivos**, usando os contratos das outras frentes.
5. Teste no navegador e no modo celular (F12). Commits pequenos.
6. Abra o Pull Request, descreva como testar e marque o revisor da tabela acima.
7. Enquanto espera a revisão, revise o PR de alguém.
8. Aprovado: merge, apague o ramo, mova o cartão para Feito.

## Quando alguém trava

- Travou mais de 1 hora: pergunte no grupo, dizendo o que tentou.
- Uma frente está atrasando as outras: o facilitador junta as pessoas numa chamada de 30 minutos de programação em dupla.
- Uma frente inteira atrasou: a ponte avisa o professor na mesma semana e a equipe decide o que cortar (itens Could primeiro).
