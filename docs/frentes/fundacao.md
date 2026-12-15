# Guia da frente Fundação

**Dono:** Felipe · **Grupo:** I (Fundação, Acesso e Mural) · **Histórias:** B01, B02, B03, B14, B13, B18 · **Revisa os PRs de:** alguém do Grupo II (combinar na reunião)

## O que é a Fundação

A Fundação constrói o **prédio**, não as lojas. Você entrega três coisas que todas as outras telas usam:

1. **A identidade visual**: cores, fontes e espaços do Figma, num arquivo só (`css/tokens.css`).
2. **O esqueleto**: menu, cabeçalho e o layout que se adapta ao celular (`css/base.css` + `js/layout.js`).
3. **O endereço público**: o site publicado e funcionando.

E duas telas suas: **Créditos** e **Início** (com o cronograma do evento).

No Grupo I, você e o dono do Acesso entregam os contratos que todo mundo usa (menu e login), então combinem juntos o formato do `exigirLogin()` e do `montarLayout()` logo no 1º dia. O Mural, do seu grupo, costuma ser o primeiro a usar as suas peças: peça a ele para testar cedo.

### O que você NÃO faz

Login, mural, quiz, ranking, perfil. Se você estiver escrevendo código que mexe com fotos, perguntas ou pontos, está na frente errada.

### Como saber que fez bem

A Fundação bem feita é **invisível**:

- As outras frentes ganham menu e cabeçalho com 1 linha (`montarLayout('mural')`) e nunca copiam o menu.
- Trocar uma cor em `tokens.css` muda o site inteiro.
- Ninguém precisa te perguntar "qual é o vermelho?" — está tudo nas variáveis.

## Seus arquivos

| Arquivo | O que é |
| --- | --- |
| `inicio.html`, `creditos.html` | Suas duas telas |
| As páginas vazias de todas as telas | Você cria no 1º dia; depois cada frente assume a sua |
| `css/tokens.css` | Variáveis de cor, fonte, tamanho, espaço, borda |
| `css/base.css` | Layout geral, menu, cabeçalho e peças comuns (`.botao`, `.cartao`, `.aba`) |
| `css/telas/inicio.css` | Estilo só da Início, com prefixo `inicio-` |
| `js/layout.js` | A função `montarLayout(paginaAtual)` |
| `js/telas/inicio.js`, `js/telas/creditos.js` | A lógica das suas telas |
| `componentes.html` | A vitrine: cada peça comum, com o código ao lado para copiar (só a equipe usa) |

## Seus contratos (o que você promete às outras frentes)

| Contrato | Promessa |
| --- | --- |
| `montarLayout(paginaAtual)` | Desenha menu e cabeçalho dentro de `<div id="layout">`, marca a página atual no menu e deixa um `<span id="pontos-topo">` vazio no cabeçalho (o Ranking preenche) |
| Variáveis de `tokens.css` | Os nomes não mudam depois de combinados. Pode mudar o valor (o tom de vermelho), nunca o nome (`--cor-primaria`) |
| Classes de `base.css` | `.botao`, `.cartao`, `.aba` e o que mais combinarem, sempre mostradas na vitrine `componentes.html` |

### Como as outras frentes ficam sabendo das suas classes

1. **A vitrine** (`componentes.html`): uma página com cada peça pronta e a linha de código para copiar. Ela usa o mesmo `base.css` do site, então nunca fica desatualizada.
2. **O aviso:** peça nova pronta, avise no grupo e na descrição do PR: "Aba pronta: `.aba` e `.aba-ativa`, exemplo na vitrine".
3. **A revisão de PR:** se alguém criou um botão próprio que já existe na vitrine, o revisor pede para trocar.

### As duas regras que valem desde o 1º dia

Até a vitrine ficar pronta, cada frente pode criar os próprios estilos, desde que:

1. **Use o prefixo da frente** nas classes (`mural-`, `quiz-`, `login-`, `ranking-`, `admin-`, `inicio-`). Sem prefixo, duas frentes criam `.botao` diferentes e uma apaga a outra.
2. **Use as variáveis de cor e fonte**, nunca o código da cor escrito na mão: `var(--cor-primaria)`, e não `#c8102e`.

Nos **checks de 21/12 e 04/01**, vocês comparam as telas, escolhem a melhor versão de cada peça repetida, e você a transforma em peça comum. Isso se chama **refatoração**.

Você usa um contrato de outra frente: `exigirLogin()` e `sair()` do Acesso (o botão "Sair" do menu).

## Sprint 1 (15 a 21/12), dia a dia

Você é a frente que as outras esperam no começo: **o dia 2 é o mais importante**.

### Segunda, 15/12: estrutura

1. De manhã/tarde: chamada do modelo de dados e dos contratos (todos).
2. Criar as pastas do mapa (`03-equipe-e-frentes.md`) e uma página HTML vazia para cada tela. Toda página tem o mesmo esqueleto: `<div id="layout">`, `<main id="conteudo">` e o `<script type="module">` da tela.
   - Pesquise: "estrutura básica HTML5", "meta viewport", "script type module".
   - Pronto quando: abrir cada página no Live Server não dá erro no console.

### Terça, 16/12: o primeiro `montarLayout` (feio, mas funcionando)

1. Escrever `montarLayout(paginaAtual)` em `js/layout.js`: ele coloca dentro de `#layout` um cabeçalho com "SECOD" e uma lista de links para as telas. Sem estilo nenhum ainda.
2. Usar nas páginas vazias e abrir PR **no mesmo dia**. Peça revisão rápida: as outras frentes começam a usar amanhã.
   - Pesquise: "export function JavaScript", "document.createElement", "innerHTML vs textContent", "classList.add".
   - Pronto quando: clicar nos links do menu navega entre todas as páginas, e o link da página atual aparece diferente (mesmo que seja só em negrito).

### Quarta, 17/12: as cores e fontes do Figma

1. Abrir o Figma e anotar: a cor principal (o vermelho), as cores de fundo, de texto, dos cinzas e de sucesso/erro; a fonte; os tamanhos de texto; o arredondamento dos cantos; os espaçamentos.
2. Transformar cada uma numa variável em `css/tokens.css`, com nome que diga **para que serve** (`--cor-primaria`), não **como é** (`--vermelho`). Ao lado de cada uma, um comentário curto dizendo onde usar, por exemplo `/* botões principais, aba ativa */`.
3. Avisar no grupo: "variáveis prontas, usem `var(--nome)` em vez do código da cor".
   - Pesquise: "CSS custom properties", "seletor :root", "design tokens", "Figma inspecionar cores", "Google Fonts".
   - Pronto quando: trocar `--cor-primaria` para azul deixa azul tudo que era vermelho.

### Quinta, 18/12: o layout no computador

1. Em `css/base.css`: menu lateral à esquerda, cabeçalho no topo, conteúdo ocupando o resto.
   - Pesquise: "CSS Grid grid-template-areas", "position sticky".
   - Pronto quando: no computador, a tela tem a mesma disposição do Figma.

### Sexta, 19/12: o layout no celular

1. No celular, o menu lateral vira um botão (☰) que abre e fecha o menu.
2. Comece pelo celular e acrescente o computador com media query (mobile first).
   - Pesquise: "mobile first media queries", "menu hamburger acessível", "aria-expanded".
   - Pronto quando: no modo celular do F12 (375 px de largura), não há rolagem lateral e o menu abre e fecha.

### Sábado, 20/12: peças comuns e vitrine

1. Olhar no Figma **todos** os lugares onde botões, cartões e abas aparecem (mural, quiz, Início) e desenhar uma versão que sirva para todos.
2. Criar em `base.css`: `.botao` (principal e secundário), `.cartao`, `.aba` e `.aba-ativa`.
3. Criar `componentes.html`: para cada peça, um título, a peça funcionando e a linha de código para copiar.
   - Pesquise: "style guide", "BEM CSS naming", "estados hover focus disabled".
   - Pronto quando: a vitrine mostra as 4 peças, e uma pessoa do Grupo II consegue usar uma delas só olhando a vitrine.

### Domingo, 21/12: publicar e o primeiro check

1. Publicar no GitHub Pages.
   - Pesquise: "GitHub Pages deploy from branch".
2. **Check com a equipe (1 hora, em chamada):** cada um compartilha a tela; vocês procuram o que se repete ("eu fiz um botão vermelho", "eu também"); escolhem a melhor versão; você a leva para `base.css` e para a vitrine; cada frente troca a classe própria pela comum num PR pequeno.
   - Pesquise: "refatoração".
   - Pronto quando: o endereço público abre no celular de alguém da equipe, e a lista de peças repetidas virou cartões no quadro.

## Sprint 2 (22/12 a 04/01)

1. **Créditos (B13):** a tela com os nomes da equipe e o papel de cada um.
2. **Botão "Sair"** no menu, usando o `sair()` do Acesso.
3. **Link "Admin" no menu:** só aparece quando `exigirLogin()` devolver `admin: true`. A tela de admin em si é da frente Admin.
4. **Cronograma na Início (B18):** a tela lê a tabela `cronograma` (com itens de teste) e mostra a programação do dia, com abas ou seções por dia.
   - Pesquise: "supabase select order", "agrupar array por data JavaScript", "Intl.DateTimeFormat pt-BR".
   - Pronto quando: mudar um item na tabela muda a tela, sem mexer no código.
5. Revisar os PRs do Grupo II, olhando o celular.
6. **Segundo check (04/01):** o mesmo roteiro do dia 21/12, com o que apareceu ao ligar as telas ao banco.

## Sprint 3 (05 a 11/01)

1. Revisão geral no celular: todas as telas conferidas com o Figma.
2. Página de erro amigável (quando algo falha ao carregar) e ícone do site (favicon).
3. Ajudar quem estiver atrasado: a Fundação costuma terminar antes das outras frentes.

## Seu outro papel: ponte com o professor

Além da Fundação, você leva e traz as decisões. Datas que dependem de você:

- [ ] **Já:** perguntar se o uso de IA é permitido e em que medida.
- [ ] **Já:** pontuação do mural (100 ou 180), limite de curtidas, qual é o último dia, abas futuras.
- [ ] **Até 05/01:** um domínio ou o servidor de e-mail da instituição, para o login aguentar o dia 20/01.
- [ ] **Até 08/01:** o cronograma do evento.
- [ ] **Até 12/01:** as 8 perguntas reais com as respostas certas.
- [ ] **Até 13/01:** a planilha de headcount final.

Cada resposta que chegar: atualize `docs/01-produto-e-regras.md` no mesmo dia.

## Treino antes da Sprint 1 (30 minutos)

Numa pasta `treino`, fora do projeto:

1. Crie `estilo.css` com `:root { --cor-primaria: red; }` e uma classe `.botao` com `background: var(--cor-primaria);`.
2. Crie `vitrine.html` e `quiz.html`, os dois ligando o mesmo `estilo.css`, cada um com um `<button class="botao">`.
3. Abra os dois no Live Server.
4. Troque `red` por `green` só na linha do `:root`.
- Pronto quando: os botões das duas páginas ficaram verdes com uma única mudança.

É a Fundação inteira em miniatura: uma variável, uma classe, usadas em várias páginas.
