# Decisões técnicas

Recomendação do tech lead: HTML, CSS e JavaScript puros no navegador, Supabase como banco e login, hospedagem grátis em site estático.

| Decisão | Recomendação | Por quê |
| --- | --- | --- |
| Linguagens | HTML, CSS e JavaScript puros | HTML monta a estrutura da página, CSS cuida da aparência, JavaScript faz a página reagir e conversar com o banco. Sem etapa de compilação: salvou, recarregou, viu. |
| Banco | SQL (Postgres) | Cria as tabelas, as regras de segurança e a consulta de pontos. Roda no banco, não no navegador. |
| TypeScript | Não usar | Exige compilador e configuração; o ganho aparece em projetos maiores. |
| Estilo | CSS puro com variáveis | As cores e fontes do Figma viram variáveis num arquivo só. Tailwind fica para depois, já entendendo o CSS por baixo. |
| Banco e login | Supabase | Banco Postgres, login por código enviado ao e-mail e armazenamento de fotos, no plano grátis. |
| Segurança | Regras no banco (RLS) | Esconder um botão na tela não protege nada; quem decide o que cada um pode ver e gravar é o banco. |
| Hospedagem | GitHub Pages ou Cloudflare Pages | Grátis; o site atualiza sozinho quando o `main` muda. |
| Editor e Git | VS Code + GitHub Flow | Ramo por tarefa, Pull Request, 1 revisão, merge. |

## Framework ou não? (proposta para votação)

**Proposta:** começar sem framework, com as 4 regras de organização abaixo, e fazer um **ponto de checagem em 21/12** (fim da Sprint 1): a equipe olha o código junto. Se estiver organizado, segue; se estiver virando bagunça, troca enquanto ainda é barato.

**Exceção:** se alguém da equipe já domina React ou Vue e topa ensinar, considerar o Vue carregado direto na página (sem compilação), com essa pessoa como referência.

Regras de organização sem framework:

1. **Menu e cabeçalho escritos uma vez só**, em `js/layout.js` (contrato `montarLayout`).
2. **Módulos JavaScript:** um arquivo por assunto, cada um importando o que precisa.
3. **Uma fonte de verdade para os pontos:** `js/pontos.js`, usado por todas as telas que mostram pontos.
4. **A revisão de PR cobra isso:** código copiado de outra tela volta para virar função.

Pesquise: "ES modules", "DRY: don't repeat yourself", "web components".

## Uso de IA (proposta para votação)

Antes, perguntar ao professor se o uso de IA é permitido e em que medida.

1. **Pode usar IA para:** explicar um conceito, explicar um erro, sugerir caminhos, revisar o seu código, gerar dados de teste.
2. **Só entra em PR o código que o autor consegue explicar linha por linha.** O revisor pode perguntar "o que essa linha faz?" — se não souber, o PR volta.
3. **Escreva a primeira versão sozinho, peça ajuda depois:** tenta, trava, pesquisa, aí pergunta.

## Valores em configuração, não no código

Tudo que pode mudar por decisão do professor fica numa tabela `configuracao` no banco, nunca escrito no meio do JavaScript: pontos por foto (16), por curtida (2), limite de curtidas (3), pontos por resposta (2) e por acerto (7), datas do evento, data de fechamento do quiz. Mudar a regra vira trocar um número, sem novo deploy.

O cronograma do evento segue a mesma ideia: uma tabela `cronograma`, preenchida quando a organização enviar.

Pesquise: "hardcode vs configuração".

## Segurança

- A chave `anon` do Supabase pode ficar no código; a chave `service_role` **nunca** entra no repositório.
- O gabarito do quiz não chega ao navegador: a conferência da resposta acontece numa função do banco.
- Os pontos são calculados pelo banco, nunca enviados pelo navegador.
- Todo limite (1 foto por dia, 1 resposta, não curtir 2 vezes) é regra no banco, não só na tela.
- **E-mail de login:** o envio padrão do Supabase manda poucos e-mails por hora. Para o dia 20/01 é obrigatório um SMTP próprio (domínio ou servidor da instituição). Pedir até 05/01.

Pesquise: "Supabase RLS", "Supabase custom SMTP", "SECURITY DEFINER".

## Dados pessoais (LGPD)

A planilha de headcount tem nome e e-mail reais de centenas de docentes, inclusive e-mails pessoais.

- Ela vai direto para o Supabase e **nunca** entra no repositório, que é público — nem um pedaço dela em arquivo de teste.
- Para testar, usem e-mails inventados.
- O `.gitignore` tem `*.xlsx`, `*.csv` e `.env` desde o primeiro commit.
- Antes de importar: tirar a linha vazia do topo, renomear os cabeçalhos para `nome`, `email` e `curso`, passar os e-mails para minúsculas e sem espaços.

Pesquise: "LGPD dados pessoais", ".gitignore", "normalizar e-mail".
