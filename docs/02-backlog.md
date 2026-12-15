# Backlog

São 20 itens que precisam entrar (**Must**), 1 que deveria (**Should**) e 2 que só entram se sobrar tempo (**Could**). Cada item é uma **história de usuário**: "Como [quem], quero [o quê], para [por quê]". O quadro do GitHub Projects tem um cartão por linha.

Tamanho: **P** = até 2 dias de uma pessoa; **M** = até 4 dias; **G** = maior que isso — quebre em partes menores antes de começar.

| ID | História | Prioridade | Tamanho | Frente |
| --- | --- | --- | --- | --- |
| B01 | Como equipe, quero o projeto criado com pastas, cores e fontes definidas, para todos começarem iguais | Must | M | Fundação |
| B02 | Como docente, quero um layout com menu lateral e cabeçalho com o tema da SECOD, para navegar entre as telas | Must | M | Fundação |
| B03 | Como docente, quero usar o portal no celular sem rolagem lateral | Must | M | Fundação |
| B14 | Como organização, quero o portal publicado num endereço público | Must | P | Fundação |
| B13 | Como equipe, quero uma tela de créditos com os nomes dos alunos | Must | P | Fundação |
| B18 | Como docente, quero ver o cronograma do evento na tela Início, dia a dia (vem de uma tabela no banco) | Must | M | Fundação |
| B04 | Como docente, quero entrar com meu e-mail, por um código enviado ao e-mail | Must | M | Acesso |
| B05 | Como organização, quero que só os e-mails da planilha de headcount entrem (nome, e-mail e curso importados de um CSV) | Must | P | Acesso |
| B06 | Como visitante não autorizado, quero ver uma mensagem clara de acesso negado | Must | P | Acesso |
| B23 | Como docente, quero ganhar 1 ponto no primeiro acesso de cada dia do evento | Must | P | Acesso |
| B24 | Como admin, quero um campo para acrescentar um e-mail novo à lista de autorizados (exceção: só adicionar) | Must | P | Admin |
| B07 | Como docente, quero ver o mural com 6 abas, uma por dia (20 a 25/01) | Must | M | Mural |
| B08 | Como docente, quero publicar 1 foto por dia (até 6) e editar ou apagar as minhas | Must | M | Mural |
| B09 | Como docente, quero curtir fotos de outros participantes, e só as 3 primeiras curtidas valem pontos | Must | M | Mural |
| B10 | Como docente, quero responder às 2 perguntas de cada workshop, uma vez só | Must | G | Quiz |
| B11 | Como organização, quero os 4 workshops e as 8 perguntas cadastrados com a resposta certa, pelo painel do Supabase | Must | P | Quiz |
| B12 | Como docente, quero ver o ranking geral com nomes, pontos e a minha posição, com o desempate oficial | Must | M | Ranking |
| B17 | Como docente, quero um perfil com meus pontos e meu histórico | Must | M | Ranking |
| B21 | Como docente, quero um gráfico dos meus pontos por etapa (login, mural, quiz) | Must | M | Ranking |
| B25 | Como docente, quero uma tela de regras de pontuação que deixe claro: 1 foto por dia, até 3 curtidas pontuadas, 2 perguntas por workshop | Must | P | Ranking |
| B16 | Como docente, quero ver meus pontos no topo de todas as telas | Should | P | Ranking |
| B15 | Como docente, quero filtrar o mural | Could | P | Mural |
| B20 | Como docente, quero um cronômetro no quiz | Could | P | Quiz |
| B19 | Avisos da organização | Fora | — | O professor dispensou |
| B22 | Comentar publicações | Fora | — | O regulamento não permite |

A **B10** é G: a frente Quiz quebra em partes menores antes de começar (mostrar a pergunta, gravar a resposta, conferir no banco).

> **Alerta do PO:** com 20 itens obrigatórios até 12/01, o plano não tem folga. Perfil, gráfico, ranking, regras e pontos no topo usam os mesmos números: façam a consulta de pontos **uma vez só** e reaproveitem. Se uma sprint atrasar, avisem o professor na mesma semana.

## Critério de aceite: exemplo para copiar

Toda história Must ganha de 2 a 4 critérios no cartão antes de alguém pegar. Exemplo, para a B09:

- Clicar em curtir soma 1 no contador e o coração fica preenchido.
- Clicar de novo desfaz a curtida e tira os pontos dela.
- Recarregar a página mantém o estado.
- Não é possível curtir a própria foto.
- Tentar curtir duas vezes pelo console do navegador é recusado pelo banco.

Pesquise: "user story", "critérios de aceite", "priorização MoSCoW".
