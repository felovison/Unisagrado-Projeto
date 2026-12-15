# Produto e regras

## O que é o portal

A SECOD é uma plataforma para os **docentes** da instituição participarem do evento: postar fotos no mural, curtir fotos dos colegas, responder perguntas dos workshops e acompanhar o ranking. O esboço visual está no Figma (14 slides): telas de Início/mural, filtros, nova publicação, quiz, ranking e perfil.

Telas do portal:

| Tela | O que tem |
| --- | --- |
| Login | Entrar com o e-mail da planilha de headcount, por código enviado ao e-mail |
| Início | Cronograma do evento, dia a dia |
| Mural | 6 abas (20 a 25/01), uma por dia; fotos, curtidas, nova publicação |
| Quiz | 4 workshops, 2 perguntas cada |
| Ranking | Ranking geral com nome, pontos e posição |
| Perfil | Pontos, posição, histórico e gráfico de pontos por etapa |
| Regras | Explica a pontuação (deixa claro: 1 foto por dia) |
| Créditos | Nomes da equipe |
| Admin | Campo para acrescentar um e-mail à lista de autorizados (exceção) |

## Decisões do professor

| Tema | Decisão |
| --- | --- |
| Quem entra | E-mails da planilha de headcount (nome, e-mail, curso); o admin adiciona exceções |
| Tela de créditos | Obrigatória |
| Ranking | Ranking geral, com o nome que vem da planilha |
| Login diário | 20 a 25/01, 6 dias corridos (pode mudar) |
| Janela do quiz | Abre quando a SECOD começa (20/01) e fecha no último dia; pode responder antes de assistir ao workshop |
| Publicação | 1 foto por dia, nos 6 dias, 16 pontos cada; pode postar na aba de um dia que já passou; pode editar e apagar |
| Curtidas | Pode curtir quantas quiser; só 3 valem pontos |
| Apagar e desfazer | Apagar a foto tira os 16 pontos só de quem postou; as curtidas nela continuam valendo. Desfazer uma curtida tira os pontos dela |
| Desempate | Mais pontos no quiz → mais pontos de login → mais pontos do mural → quem chegou primeiro àquela pontuação |
| Mural | 6 abas, uma por dia |
| Cronograma | Aparece na tela Início; a organização envia em janeiro |
| Perfil e gráfico | Obrigatórios |
| Avisos | Não terá |
| Comentários | Não terá (o regulamento não permite) |

## Regras de pontuação

> **Atenção:** o regulamento escrito diz 100 pontos no máximo. Com a decisão de 1 foto por dia, o mural vai até 102 pontos e o total até 180. A pontuação do mural está **em discussão** com o professor — por isso os valores ficam numa tabela de configuração no banco, nunca escritos no código.

| Etapa | Quando | Atividade | Pontos | Limite |
| --- | --- | --- | --- | --- |
| Login diário | 20 a 25/01 | Entrar no portal | 1 por dia | 1 por dia, 6 no total |
| Mural | 20 a 25/01 | Publicar uma foto | 16 por dia | 1 foto por dia, até 6 |
| Mural | 20 a 25/01 | Curtir foto de outra pessoa | 2 por curtida | Até 3 curtidas pontuadas |
| Workshops | 25 e 26/01 | Responder uma pergunta | 2 | 2 perguntas por workshop, 1 resposta cada |
| Workshops | 25 e 26/01 | Acertar uma pergunta | +7 | 4 workshops = 8 perguntas, 72 pontos |

Não há ponto por comentário, presença ou check-in.

### O que isso muda no sistema

- **Os pontos são calculados pelo banco**, a partir dos fatos: logins, fotos, curtidas, respostas. O navegador nunca envia "quantos pontos eu tenho" — qualquer número que o navegador manda pode ser alterado pelo F12.
- **Os limites são regras no banco**, não só na tela: 1 login por dia, 1 foto por dia, 1 resposta por pergunta, não curtir a própria foto, não curtir 2 vezes.
- **Foto apagada não some do banco**: ela é marcada como apagada (soft delete), porque as curtidas que recebeu continuam valendo.

## Perguntas ainda em aberto

- [ ] **Pontuação do mural:** 100 ou 180 no total? O limite de 3 curtidas é no evento todo ou por dia?
- [ ] **Qual é o último dia?** O login vai de 20 a 25/01, mas o regulamento põe workshops em 25 e 26/01. O quiz fecha em 25 ou 26/01?
- [ ] **Apagou e postou de novo:** se o docente apaga a foto do dia, pode postar outra no mesmo dia (e ganhar os 16 pontos de novo)?
- [ ] **Curtida desfeita:** se o docente desfaz uma das 3 curtidas pontuadas, a 4ª curtida passa a valer pontos?
- [ ] **Editar publicação:** o docente edita só a legenda, ou pode trocar a foto também?
- [ ] **Foto imprópria:** se alguém postar algo inadequado, quem apaga e como?
- [ ] **Abas futuras:** dá para postar hoje na aba de amanhã? Proposta: não, a aba abre no dia dela.
- [ ] **Cronograma do evento:** a organização envia em janeiro. Pedir até 08/01, antes da entrega.
- [ ] **E-mail de login:** precisamos de um domínio ou do servidor de e-mail da instituição para enviar centenas de códigos no dia 20/01. Pedir ao professor/TI até 05/01.
- [ ] **Uso de IA:** o professor permite? Em que medida?
