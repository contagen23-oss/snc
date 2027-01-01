import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { cores, degradeMarca } from '../utils/theme';

export default function Header() {
  return (
    <View style={styles.header}>
      <MaskedView
        maskElement={<Text style={styles.nome}>Somnacity</Text>}
      >
        <LinearGradient
          colors={degradeMarca}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={[styles.nome, styles.nomeTransparente]}>Somnacity</Text>
        </LinearGradient>
      </MaskedView>
      <Text style={styles.subtitulo}>RADAR DA MÚSICA</Text>
      <LinearGradient
        colors={['#e53935', '#ff8f1f', '#00c853', '#2196f3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.faixa}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: cores.fundoHeader,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  nome: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  nomeTransparente: {
    opacity: 0,
  },
  subtitulo: {
    color: cores.textoSecundario,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: 2,
  },
  faixa: {
    height: 3,
    borderRadius: 2,
    marginTop: 12,
  },
});
