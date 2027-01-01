# Somnacity — versão React

Refatoração em React do [Somnacity](https://somnacity.com.br), o radar da
música ao vivo de Fortaleza. Mesma estrutura e identidade visual do site
atual (tema escuro azul-marinho, degradê azul→verde, faixa arco-íris,
filtros em cascata e cards sem foto), com rotas limpas e os dados vindos da
API pública.

## Stack

- **React 18 + Vite**, em **JavaScript** (sem TypeScript): o projeto é uma
  agenda enxuta de cinco rotas, e JavaScript puro mantém o experimento
  simples de ler e ajustar; os formatos da API estão documentados em JSDoc
  na camada de dados. Se o projeto crescer, migrar para TypeScript depois é
  direto.
- **Roteamento próprio leve** (History API), sem dependência extra:
  `/`, `/sobre`, `/contato`, `/privacidade`, `/termos`. URLs antigas em
  `.php` redirecionam para as rotas novas.
- Sem biblioteca de CSS: tokens visuais centralizados em `src/styles.css`.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento, com recarregamento automático
npm run build    # build de produção em dist/
npm run preview  # serve o build para conferir
```

## Dados e API

Os eventos vêm da API pública atual, **sem autenticação por enquanto**:

- Base padrão: `https://somnacity.com.br/api` (configurável, ver abaixo).
- Endpoint usado: `GET /eventos/` (com barra no final; sem ela o servidor
  responde 301).
- **Paginação:** sem parâmetros a API devolve só 20 eventos, com um bloco
  `pagination` (`total`, `total_pages` etc.). A camada de dados
  (`src/api/client.js`) busca todas as páginas com `limit` + `page` até
  coletar o `total` anunciado; se algo falhar ou a conta não fechar, a
  interface mostra estado de erro com botão de tentar de novo, em vez de
  exibir agenda parcial.
- Campos usados: `id`, `artista`, `genero`, `dia`, `hora` (pode ser
  `null`), `local`, `bairro`, `endereco`, `detalhes`, `entrada` (pode ser
  `null`; `R$ 0,00` é exibido como “Grátis”), `link` (Instagram da casa) e
  `link_maps`.

### Configuração (`.env`)

Copie `.env.example` para `.env` se quiser mudar algo:

| Variável            | Padrão                          | Para quê                          |
| ------------------- | ------------------------------- | --------------------------------- |
| `VITE_API_BASE_URL` | `https://somnacity.com.br/api`  | Base da API                       |
| `VITE_API_TOKEN`    | vazio                           | Token de autenticação (futuro)    |

### Autenticação (depois)

Hoje a API é livre. Quando ela passar a exigir autenticação, **nenhuma tela
precisa mudar**: toda requisição passa por `apiGet()` em
`src/api/client.js`, e os headers de autenticação saem de um único ponto,
`getAuthHeaders()`.

1. Se for um token fixo: preencher `VITE_API_TOKEN` no `.env` — o cliente
   passa a enviar `Authorization: Bearer <token>` em tudo.
2. Se for login de usuário: trocar o corpo de `getAuthHeaders()` para ler
   o token da sessão. Respostas 401/403 já viram mensagem clara na tela.

⚠️ **CORS:** hoje a API responde `Access-Control-Allow-Origin: *` para GET
simples, então o navegador busca os dados direto, sem proxy. Mas ela só
libera `Access-Control-Allow-Headers: Content-Type` e não responde ao
preflight (`OPTIONS` retorna 405). Enviar `Authorization` dispara
preflight, então, ao ativar a autenticação, a API precisará liberar esse
header e responder `OPTIONS` — ou a produção precisará de um proxy na
frente da API. Se um dia o CORS fechar de vez, há um proxy de
desenvolvimento pronto (comentado) em `vite.config.js`; em produção seria
preciso o equivalente no servidor que hospeda o site.

## Estrutura

```
src/
  api/client.js        camada de dados: base, auth, paginação completa
  components/          Header, Footer, Logo, DayFilter, FilterPanel,
                       EventCard, EmptyState, BackToTop
  pages/               Agenda, Sobre, Contato, Privacidade, Termos
  utils/format.js      datas, entrada, normalização, links Maps/Uber
  App.jsx              roteamento leve + redirect das URLs .php antigas
  styles.css           tokens visuais e layout (mobile primeiro)
```

Detalhes de comportamento:

- Filtros por dia (pílulas) + gênero, bairro, local e artista (selects)
  combináveis e **em cascata**: as opções de cada select refletem o
  restante da seleção, e o selo mostra a contagem filtrada. Opções
  duplicadas só por caixa/acento (“Rock Nacional” × “Rock nacional”) são
  deduplicadas.
- O estado dos filtros vai para a URL (`/?dia=6&genero=Samba`), então dá
  para compartilhar a agenda filtrada.
- Card: data azul, horário laranja (sem horário, sem relógio vazio),
  artista em caixa-alta, faixa verde de gênero, botão degradê do local
  para o Instagram da casa, endereço para o Google Maps e botão do Uber
  com destino preenchido.
- Contato é formulário visual que monta um `mailto:` para
  adm@somnacity.com.br (sem backend nesta versão).
- Estados de carregando, erro (com tentar de novo) e vazio institucional,
  como no site atual.

## Publicação (quando for a hora)

`npm run build` gera `dist/` estático. Como as rotas são limpas
(`/sobre`, `/contato`…), o servidor precisa devolver `index.html` para
caminhos desconhecidos (fallback de SPA); sem isso, abrir `/sobre` direto
dá 404. Nenhum deploy está configurado neste repositório ainda.
