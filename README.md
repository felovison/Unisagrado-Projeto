# Portal SECOD 2027

Portal da 54ª Semana de Estudos do Corpo Docente (SECOD) do UNISAGRADO:
mural de fotos por dia, quiz das atividades e ranking de pontuação.

**Site no ar:** https://felovison.github.io/Unisagrado-Projeto/inicio.html

## Equipe

Desenvolvido por alunos de Ciência da Computação do UNISAGRADO,
com orientação do Prof. Dr. Elio Gilberto da Silva.

| Frente | Responsável |
| --- | --- |
| Fundação (estrutura, visual, menu) | Felipe Lovison |
| Acesso (login) | Diogo Tesser |
| Mural | Lucas Augusto |
| Quiz | João Pedro Bertelli |
| Ranking | Matheus Negrão |
| Admin | A definir |

## Como rodar no seu computador

1. Clone o repositório no VS Code (**Clone Git Repository**).
2. Instale a extensão **Live Server**.
3. Botão direito no `inicio.html` → **Open with Live Server**.

Não abra os arquivos com dois cliques: o JavaScript usa módulos,
que só funcionam por um servidor.

## Como montar a sua tela

No `js/telas/SUA-TELA.js`:

    import { montarLayout } from '../layout.js';
    montarLayout('sua-tela');

As peças prontas (botão, cartão, abas, selo, campo, avisos) estão em
[componentes.html](componentes.html), com o código para copiar.

## Regras da equipe

- Nunca trabalhe direto no `main`: crie um ramo, faça PR e junte.
- Nome de arquivo: minúsculas, com hífen, sem acento e sem espaço.
- Cor e tamanho sempre pelas variáveis do `css/tokens.css`.
- Classes da sua tela começam com o nome dela (`mural-`, `quiz-`...).
- **Nunca** coloque a planilha dos docentes, e-mails reais ou senhas aqui:
  o repositório é público.

A documentação completa está na pasta [docs/](docs/).