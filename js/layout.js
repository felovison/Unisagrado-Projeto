// Lista das páginas do menu. Cada página é um objeto com 3 informações.
const paginas = [
  { id: 'inicio', nome: 'Início', arquivo: 'inicio.html' },
  { id: 'mural',  nome: 'Mural',  arquivo: 'mural.html' },
  { id: 'quiz',  nome: 'Quiz',  arquivo: 'quiz.html' },
  { id: 'ranking',  nome: 'Ranking',  arquivo: 'ranking.html' },
  { id: 'perfil',  nome: 'Perfil',  arquivo: 'perfil.html' },
  { id: 'creditos',  nome: 'Créditos',  arquivo: 'creditos.html' },
  
];

export function montarLayout(paginaAtual) {
  const areaLayout = document.querySelector('#layout');

  // ---------- Menu lateral, com o logo no topo ----------
  const menu = document.createElement('nav');
  menu.className = 'layout-menu';

  const logo = document.createElement('div');
  logo.className = 'layout-logo';
  logo.textContent = 'SECOD';
  menu.appendChild(logo);

  paginas.forEach(function (pagina) {
    const link = document.createElement('a');
    link.href = pagina.arquivo;
    link.textContent = pagina.nome;

    if (pagina.id === paginaAtual) {
      link.setAttribute('aria-current', 'page');
    }

    menu.appendChild(link);
  });

  // ---------- Barra do topo: nome da tela e espaço dos pontos ----------
  const topo = document.createElement('header');
  topo.className = 'layout-topo';

  // Botão ☰: só aparece no celular (o CSS decide)
  const botaoMenu = document.createElement('button');
  botaoMenu.className = 'layout-botao-menu';
  botaoMenu.textContent = '☰';
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
  botaoMenu.setAttribute('aria-expanded', 'false');

  botaoMenu.addEventListener('click', function () {
    const aberto = document.body.classList.toggle('menu-aberto'); 
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    });
  topo.appendChild(botaoMenu);

  const titulo = document.createElement('span');
  titulo.className = 'layout-titulo';
  const atual = paginas.find(function (pagina) {
    return pagina.id === paginaAtual;
  });
  titulo.textContent = atual ? atual.nome : document.title.split(' |')[0];
  topo.appendChild(titulo);

  const pontos = document.createElement('span');
  pontos.id = 'pontos-topo'; // contrato: a frente Ranking preenche
  topo.appendChild(pontos);

  areaLayout.appendChild(menu);
  areaLayout.appendChild(topo);
  
  // Fecha o menu do celular (usado pelo fundo escuro e pela tecla Esc)
  function fecharMenu() {
    document.body.classList.remove('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }

  // Fundo escuro atrás da gaveta: tocar nele fecha o menu
  const fundo = document.createElement('div');
  fundo.className = 'layout-fundo';
  fundo.addEventListener('click', fecharMenu);
  areaLayout.appendChild(fundo);

  // Tecla Esc também fecha
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {      
      fecharMenu();
    }
  });
}