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

  // Cabeçalho
  const cabecalho = document.createElement('header');
  cabecalho.textContent = 'SECOD 2027';
  areaLayout.appendChild(cabecalho);

  // Menu: um link para cada página da lista
  const menu = document.createElement('nav');

  paginas.forEach(function (pagina) {
    const link = document.createElement('a');
    link.href = pagina.arquivo;          
    link.textContent = pagina.nome;   

    if (pagina.id === paginaAtual) {
      link.setAttribute('aria-current', 'page');
    }

    menu.appendChild(link);
  });

  areaLayout.appendChild(menu);
}