import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ADS } from '../config/ads';
import { cores } from '../utils/theme';

// Banner do AdMob, fixo no rodapé da tela. A biblioteca nativa só existe
// em development build (não roda no Expo Go), por isso o require é
// protegido: se o módulo nativo não estiver presente, o banner
// simplesmente não aparece e o resto do app funciona normalmente.
let BannerAd = null;
let BannerAdSize = null;
let TestIds = null;
let mobileAds = null;
try {
  // eslint-disable-next-line global-require
  const ads = require('react-native-google-mobile-ads');
  BannerAd = ads.BannerAd;
  BannerAdSize = ads.BannerAdSize;
  TestIds = ads.TestIds;
  mobileAds = ads.default;
} catch {
  BannerAd = null;
}

let sdkInicializado = false;

export default function AdBanner() {
  const insets = useSafeAreaInsets();
  const [tentativa, setTentativa] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (!ADS.ativo || !mobileAds || sdkInicializado) return;
    sdkInicializado = true;
    // Inicializa o SDK uma única vez; falha aqui não pode quebrar o app.
    mobileAds()
      .initialize()
      .catch(() => {});
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  if (!ADS.ativo || !BannerAd) return null;

  // Em desenvolvimento usa sempre os TestIds oficiais. Na build de teste
  // (release), os IDs de src/config/ads.js ainda são os de teste do
  // Google, então o banner de teste aparece do mesmo jeito.
  const unitId = __DEV__
    ? TestIds.BANNER
    : Platform.OS === 'ios'
      ? ADS.bannerIos
      : ADS.bannerAndroid;

  // Banner clássico 320x50, pequeno e previsível. Nada de formato
  // adaptativo: na v2 ele expandiu e tomou quase a tela inteira.
  // O contêiner tem altura travada em 50dp + safe area inferior.
  return (
    <View
      style={[
        styles.container,
        {
          height: 50 + insets.bottom,
          maxHeight: 50 + insets.bottom,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <View style={styles.banner}>
        <BannerAd
          key={tentativa}
          unitId={unitId}
          size={BannerAdSize.BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdFailedToLoad={() => {
            // Sem internet ou sem anúncio: tenta de novo algumas vezes,
            // sem travar nem derrubar o app.
            if (tentativa < 3) {
              timer.current = setTimeout(
                () => setTentativa((t) => t + 1),
                5000,
              );
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.fundoHeader,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    overflow: 'hidden',
  },
  banner: {
    width: 320,
    height: 50,
    maxHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
