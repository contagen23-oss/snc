# Somnacity — aplicativo Android (React Native + Expo)

Aplicativo da agenda de música ao vivo de Fortaleza. O site continua na
Hostinger (com AdSense); este app lê a **mesma API pública** e monetiza com
**AdMob** (anúncio em aplicativo é AdMob, não AdSense).

## O que já funciona

- Agenda completa da API (busca todos os eventos paginando; nunca mostra
  agenda parcial silenciosa).
- Cache local da última agenda: abre rápido e funciona offline,
  atualizando em segundo plano. Puxar para baixo atualiza (pull-to-refresh).
- Filtros por dia da semana e em cascata (gênero, bairro, local, artista),
  combináveis, com contagem e limpar filtros — igual ao site.
- Cards com a identidade do site; botão do local abre o Instagram da casa,
  pílula de endereço abre o Maps na ficha do lugar e botão Uber abre com a
  rota montada (mesma construção de link do site oficial).
- Banner do AdMob no rodapé da lista, com IDs de **teste** do Google.

## Como rodar

```bash
npm install
npx expo start
```

Isso abre o app no **Expo Go** para testar agenda, filtros e links.
Atenção: o AdMob usa código nativo e **não roda no Expo Go** — lá o banner
simplesmente não aparece e o resto funciona. Para ver o banner (de teste)
é preciso um **development build**:

```bash
npm install -g eas-cli
eas login
eas build --profile development --platform android
```

Instale o APK gerado no celular e rode `npx expo start --dev-client`.

## Configuração

- **URL da API**: variável `EXPO_PUBLIC_API_BASE_URL` (padrão
  `https://somnacity.com.br/api`). Ver `.env.example`. A autenticação
  futura tem ponto único em `src/api/client.js` (`getAuthHeaders`).
- **AdMob**: arquivo único `src/config/ads.js`. Hoje estão os IDs de teste
  oficiais do Google. Para publicar, troque pelos IDs reais da conta AdMob
  **e** os `androidAppId`/`iosAppId` do plugin em `app.json`.
- **Package Android**: `br.com.somnacity.app` (provisório). Pode mudar
  antes da primeira publicação na Play Store; depois de publicado, não
  muda mais.

## Estrutura

```
App.js                  tela da agenda (estado, filtros, lista)
src/api/client.js       API + paginação + cache local
src/components/         Header, DayFilter, FilterPanel, EventCard, AdBanner
src/utils/format.js     formatação, filtros e links Maps/Uber (igual ao web)
src/utils/theme.js      cores e degradês da identidade
src/config/ads.js       IDs do AdMob (teste hoje)
scripts/                gerar-icones.js, verificar.mjs
assets/                 ícone, ícone adaptativo, splash, favicon
```

## Verificação sem aparelho

```bash
node scripts/verificar.mjs   # links Maps/Uber vs. oficial + API real paginada
npx expo export --platform android   # bundle Metro
```

## Próximos passos para a Play Store

1. Conta de desenvolvedor Google Play (US$ 25, uma vez) e conta AdMob.
2. Trocar os IDs de teste do AdMob pelos reais (`src/config/ads.js` e
   `app.json`) e publicar o `app-ads.txt` no domínio do site.
3. Política de privacidade no site e declarações no Play Console
   (contém anúncios, segurança de dados).
4. Build de produção: `eas build --profile production --platform android`
   gera o AAB para enviar à loja.
5. Conta pessoal nova passa por teste fechado com testadores antes de
   liberar para o público.

## Ao clonar esta branch

Os arquivos binários (ícones/splash em PNG e a pasta `android/` gerada)
não foram incluídos neste envio. Para preparar o projeto clonado:

```bash
cd app
npm install
node scripts/gerar-icones.js   # recria assets/ (ícone, adaptativo, splash, favicon)
npx expo prebuild --platform android   # recria a pasta android/
npx expo start
```
