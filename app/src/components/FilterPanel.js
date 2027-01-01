import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { cores, raioCard, raioPilula } from '../utils/theme';

const CAMPOS = [
  { chave: 'genero', rotulo: 'GÊNERO MUSICAL' },
  { chave: 'bairro', rotulo: 'BAIRRO' },
  { chave: 'local', rotulo: 'LOCAL' },
  { chave: 'artista', rotulo: 'ARTISTA' },
];

export default function FilterPanel({ total, filtros, opcoes, aoMudar, aoLimpar }) {
  const [campoAberto, setCampoAberto] = useState(null);
  const campo = CAMPOS.find((c) => c.chave === campoAberto);

  return (
    <View style={styles.painel}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          Filtros{' '}
          <Text style={styles.selo}>
            {total} {total === 1 ? 'evento' : 'eventos'}
          </Text>
        </Text>
        <Pressable onPress={aoLimpar} accessibilityRole="button">
          <Text style={styles.limpar}>Limpar Filtros</Text>
        </Pressable>
      </View>

      <View style={styles.grade}>
        {CAMPOS.map(({ chave, rotulo }) => (
          <View key={chave} style={styles.filtro}>
            <Text style={styles.rotulo}>{rotulo}</Text>
            <Pressable
              style={styles.seletor}
              onPress={() => setCampoAberto(chave)}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.seletorTexto,
                  !filtros[chave] && styles.seletorVazio,
                ]}
                numberOfLines={1}
              >
                {filtros[chave] || 'Todos'}
              </Text>
              <Text style={styles.seta}>▾</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Modal
        visible={campoAberto !== null}
        animationType="slide"
        onRequestClose={() => setCampoAberto(null)}
      >
        <View style={styles.modal}>
          <View style={styles.modalCabecalho}>
            <Text style={styles.modalTitulo}>{campo?.rotulo}</Text>
            <Pressable
              onPress={() => setCampoAberto(null)}
              accessibilityRole="button"
            >
              <Text style={styles.fechar}>Fechar</Text>
            </Pressable>
          </View>
          <FlatList
            data={['', ...(campo ? opcoes[campo.chave] : [])]}
            keyExtractor={(item) => item || '__todos__'}
            renderItem={({ item }) => {
              const selecionado = campo && filtros[campo.chave] === item;
              return (
                <Pressable
                  style={[styles.opcao, selecionado && styles.opcaoAtiva]}
                  onPress={() => {
                    aoMudar(campo.chave, item);
                    setCampoAberto(null);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: !!selecionado }}
                >
                  <Text
                    style={[
                      styles.opcaoTexto,
                      selecionado && styles.opcaoTextoAtivo,
                    ]}
                  >
                    {item || 'Todos'}
                  </Text>
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  painel: {
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raioCard,
    marginHorizontal: 16,
    padding: 16,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titulo: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: '800',
  },
  selo: {
    color: cores.verde,
    fontSize: 13,
    fontWeight: '700',
  },
  limpar: {
    color: cores.azulClaro,
    fontWeight: '700',
    fontSize: 13,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  filtro: {
    flexBasis: '47%',
    flexGrow: 1,
  },
  rotulo: {
    color: cores.azul,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  seletor: {
    backgroundColor: cores.cardInterno,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raioPilula,
    paddingHorizontal: 14,
    paddingVertical: 11,
    minHeight: 46,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seletorTexto: {
    color: cores.texto,
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
    flexShrink: 1,
  },
  seletorVazio: {
    color: cores.textoSecundario,
  },
  seta: {
    color: cores.textoSecundario,
    marginLeft: 6,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  modal: {
    flex: 1,
    backgroundColor: cores.fundo,
    paddingTop: 48,
  },
  modalCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  modalTitulo: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 1,
  },
  fechar: {
    color: cores.azulClaro,
    fontWeight: '700',
  },
  opcao: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: cores.borda,
  },
  opcaoAtiva: {
    backgroundColor: cores.cardInterno,
  },
  opcaoTexto: {
    color: cores.texto,
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  opcaoTextoAtivo: {
    color: cores.verde,
    fontWeight: '700',
  },
});
