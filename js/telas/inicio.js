import { montarLayout } from '../layout.js';

montarLayout('inicio');

// Os 6 dias do evento
const dias = [
  { id: '2027-01-20', nome: 'Dia 1', data: '20/01' },
  { id: '2027-01-21', nome: 'Dia 2', data: '21/01' },
  { id: '2027-01-22', nome: 'Dia 3', data: '22/01' },
  { id: '2027-01-23', nome: 'Dia 4', data: '23/01' },
  { id: '2027-01-24', nome: 'Dia 5', data: '24/01' },
  { id: '2027-01-25', nome: 'Dia 6', data: '25/01' },
];

// Programação DE TESTE. Na Sprint 2, estes itens vêm da tabela "cronograma" do banco.
const programacao = [
  { dia: '2027-01-20', hora: '08:00', titulo: 'Abertura (exemplo)', local: 'Auditório' },
  { dia: '2027-01-20', hora: '10:00', titulo: 'Palestra (exemplo)', local: 'Auditório' },
  { dia: '2027-01-21', hora: '09:00', titulo: 'Oficina (exemplo)', local: 'Laboratório 3' },
];

const areaAbas = document.querySelector('#inicio-abas');
const areaLista = document.querySelector('#inicio-lista');

// Mostra a programação de UM dia
function mostrarDia(diaEscolhido) {
  // 1. Destaca a aba certa e tira o destaque das outras
  areaAbas.querySelectorAll('.aba').forEach(function (aba) {
    aba.classList.toggle('aba-ativa', aba.dataset.dia === diaEscolhido);
  });

  // 2. Separa só os itens do dia escolhido
  const itens = programacao.filter(function (item) {
    return item.dia === diaEscolhido;      
  });

  // 3. Apaga a lista antiga
  areaLista.replaceChildren();

  // 4. Dia sem nada: mostra um aviso
  if (itens.length === 0) {
    const aviso = document.createElement('li');
    aviso.className = 'inicio-vazio';
    aviso.textContent = 'Programação em breve.';
    areaLista.appendChild(aviso);
    return;
  }

  // 5. Desenha uma linha para cada item
  itens.forEach(function (item) {
    const linha = document.createElement('li');
    linha.className = 'inicio-item';

    const hora = document.createElement('strong');
    hora.textContent = item.hora;     

    const titulo = document.createElement('span');
    titulo.textContent = item.titulo;

    const local = document.createElement('small');
    local.textContent = item.local;    

    linha.append(hora, titulo, local);
    areaLista.appendChild(linha);
  });
}

// Cria uma aba para cada dia
dias.forEach(function (dia) {
  const aba = document.createElement('button');
  aba.className = 'aba';
  aba.textContent = dia.nome + ' · ' + dia.data;
  aba.dataset.dia = dia.id;
  aba.addEventListener('click', function () {
    mostrarDia(dia.id);            
  });
  areaAbas.appendChild(aba);
});

// Ao abrir a página, mostra o primeiro dia
mostrarDia(dias[0].id);