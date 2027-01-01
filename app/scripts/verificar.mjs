// Verificação rápida sem aparelho:
// 1) links Maps/Uber do Boteco Cultural da Angela iguais aos oficiais;
// 2) API real paginando até coletar todos os eventos.
import { linkMaps, linkUber } from '../src/utils/format.js';

const evento = {
  local: 'Boteco Cultural da Angela',
  endereco: 'R. Carlos Gomes, 83 - Fortaleza',
  bairro: 'José Bonifácio',
};

const mapsOficial =
  'https://www.google.com/maps/search/?api=1&query=Boteco%20Cultural%20da%20Angela%2C%20Jos%C3%A9%20Bonif%C3%A1cio';
const uberOficial =
  'https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Boteco%20Cultural%20da%20Angela%20-%20R.%20Carlos%20Gomes%2C%2083%20-%20Fortaleza%2C%20Jos%C3%A9%20Bonif%C3%A1cio%2C%20Fortaleza%2C%20CE&dropoff[nickname]=Boteco%20Cultural%20da%20Angela';

console.log('Maps igual ao oficial:', linkMaps(evento) === mapsOficial);
console.log('Uber igual ao oficial:', linkUber(evento) === uberOficial);

const base = process.env.EXPO_PUBLIC_API_BASE_URL || 'https://somnacity.com.br/api';
let page = 1;
let total = null;
let totalPages = null;
const eventos = [];
do {
  const res = await fetch(`${base}/eventos/?limit=100&page=${page}`);
  if (!res.ok) throw new Error(`API respondeu ${res.status}`);
  const payload = await res.json();
  if (total === null) {
    total = payload.pagination.total;
    totalPages = payload.pagination.total_pages;
  }
  eventos.push(...payload.data);
  page += 1;
} while (page <= totalPages && eventos.length < total);

const porDia = {};
for (const e of eventos) porDia[e.dia] = (porDia[e.dia] || 0) + 1;
console.log('API total anunciado:', total, '| coletados:', eventos.length, '| páginas:', totalPages);
console.log('Por dia:', porDia);
if (eventos.length !== total) process.exit(1);
