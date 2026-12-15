# Guia da frente Mural

**Dono:** (nome) · **Grupo:** I (Fundação, Acesso e Mural) · **Histórias:** B07, B08, B09, B15 · **Revisa os PRs de:** alguém do Grupo II (combinar na reunião)

## O que é o Mural

O Mural é a tela mais usada do evento: é onde os docentes postam a foto do dia e curtem as fotos dos colegas. Você é dono dela inteira, da tela ao banco:

1. **As 6 abas** (B07): uma por dia, de 20 a 25/01.
2. **Publicar** (B08): 1 foto por dia, com legenda; editar e apagar as próprias.
3. **Curtir** (B09): curtir e descurtir fotos dos outros.
4. **Filtro** (B15): só se sobrar tempo.

### O que você NÃO faz

- **Somar pontos:** é do Ranking. Você grava os **fatos** (a foto foi postada, a curtida aconteceu) e o Ranking transforma isso em pontos.
- **Menu, cabeçalho, cores e o estilo das abas:** são da Fundação. Você usa as classes `.aba` e `.aba-ativa` dela e escreve só o que acontece no clique.
- **Login:** é do Acesso. Você chama `exigirLogin()` e recebe quem está logado.

### As regras que você precisa garantir

Estas regras moram **no banco**, não só na tela. Esconder um botão não impede ninguém de burlar pelo console.

| Regra | Origem |
| --- | --- |
| 1 foto por pessoa por dia, até 6 | Professor |
| Pode postar na aba de um dia que já passou | Professor |
| Não pode postar na aba de um dia que ainda não chegou | Proposta (aguardando o professor) |
| Só o dono edita ou apaga a própria foto | Professor |
| Foto apagada continua no banco, marcada como apagada (soft delete) | Professor: as curtidas nela continuam valendo |
| Não curtir a própria foto | Regulamento |
| Não curtir a mesma foto 2 vezes | Regulamento |
| Descurtir apaga a curtida (e o Ranking tira os pontos dela) | Professor |

### Como saber que fez bem

- O mural funciona bem no celular, inclusive com foto tirada na hora pela câmera do iPhone.
- As fotos carregam rápido, mesmo com 300 docentes postando.
- Nenhuma regra da tabela acima pode ser burlada pelo console.

## Seus arquivos

| Arquivo | O que é |
| --- | --- |
| `mural.html` | A tela do mural |
| `css/telas/mural.css` | Estilo só do mural, com prefixo `mural-` |
| `js/telas/mural.js` | A lógica da tela |
| `sql/mural.sql` | Regras de segurança de `publicacoes`, `curtidas` e das fotos no Storage |

## Seus contratos

O que você **usa**:

| Contrato | De quem |
| --- | --- |
| `montarLayout('mural')` | Fundação |
| `.aba`, `.aba-ativa`, `.cartao`, `.botao` e as variáveis de cor | Fundação |
| `exigirLogin()` e `supabase` | Acesso |

O que você **promete**: as tabelas `publicacoes` e `curtidas`. O Ranking lê essas tabelas para calcular os pontos, então **os nomes das colunas são um contrato**. Depois de combinados no modelo de dados, mudar um nome de coluna exige avisar o Ranking antes.

## Sprint 1 (15 a 21/12), dia a dia

Nesta sprint não há banco: tudo funciona com um **array de mentira** no próprio JavaScript. É de propósito: quando o banco chegar, você só troca de onde os dados vêm.

### Segunda, 15/12: modelo de dados

1. Reunião de todos: o roteiro está em [07-modelo-de-dados.md](../07-modelo-de-dados.md). Você é dono de `publicacoes` e `curtidas`: chegue tendo lido as perguntas delas.

### Terça, 16/12: os dados de mentira

1. Em `js/telas/mural.js`, crie um array com umas 10 publicações de mentira, espalhadas pelos 6 dias. Cada uma com: id, nome do autor, dia, endereço de uma foto, legenda, quantas curtidas tem e se **você** já curtiu.
   - Use fotos de exemplo da internet (pesquise "picsum photos" ou "placeholder image").
2. Crie também uma variável `hoje`, com uma data que você escolhe. Assim dá para testar "o dia 22" sem esperar janeiro.
   - Pesquise: "array de objetos JavaScript", "new Date", "comparar datas JavaScript".
- Pronto quando: `console.log` do array mostra as 10 publicações.

### Quarta, 17/12: as 6 abas

1. Use o `montarLayout('mural')` da Fundação e o dublê do `exigirLogin()`.
2. Desenhe as 6 abas (20 a 25/01). Clicar numa aba mostra só as publicações daquele dia.
3. Abas de dias depois de `hoje` aparecem bloqueadas.
   - Pesquise: "array filter", "addEventListener click", "classList.toggle", "dataset data-attribute".
- Pronto quando: clicar em cada aba mostra só as fotos do dia certo, e a aba de um dia futuro não abre.

### Quinta, 18/12: o cartão de foto e a curtida

1. Cada publicação vira um cartão: foto, nome do autor, legenda, coração e contador.
2. Clicar no coração curte; clicar de novo descurte; o contador acompanha.
3. No cartão das **suas** fotos, o coração não aparece (ou fica desativado).
   - Pesquise: "createElement vs innerHTML", "template literals", "textContent e segurança (XSS)".
   - Pense: por que é perigoso colocar a legenda que o usuário escreveu dentro de `innerHTML`?
- Pronto quando: curtir e descurtir funcionam, e não dá para curtir a própria foto.

### Sexta, 19/12: nova publicação

1. Um botão "Nova publicação" abre um formulário: escolher foto e escrever a legenda.
2. Mostre a prévia da foto escolhida antes de publicar.
3. Publicar acrescenta ao array, na aba de `hoje`. Se você já postou hoje, o botão fica bloqueado com a mensagem "Você já publicou a foto de hoje".
   - Pesquise: "input type file accept image", "capture camera input mobile", "URL.createObjectURL", "dialog HTML".
- Pronto quando: a foto nova aparece na aba do dia, e a segunda tentativa no mesmo dia é bloqueada.

### Sábado, 20/12: editar, apagar e celular

1. Nas suas publicações, botões "Editar" (legenda) e "Apagar", com confirmação antes de apagar.
2. Teste tudo no modo celular do F12 (375 px de largura).
   - Pesquise: "confirm JavaScript", "CSS grid auto-fill minmax", "object-fit cover".
- Pronto quando: tudo funciona no modo celular, sem rolagem lateral.

### Domingo, 21/12: checagem

1. Mostre a tela na chamada de checagem.
2. Se você criou estilos de botão, aba ou cartão por conta própria, combine com a Fundação quais viram peça comum.

## Sprint 2 (22/12 a 04/01): ligar ao banco

1. **Onde a foto fica:** a foto não vai para a tabela. Ela vai para o **Storage** do Supabase (um "HD" de arquivos), e a tabela guarda só o caminho dela.
   - Crie o bucket `fotos`. Organize por pasta de cada docente, por exemplo `fotos/<id-do-docente>/<arquivo>.jpg`.
   - Pesquise: "Supabase Storage bucket", "Supabase Storage upload", "Storage policies".
2. **Diminuir a foto antes de enviar:** a foto da câmera do celular tem de 3 a 8 MB. Redimensione no navegador para uns 1280 px no lado maior, em JPEG.
   - Pesquise: "redimensionar imagem com canvas JavaScript", "canvas toBlob jpeg quality".
   - Teste com foto de **iPhone**: o formato HEIC pode não abrir no canvas. Pesquise "HEIC no navegador" e teste antes de achar que funciona.
3. **Publicar de verdade:** envia a foto ao Storage e grava a linha em `publicacoes` (autor, dia, caminho da foto, legenda).
4. **Listar por aba:** busca as publicações do dia, sem as apagadas, das mais novas para as mais antigas, com o nome do autor e quantas curtidas cada uma tem.
   - Pesquise: "supabase select eq order", "supabase select com relacionamento (foreign table)", "count".
5. **Curtir e descurtir:** curtir grava uma linha em `curtidas`; descurtir apaga a linha.
6. **Apagar:** marca a publicação como apagada (a coluna de data de exclusão), sem apagar a linha.
7. **Regras no banco** em `sql/mural.sql`:
   - 1 foto por pessoa por dia (contando só as que não foram apagadas).
   - Só o dono edita ou apaga.
   - Não curtir a própria foto; não curtir 2 vezes.
   - Não gravar na aba de dia futuro.
   - Cada um só envia fotos para a própria pasta no Storage.
   - Pesquise: "partial unique index Postgres", "Supabase RLS with check", "Postgres trigger", "auth.uid()".
- Pronto quando: os critérios de aceite da B07, B08 e B09 passam, e cada regra acima é recusada também pelo console.

## Sprint 3 (05 a 11/01)

1. **Fotos que não travam o celular:** no mural, mostre miniaturas e carregue a foto só quando ela aparece na tela.
   - Pesquise: "img loading lazy", "Supabase image transformation", "srcset".
2. **Mensagens claras para cada erro:** sem internet, foto grande demais, já postou hoje, aba ainda fechada.
3. **Teste com celulares reais:** pelo menos um iPhone e um Android, foto tirada na hora pela câmera.
4. **Se sobrar tempo:** o filtro do mural (B15).
- Pronto quando: postar pela câmera do iPhone e do Android funciona, e uma aba com 30 fotos abre rápido no 4G.

## Semana de teste e evento

- **Limpeza (19/01):** as fotos de teste saem do banco **e do Storage**. Combine com o Felipe.
- **Plantão (20 a 28/01):** fique de olho no tamanho do Storage no painel do Supabase (o plano grátis tem limite) e nas reclamações de "a foto não sobe".
- **Foto imprópria:** quem apaga e como? Pergunta para o professor, na lista de perguntas em aberto.
