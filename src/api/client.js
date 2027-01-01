// Camada de dados do Somnacity — único ponto de contato com a API.
//
// Configuração por variáveis de ambiente (ver .env.example):
//   VITE_API_BASE_URL  base da API (padrão: https://somnacity.com.br/api)
//   VITE_API_TOKEN     token futuro; vazio enquanto a API for livre
//
// Autenticação futura: quando a API passar a exigir autenticação, basta
// preencher VITE_API_TOKEN (ou trocar getAuthHeaders para buscar o token de
// uma sessão de login). Nenhuma tela precisa mudar, porque todas passam por
// apiGet(). Atenção: hoje a API só libera CORS para GET simples
// (Access-Control-Allow-Headers: Content-Type); enviar Authorization dispara
// preflight, então a API precisará liberar esse header e responder OPTIONS,
// ou a produção precisará de um proxy. Ver README.

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://somnacity.com.br/api'
).replace(/\/+$/, '');

const API_TOKEN = import.meta.env.VITE_API_TOKEN || '';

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
  const url = new URL(`${API_BASE_URL}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  }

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
