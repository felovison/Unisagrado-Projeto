# Modelo de dados

O modelo de dados é o desenho das tabelas do banco: quais existem, que colunas cada uma tem e como elas se ligam. É o **contrato mais importante do projeto**: todas as frentes leem e gravam nessas tabelas. Mudar uma tabela depois que três telas já usam custa caro; mudar no papel custa uma borracha.

**Quando:** segunda, 15/12, todos juntos, em chamada (1h30 a 2h).
**Pronto quando:** as 9 tabelas estão preenchidas neste arquivo, o teste da história da Ana (no fim) passou, e o tech lead revisou. Só depois disso alguém cria tabela no Supabase.

---

## Parte 1: os conceitos (leiam antes da reunião)

Pense numa planilha do Excel:

| Banco | Planilha | Exemplo |
| --- | --- | --- |
| **Tabela** | Uma aba | `docentes` |
| **Coluna** | Um cabeçalho | `email` |
| **Linha** (registro) | Uma linha preenchida | Ana, ana@unisagrado.edu.br, Direito |
| **Tipo** | O formato da célula | texto, número, data, verdadeiro/falso |

A diferença para a planilha: **o banco obedece regras.** Vocês dizem "esta coluna não pode ficar vazia" ou "não pode repetir", e o banco recusa qualquer gravação que quebre a regra — venha de onde vier, até do console do navegador. É por isso que as regras de pontuação moram no banco.

### Os 6 conceitos que vocês vão usar

1. **Chave primária (PK):** a coluna que identifica cada linha, sem repetir nunca. Como o RA de um aluno: dois alunos podem ter o mesmo nome, nunca o mesmo RA. Normalmente é uma coluna `id`.
2. **Chave estrangeira (FK):** uma coluna que guarda o `id` de uma linha de **outra** tabela. É assim que as tabelas se ligam. Ex.: a publicação guarda `docente_id` para saber de quem ela é.
3. **NOT NULL:** a coluna é obrigatória.
4. **UNIQUE:** o valor não pode se repetir na tabela. Também vale para **combinações**: "a mesma pessoa não pode ter dois logins no mesmo dia" é um UNIQUE em (`docente_id`, `dia`) juntos.
5. **Relacionamento 1 para N:** um docente tem **muitas** publicações; cada publicação é de **um** docente. A FK sempre fica do lado do "muitos".
6. **Dado derivado:** um número que dá para calcular a partir de outros não é guardado. Por isso **não existe tabela de pontos**: os pontos são calculados somando logins, fotos, curtidas e respostas do quiz.

### Os tipos de coluna que bastam

| Tipo no Postgres | Para quê | Exemplo |
| --- | --- | --- |
| `uuid` | Identificador gerado pelo banco | `id` |
| `text` | Qualquer texto | nome, e-mail, legenda |
| `integer` | Número inteiro | ordem, valor de pontos |
| `boolean` | Verdadeiro ou falso | `admin` |
| `date` | Só a data | o dia da aba do mural |
| `timestamptz` | Data e hora, com fuso | quando curtiu |

Pesquise: "chave primária e chave estrangeira", "relacionamento 1:N", "chave composta", "tipos de dados PostgreSQL", "timestamptz".

---

## Parte 2: o mapa (as tabelas e como se ligam)

Este é o esqueleto que o tech lead propõe. As **colunas** vocês decidem na Parte 3.

```mermaid
erDiagram
    docentes ||--o{ logins_diarios : "entra em"
    docentes ||--o{ publicacoes : "publica"
    docentes ||--o{ curtidas : "curte"
    publicacoes ||--o{ curtidas : "recebe"
    workshops ||--o{ perguntas : "tem"
    perguntas ||--o{ alternativas : "tem"
    docentes ||--o{ respostas_quiz : "responde"
    perguntas ||--o{ respostas_quiz : "recebe"
    alternativas ||--o{ respostas_quiz : "escolhida em"
```

Como ler: `docentes ||--o{ publicacoes` significa "um docente tem zero ou muitas publicações".

Além dessas, duas tabelas soltas, sem ligação com as outras:
- **cronograma** — a programação do evento, para a tela Início.
- **configuracao** — os valores de pontos e as datas, para ninguém escrever número no meio do código.

| Tabela | Uma linha representa... | Frente dona |
| --- | --- | --- |
| docentes | Uma pessoa autorizada a entrar | Acesso |
| logins_diarios | Um dia em que uma pessoa entrou | Acesso |
| publicacoes | Uma foto postada | Mural |
| curtidas | Uma pessoa curtindo uma foto | Mural |
| workshops | Um dos 4 workshops | Quiz |
| perguntas | Uma das 8 perguntas | Quiz |
| alternativas | Uma opção de resposta de uma pergunta | Quiz |
| respostas_quiz | Uma pessoa respondendo uma pergunta do quiz (não existe resposta em publicação) | Quiz |
| cronograma | Um item da programação | Fundação |
| configuracao | Um valor ajustável | Ranking |

---

## Parte 3: as colunas (preencham na reunião)

### Exemplo resolvido: `docentes`

Usem esta como modelo para as outras.

| Coluna | Tipo | Regras | Por quê |
| --- | --- | --- | --- |
| `id` | uuid | PK, gerado pelo banco | Identifica a pessoa. Se ela trocar de e-mail, o `id` continua o mesmo e os pontos não se perdem |
| `email` | text | NOT NULL, UNIQUE, sempre minúsculo | É por ele que o login encontra a pessoa |
| `nome` | text | NOT NULL | Vem da planilha; aparece no ranking |
| `curso` | text | — | Vem da planilha |
| `admin` | boolean | NOT NULL, padrão falso | Quem pode usar o campo de adicionar e-mail |
| `criado_em` | timestamptz | padrão: agora | Saber quando a pessoa entrou na lista |

Repare na decisão do `id`: por que não usar o e-mail como chave primária? Porque, se um dia o e-mail mudar, todas as tabelas que apontam para ele teriam de mudar junto. O `id` nunca muda.

### Agora vocês: uma tabela por vez

Para cada tabela, copiem a tabelinha do exemplo (Coluna / Tipo / Regras / Por quê) e respondam às perguntas. As perguntas apontam o caminho; a resposta é de vocês.

#### `logins_diarios` (B23)
- Que duas colunas bastam para dizer "a Ana entrou no dia 21/01"?
- Como o banco impede o segundo registro da Ana no mesmo dia? (Dica: UNIQUE de duas colunas, ou chave primária composta.)
- O "dia" é o dia de Brasília ou o de Londres? Onde isso importa?

#### `publicacoes` (B07, B08)
- Como saber de quem é a foto? E em qual aba (dia) ela está?
- A foto não fica no banco: fica no Storage. O que a tabela guarda, então?
- Apagar é **soft delete**: a linha fica, marcada como apagada. Que coluna faz essa marca? (Dica: uma data que fica vazia enquanto a foto existe.)
- "1 foto por dia" é um UNIQUE de quais colunas? E se a Ana apagar a foto do dia 21, ela pode postar outra no mesmo dia? → **pergunta para o professor**; a resposta muda essa regra.

#### `curtidas` (B09)
- Que duas FKs a curtida precisa?
- Como impedir a mesma pessoa de curtir a mesma foto duas vezes?
- "Só as 3 primeiras curtidas valem pontos": que coluna permite saber quais foram as 3 primeiras?
- Descurtir apaga a linha ou marca como desfeita? Pense: desfazer tira os pontos, e o regulamento não pede histórico.
- Se a Ana descurte a 2ª curtida, a 4ª passa a valer? → **pergunta para o professor**.

#### `workshops`, `perguntas` e `alternativas` (B11)
- O que um workshop precisa ter para aparecer na tela? (título, dia, ordem...)
- Como a pergunta sabe a qual workshop pertence?
- As alternativas ficam em colunas (`alternativa_a`, `alternativa_b`...) ou numa tabela própria? Pensem: e se uma pergunta tiver 3 opções e outra tiver 5?
- **Onde fica a resposta certa?** Lembrem: o navegador não pode conseguir ler essa coluna, nem pelo F12. Ela precisa estar num lugar que a regra de segurança consiga esconder.

#### `respostas_quiz` (B10)
- Que FKs a resposta precisa?
- Como impedir responder 2 vezes a mesma pergunta?
- Guardar "acertou: sim/não" numa coluna é dado derivado (dá para calcular comparando com a resposta certa). Mesmo assim, vale guardar? Pensem em quem calcula: o navegador não pode, porque não vê o gabarito.

#### `cronograma` (B18)
- O que aparece num item da programação? (dia, horário, título, local, palestrante?) Olhem o formato quando a organização enviar; até lá, desenhem o que acharem razoável.

#### `configuracao`
- Duas formas possíveis: uma linha com uma coluna para cada valor (`pontos_foto`, `pontos_curtida`...), ou várias linhas com `chave` e `valor`. Qual é mais fácil de ler? Qual é mais fácil de acrescentar um valor novo?
- Valores que precisam estar lá: pontos por foto (16), por curtida (2), limite de curtidas (3), pontos por resposta (2), por acerto (7), primeiro e último dia do evento, data em que o quiz fecha.

---

## Parte 4: as regras que o banco precisa garantir

Confiram se o modelo de vocês permite garantir cada uma. Se alguma não couber, falta coluna ou falta UNIQUE.

- [ ] Só entra quem está em `docentes`.
- [ ] 1 login por pessoa por dia.
- [ ] 1 foto por pessoa por dia; foto apagada continua no banco.
- [ ] Não curtir a própria foto; não curtir a mesma foto 2 vezes.
- [ ] Dá para saber quais foram as 3 primeiras curtidas de cada pessoa.
- [ ] 1 resposta por pessoa por pergunta.
- [ ] A resposta certa nunca chega ao navegador.
- [ ] Nenhum ponto é guardado; todos são calculados.
- [ ] Dá para desempatar: pontos de quiz, de login, de mural, e quem chegou primeiro (que coluna diz "quando"?).

---

## Parte 5: o teste da história da Ana

Último passo da reunião. Peguem o modelo e "joguem" esta história, escrevendo no papel as linhas que cada ação cria em cada tabela:

1. A organização importa a planilha: Ana (ana@exemplo.com, Direito) e Bruno (bruno@exemplo.com, Medicina).
2. 20/01: Ana entra no portal. Entra de novo à tarde.
3. 20/01: Ana posta uma foto na aba do dia 20.
4. 21/01: Bruno entra e curte a foto da Ana.
5. 21/01: Ana tenta curtir a própria foto. (Deve ser recusado: qual regra recusa?)
6. 22/01: Ana responde a pergunta 1 do Workshop 1 e acerta.
7. 22/01: Ana apaga a foto do dia 20.

Agora calculem **à mão**, olhando só as linhas que vocês escreveram, os pontos de Ana e de Bruno. Se conseguiram calcular, o modelo funciona. Se em algum passo faltou onde anotar algo, falta uma coluna ou uma tabela.

Guardem essa folha: ela vira o teste da frente Ranking na Sprint 2, quando a consulta de pontos tiver de chegar ao mesmo número.

## Depois da reunião

1. Preencham as tabelas da Parte 3 neste arquivo, num ramo `modelo-de-dados`, e abram PR.
2. Mandem para o tech lead revisar.
3. Aprovado o PR, a frente Acesso transforma o modelo no arquivo `sql/01-tabelas.sql` (Sprint 2, 22/12).

Pesquise para a reunião: "diagrama entidade-relacionamento", "draw.io ER diagram", "soft delete", "normalização de banco de dados (1FN, 2FN)".
