// Configuração única do AdMob (anúncios no app = AdMob, não AdSense).
//
// Os IDs abaixo são os IDs de TESTE oficiais do Google. Para publicar,
// troque pelos IDs reais da sua conta AdMob:
//   1. androidAppId / iosAppId aqui E no plugin em app.json
//      (react-native-google-mobile-ads);
//   2. bannerAndroid / bannerIos pelos IDs das unidades de anúncio.
//
// AdMob exige development build (EAS Build): não roda no Expo Go.
// Em desenvolvimento o banner usa TestIds automaticamente.
export const ADS = {
  // Liga/desliga o banner sem mexer nos componentes.
  ativo: true,

  // App IDs de teste oficiais do Google.
  androidAppId: 'ca-app-pub-3940256099942544~3347511713',
  iosAppId: 'ca-app-pub-3940256099942544~1458002511',

  // Unidades de banner de teste oficiais do Google.
  bannerAndroid: 'ca-app-pub-3940256099942544/6300978111',
  bannerIos: 'ca-app-pub-3940256099942544/2934735716',
};
