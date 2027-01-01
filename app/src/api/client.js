// Camada de dados do Somnacity — único ponto de contato com a API.
//
// Configuração por variáveis de ambiente (ver .env.example):
//   EXPO_PUBLIC_API_BASE_URL  base da API (padrão: https://somnacity.com.br/api)
//   EXPO_PUBLIC_API_TOKEN     token futuro; vazio enquanto a API for livre
//
// Autenticação futura: quando a API passar a exigir autenticação, basta
// preencher EXPO_PUBLIC_API_TOKEN (ou trocar getAuthHeaders para buscar o
// token de uma sessão de login). Nenhuma tela precisa mudar, porque todas
// passam por apiGet().
//
// Cache: a última agenda completa fica salva no aparelho (AsyncStorage)
// para o app abrir rápido e funcionar offline; a tela atualiza em segundo
// plano e com pull-to-refresh.

import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_BASE_URL || 'https://somnacity.com.br/api'
).replace(/\/+$/, '');

const API_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN || '';

const CACHE_KEY = '@somnacity/agenda-v1';

/**
 * Headers de autenticação de todas as requisições.
 * Hoje retorna {} (API livre). É o único lugar a mudar para autenticar.
 */
export function getAuthHeaders() {
  return API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {};
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * GET JSON na API. `path` começa com "/" (ex.: "/eventos/").
 * Lança ApiError em rede fora do ar, HTTP de erro ou JSON inválido.
 */
export async function apiGet(path, params = {}) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
  const url = `${API_BASE_URL}${path}${query ? `?${query}` : ''}`;

  let response;
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json', ...getAuthHeaders() },
    });
  } catch {
    throw new ApiError('Não foi possível falar com a API do Somnacity.');
  }

  if (response.status === 401 || response.status === 403) {
    throw new ApiError(
      'A API recusou o acesso (autenticação necessária ou token inválido).',
      response.status,
    );
  }
  if (!response.ok) {
    throw new ApiError(
      `A API respondeu com erro ${response.status}.`,
      response.status,
    );
  }

  try {
    return await response.json();
  } catch {
    throw new ApiError('A API respondeu algo que não é JSON válido.');
  }
}

const PAGE_SIZE = 100;

/**
 * Busca TODOS os eventos da agenda, guiado pelo bloco `pagination` da API
 * ({ current_page, per_page, total, total_pages }).
 *
 * Sem parâmetros a API devolve só 20 eventos; aqui paginamos com
 * limit+page até coletar `total`. Se qualquer página falhar ou a conta
 * final não fechar com o total anunciado, lança erro — a interface mostra
 * o estado de erro em vez de uma agenda parcial silenciosa.
 *
 * @returns {Promise<Array>} eventos crus da API:
 *   { id, artista, genero, dia, hora, local, bairro, endereco,
 *     detalhes, entrada, link, link_maps, dia_formatado }
 */
export async function fetchAllEventos() {
  const eventos = [];
  let page = 1;
  let total = null;
  let totalPages = null;

  do {
    const payload = await apiGet('/eventos/', {
      limit: PAGE_SIZE,
      page,
    });

    const data = payload?.data;
    const pagination = payload?.pagination;
    if (!Array.isArray(data) || !pagination) {
      throw new ApiError('Resposta da API em formato inesperado.');
    }

    if (total === null) {
      total = pagination.total;
      totalPages = pagination.total_pages;
    }
    eventos.push(...data);
    page += 1;
  } while (page <= totalPages && eventos.length < total);

  if (eventos.length !== total) {
    throw new ApiError(
      `Agenda incompleta: a API anunciou ${total} eventos, mas vieram ${eventos.length}.`,
    );
  }

  return eventos;
}

/** Última agenda salva no aparelho, ou null se não houver cache válido. */
export async function lerCacheAgenda() {
  try {
    const bruto = await AsyncStorage.getItem(CACHE_KEY);
    if (!bruto) return null;
    const cache = JSON.parse(bruto);
    if (!Array.isArray(cache?.eventos)) return null;
    return cache; // { eventos, atualizadoEm }
  } catch {
    return null;
  }
}

/** Salva a agenda completa no aparelho para abertura rápida/offline. */
export async function salvarCacheAgenda(eventos) {
  try {
    await AsyncStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ eventos, atualizadoEm: new Date().toISOString() }),
    );
  } catch {
    // Cache é otimização: falhar ao salvar não quebra a agenda.
  }
}
