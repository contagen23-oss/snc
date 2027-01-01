import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  formatarData,
  formatarEntrada,
  formatarHora,
  linkMaps,
  linkUber,
} from '../utils/format';
import { cores, degradeLocal, raioCard, raioPilula } from '../utils/theme';

function abrir(url) {
  if (url) Linking.openURL(url).catch(() => {});
}

export default function EventCard({ evento }) {
  const hora = formatarHora(evento.hora);
  const entrada = formatarEntrada(evento.entrada);

  return (
    <View style={styles.card}>
      <View style={styles.topo}>
        <Text style={styles.data}>📅 {formatarData(evento.dia)}</Text>
        {hora ? <Text style={styles.hora}>🕐 {hora}</Text> : null}
      </View>

      <Text style={styles.artista}>{String(evento.artista || '').toUpperCase()}</Text>

      {evento.detalhes ? (
        <Text style={styles.detalhes}>{evento.detalhes}</Text>
      ) : null}

      {evento.genero ? (
        <View style={styles.faixaGenero}>
          <Text style={styles.genero}>{evento.genero}</Text>
        </View>
      ) : null}

      {entrada ? <Text style={styles.entrada}>{entrada}</Text> : null}

      <Pressable
        onPress={() => abrir(evento.link)}
        disabled={!evento.link}
        accessibilityRole={evento.link ? 'link' : undefined}
      >
        <LinearGradient
          colors={degradeLocal}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.botaoLocal}
        >
          <Text style={styles.botaoLocalTexto}>📍 {evento.local}</Text>
        </LinearGradient>
      </Pressable>

      <Text style={styles.localizacaoTitulo}>📍 LOCALIZAÇÃO</Text>
      <View style={styles.acoes}>
        <Pressable
          style={[styles.pilulaEndereco, styles.acaoEndereco]}
          onPress={() => abrir(linkMaps(evento))}
          accessibilityRole="link"
        >
          <Text style={styles.pilulaEnderecoTexto} numberOfLines={2}>
            {evento.endereco}
            {evento.bairro ? ` · ${evento.bairro}` : ''}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.pilulaUber, styles.acaoUber]}
          onPress={() => abrir(linkUber(evento))}
          accessibilityRole="link"
        >
          <Text style={styles.pilulaUberTexto}>Uber</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raioCard,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 16,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  data: {
    color: cores.azul,
    fontWeight: '800',
    fontSize: 14,
  },
  hora: {
    color: cores.laranja,
    fontWeight: '800',
    fontSize: 14,
  },
  artista: {
    color: cores.laranja,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 10,
  },
  detalhes: {
    color: cores.textoSecundario,
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  faixaGenero: {
    backgroundColor: cores.verde,
    borderRadius: 8,
    paddingVertical: 8,
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginTop: 12,
    alignSelf: 'stretch',
  },
  genero: {
    color: '#06281a',
    fontWeight: '800',
    fontSize: 13,
    lineHeight: 17,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  entrada: {
    color: cores.verde,
    fontWeight: '800',
    fontSize: 15,
    marginTop: 10,
  },
  botaoLocal: {
    borderRadius: raioPilula,
    paddingVertical: 13,
    minHeight: 50,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 14,
    alignItems: 'center',
  },
  botaoLocalTexto: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  localizacaoTitulo: {
    color: cores.textoSecundario,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 16,
    marginBottom: 8,
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
  },
  acaoEndereco: {
    flex: 1,
  },
  acaoUber: {
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  pilulaEndereco: {
    backgroundColor: cores.cardInterno,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raioPilula,
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  pilulaEnderecoTexto: {
    color: cores.texto,
    fontSize: 13,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  pilulaUber: {
    backgroundColor: '#000000',
    borderRadius: raioPilula,
    paddingHorizontal: 22,
    paddingVertical: 12,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pilulaUberTexto: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
