// Dados do evento. Dona: Fundação. Quem usa: inicio.js e mural.js.
// HOJE: lista de teste. DEPOIS: vem da tabela "eventos" do banco.

const diasDeTeste = [
  { id: '2027-01-20', nome: 'Dia 1', data: '20/01' },
  { id: '2027-01-21', nome: 'Dia 2', data: '21/01' },
  { id: '2027-01-22', nome: 'Dia 3', data: '22/01' },
  { id: '2027-01-23', nome: 'Dia 4', data: '23/01' },
  { id: '2027-01-24', nome: 'Dia 5', data: '24/01' },
  { id: '2027-01-25', nome: 'Dia 6', data: '25/01' },
];

// Devolve os dias do evento.
// É "async" de propósito: quando vier do banco, vai ser preciso esperar a resposta.
// Quem usa já escreve "await" desde hoje, e ninguém precisa mudar nada depois.
export async function buscarDias() {
  return diasDeTeste;
}

// Devolve a data de hoje em Brasília, no formato 'AAAA-MM-DD' (o mesmo do id dos dias).
export function hojeEmBrasilia() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
}

// O dia já chegou (é hoje ou já passou)?
// Serve para a TELA mostrar a aba bloqueada. A regra de verdade fica no banco.
export function diaJaChegou(dia) {
  return dia.id <= hojeEmBrasilia();    
}