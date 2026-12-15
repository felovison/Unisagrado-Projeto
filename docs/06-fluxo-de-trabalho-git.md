# Fluxo de trabalho no Git

Usamos o **GitHub Flow** pelo VS Code: o `main` sempre funciona; cada tarefa ganha um ramo; tudo entra por Pull Request com 1 revisão.

## Preparar o computador (uma vez só)

1. Instalar o **Git** (git-scm.com), o **VS Code** e a extensão **Live Server**.
2. Criar conta no **GitHub** (vale pedir o GitHub Student Developer Pack com o e-mail da faculdade).
3. No terminal do VS Code (Ctrl + '), cada um com o seu nome e e-mail:
   ```
   git config --global user.name "Seu Nome"
   git config --global user.email "seu-email@exemplo.com"
   ```
4. No VS Code: ícone de conta (canto inferior esquerdo) → Entrar com o GitHub.
5. Clonar o repositório: VS Code → **Clone Git Repository** → colar o link → escolher a pasta.

## O ciclo de cada tarefa

| # | O que fazer | Onde clicar |
| --- | --- | --- |
| 1 | Pegar um cartão no quadro, pôr seu nome, mover para Fazendo | GitHub → Projects |
| 2 | Ir para o `main` e atualizar | Nome do ramo na barra azul inferior → `main` → botão Sync |
| 3 | Criar o seu ramo a partir do `main` | Nome do ramo → Create new branch → ex.: `mural-curtidas` |
| 4 | Programar e fazer commits pequenos | Source Control (Ctrl+Shift+G) → + nos arquivos → mensagem → Commit |
| 5 | Enviar o ramo | Publish Branch (depois, só Sync) |
| 6 | Abrir o Pull Request e marcar o revisor | GitHub → Compare & pull request → descrever o que fez e como testar, `Closes #número-do-cartão` |
| 7 | O revisor lê, testa, comenta ou aprova | GitHub → Files changed → Review changes |
| 8 | Juntar e apagar o ramo | Merge pull request → Delete branch |
| 9 | Todos atualizam o `main` antes da próxima tarefa | Volta ao passo 2 |

## Quando der conflito

Conflito é quando duas pessoas mudaram a mesma linha e o Git não sabe qual vale.

1. No seu ramo: menu `…` da aba Source Control → Branch → Merge… → escolher `main`.
2. O VS Code mostra o trecho com Accept Current / Accept Incoming / Accept Both. Escolham juntos, de preferência em chamada.
3. Salvar → Commit → Sync.

## Regras de ouro

1. Nunca programar direto no `main`: olhe a barra azul antes de começar.
2. Sempre atualizar o `main` antes de criar o ramo.
3. Tarefa pequena: se o PR levar mais de 2 ou 3 dias, quebre a tarefa.
4. Mensagem de commit diz o quê: "Adiciona botão de curtir no mural". Nada de "ajustes".
5. Senhas, chaves, planilhas e CSV nunca entram no repositório.
6. Só mexa nos arquivos da sua frente (veja o mapa em `03-equipe-e-frentes.md`).

## Definição de Pronto

Um cartão só vai para Feito quando:

- [ ] Atende aos critérios de aceite do cartão.
- [ ] Funciona no celular (modo celular do navegador, F12).
- [ ] Não há erro vermelho no console do navegador.
- [ ] O PR foi revisado e aprovado por alguém do outro grupo (Grupo I revisa o Grupo II, e vice-versa).
- [ ] Está no `main` e funcionando no site publicado.

## Rituais da semana

| Quando | Ritual | Duração | O que sai dele |
| --- | --- | --- | --- |
| Segunda, noite | Planejamento | 30 min, chamada | Cartões da semana escolhidos, cada um com dono |
| Segunda e quinta | Check-in escrito | 3 linhas no grupo | Fiz / vou fazer / travei em |
| Sexta ou sábado | Demonstração | 20 min, chamada | Cada frente mostra a tela funcionando |
| Logo após | Retrospectiva | 10 min | 1 coisa para manter, 1 para mudar |

Pesquise: "GitHub Flow", "Pull Request", "merge conflict", "Kanban".
