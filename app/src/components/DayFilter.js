import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DIAS_SEMANA } from '../utils/format';
import { cores, degradeMarca, raioPilula } from '../utils/theme';

export default function DayFilter({ diaSelecionado, aoSelecionar }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.linha}
    >
      {DIAS_SEMANA.map(({ valor, rotulo }) => {
        const ativo = diaSelecionado === valor;
        const conteudo = (
          <Text style={[styles.rotulo, ativo && styles.rotuloAtivo]}>
            {rotulo}
          </Text>
        );
        return (
          <Pressable
            key={String(valor)}
            onPress={() => aoSelecionar(valor)}
            accessibilityRole="button"
            accessibilityState={{ selected: ativo }}
          >
            {ativo ? (
              <LinearGradient
                colors={degradeMarca}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.pilula}
              >
                {conteudo}
              </LinearGradient>
            ) : (
              <View style={[styles.pilula, styles.pilulaInativa]}>{conteudo}</View>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  linha: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    alignItems: 'center',
  },
  pilula: {
    borderRadius: raioPilula,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 42,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  pilulaInativa: {
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  rotulo: {
    color: cores.textoSecundario,
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  rotuloAtivo: {
    color: '#ffffff',
  },
});
