// Formatação e normalização usadas pela agenda.
// Mesma lógica da versão web (somnacity-react/src/utils/format.js).

export const DIAS_SEMANA = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 0, rotulo: 'Dom' },
  { valor: 1, rotulo: 'Seg' },
  { valor: 2, rotulo: 'Ter' },
  { valor: 3, rotulo: 'Qua' },
  { valor: 4, rotulo: 'Qui' },
  { valor: 5, rotulo: 'Sex' },
  { valor: 6, rotulo: 'Sáb' },
];

const ROTULO_DIA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/** "2027-01-01" -> Date local (sem deslocar por fuso). */
export function parseDia(dia) {
  const [ano, mes, diaMes] = String(dia).split('-').map(Number);
  return new Date(ano, (mes || 1) - 1, diaMes || 1);
}

/** Dia da semana (0=domingo) de um evento. */
export function diaSemanaEvento(evento) {
  return parseDia(evento.dia).getDay();
}

/** "2027-01-01" -> "Sex, 01/01" */
export function formatarData(dia) {
  const data = parseDia(dia);
  const dd = String(data.getDate()).padStart(2, '0');
  const mm = String(data.getMonth() + 1).padStart(2, '0');
  return `${ROTULO_DIA[data.getDay()]}, ${dd}/${mm}`;
}

/** "19:30:00" -> "19:30"; null -> null (card não mostra relógio vazio). */
export function formatarHora(hora) {
  if (!hora) return null;
  return String(hora).slice(0, 5);
}

/** Entrada da API: null some, "R$ 0,00" vira "Grátis", resto como veio. */
export function formatarEntrada(entrada) {
  if (entrada === null || entrada === undefined || entrada === '') {
    return null;
  }
  const texto = String(entrada).trim();
  if (/^R\$\s*0[,.]00$/.test(texto)) return 'Grátis';
  return texto;
}

/**
 * Chave de comparação sem caixa nem acento, para deduplicar opções de
 * filtro ("Rock Nacional" e "Rock nacional" viram uma opção só) e para o
 * filtro casar com as variantes que existem nos dados.
 */
export function normalizar(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase();
}

/** Opções únicas (por chave normalizada), ordenadas, de um campo. */
export function opcoesUnicas(eventos, campo) {
  const porChave = new Map();
  for (const evento of eventos) {
    const valor = evento[campo];
    if (valor === null || valor === undefined || valor === '') continue;
    const chave = normalizar(valor);
    if (!porChave.has(chave)) porChave.set(chave, String(valor).trim());
  }
  return [...porChave.values()].sort((a, b) =>
    a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }),
  );
}

/**
 * Link do Google Maps, igual ao site oficial: busca pelo nome do local +
 * bairro (sem endereço), para abrir direto na ficha do lugar. O link_maps
 * da API busca só o endereço e perde essa precisão, por isso não é usado.
 * Não mudar: o usuário confirmou que essa construção abre o local exato.
 */
export function linkMaps(evento) {
  const busca = evento.bairro
    ? `${evento.local}, ${evento.bairro}`
    : `${evento.local}, Fortaleza`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`;
}

/**
 * Deep link do Uber, igual ao site oficial: partida na localização atual
 * (pickup=my_location), destino como "{local} - {endereco}, {bairro},
 * Fortaleza, CE" e nickname com o nome do local, para abrir já com a
 * rota montada. Colchetes literais nos parâmetros, como no oficial.
 * Não mudar: o usuário confirmou que essa construção abre a rota pronta.
 */
export function linkUber(evento) {
  const destino = evento.endereco
    ? `${evento.local} - ${evento.endereco}, ${evento.bairro ? `${evento.bairro}, ` : ''}Fortaleza, CE`
    : `${evento.local}, ${evento.bairro ? `${evento.bairro}, ` : ''}Fortaleza, CE`;
  return (
    'https://m.uber.com/ul/?action=setPickup&pickup=my_location' +
    `&dropoff[formatted_address]=${encodeURIComponent(destino)}` +
    `&dropoff[nickname]=${encodeURIComponent(evento.local)}`
  );
}
