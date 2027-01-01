import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import {
  fetchAllEventos,
  lerCacheAgenda,
  salvarCacheAgenda,
} from './src/api/client';
import AdBanner from './src/components/AdBanner';
import DayFilter from './src/components/DayFilter';
import EventCard from './src/components/EventCard';
import FilterPanel from './src/components/FilterPanel';
import Header from './src/components/Header';
import {
  diaSemanaEvento,
  normalizar,
  opcoesUnicas,
} from './src/utils/format';
import { cores, degradeMarca } from './src/utils/theme';

const FILTROS_VAZIOS = { genero: '', bairro: '', local: '', artista: '' };
const CHAVES_FILTRO = Object.keys(FILTROS_VAZIOS);

function Agenda() {
  const [eventos, setEventos] = useState(null);
  const [erro, setErro] = useState(null);
  const [atualizando, setAtualizando] = useState(false);
  const [dia, setDia] = useState('todos');
  const [filtros, setFiltros] = useState(FILTROS_VAZIOS);

  const carregar = useCallback(async () => {
    try {
      const dados = await fetchAllEventos();
      setEventos(dados);
      setErro(null);
      salvarCacheAgenda(dados);
    } catch (e) {
      // Com cache na tela, uma falha de atualização não apaga a agenda.
      setEventos((atual) => {
        if (!atual) setErro(e.message || 'Erro ao carregar a agenda.');
        return atual;
      });
    }
  }, []);

  useEffect(() => {
    let cancelado = false;
    (async () => {
      const cache = await lerCacheAgenda();
      if (!cancelado && cache?.eventos?.length) {
        setEventos(cache.eventos);
      }
      if (!cancelado) carregar();
    })();
    return () => {
      cancelado = true;
    };
  }, [carregar]);

  const aoAtualizar = useCallback(async () => {
    setAtualizando(true);
    await carregar();
    setAtualizando(false);
  }, [carregar]);

  // Um evento passa se casa com o dia e com todos os filtros ativos,
  // exceto opcionalmente um campo (para calcular as opções em cascata
  // daquele campo a partir do restante da seleção). Igual ao web.
  const passa = useCallback(
    (evento, ignorarCampo = null) => {
      if (dia !== 'todos' && diaSemanaEvento(evento) !== dia) return false;
      for (const chave of CHAVES_FILTRO) {
        if (chave === ignorarCampo || !filtros[chave]) continue;
        if (normalizar(evento[chave]) !== normalizar(filtros[chave])) {
          return false;
        }
      }
      return true;
    },
    [dia, filtros],
  );

  const filtrados = useMemo(() => {
    if (!eventos) return [];
    return eventos
      .filter((evento) => passa(evento))
      .sort((a, b) => String(a.dia).localeCompare(String(b.dia)));
  }, [eventos, passa]);

  const opcoes = useMemo(() => {
    const resultado = {};
    for (const chave of CHAVES_FILTRO) {
      resultado[chave] = eventos
        ? opcoesUnicas(
            eventos.filter((evento) => passa(evento, chave)),
            chave,
          )
        : [];
    }
    return resultado;
  }, [eventos, passa]);

  const mudarFiltro = (chave, valor) =>
    setFiltros((atual) => ({ ...atual, [chave]: valor }));

  const limpar = () => {
    setDia('todos');
    setFiltros(FILTROS_VAZIOS);
  };

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <StatusBar style="light" />
      <Header />
      <DayFilter diaSelecionado={dia} aoSelecionar={setDia} />

      {erro && !eventos ? (
        <View style={styles.estado}>
          <Text style={styles.estadoTitulo}>Não deu para carregar a agenda 😕</Text>
          <Text style={styles.estadoTexto}>{erro}</Text>
          <Pressable
            style={styles.botaoPrimario}
            onPress={() => {
              setErro(null);
              carregar();
            }}
            accessibilityRole="button"
          >
            <Text style={styles.botaoPrimarioTexto}>Tentar de novo</Text>
          </Pressable>
        </View>
      ) : eventos === null ? (
        <View style={styles.estado}>
          <ActivityIndicator color={cores.verde} size="large" />
          <Text style={styles.estadoTexto}>Carregando a agenda de Fortaleza… 🎶</Text>
        </View>
      ) : (
        <FlatList
          style={styles.listaFlex}
          data={filtrados}
          keyExtractor={(evento) => String(evento.id)}
          renderItem={({ item }) => <EventCard evento={item} />}
          ListHeaderComponent={
            <FilterPanel
              total={filtrados.length}
              filtros={filtros}
              opcoes={opcoes}
              aoMudar={mudarFiltro}
              aoLimpar={limpar}
            />
          }
          ListEmptyComponent={
            <View style={styles.estado}>
              <Text style={styles.estadoTitulo}>Nenhum evento com esses filtros 🎵</Text>
              <Text style={styles.estadoTexto}>
                Tente outro dia ou limpe os filtros para ver a agenda completa.
              </Text>
            </View>
          }
          ListFooterComponent={
            <Text style={styles.rodape}>
              Somnacity — Radar da música de Fortaleza
            </Text>
          }
          contentContainerStyle={styles.lista}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={aoAtualizar}
              tintColor={cores.verde}
              colors={[cores.verde]}
            />
          }
        />
      )}
      <AdBanner />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Agenda />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  listaFlex: {
    flex: 1,
  },
  lista: {
    paddingBottom: 24,
  },
  estado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
    gap: 12,
  },
  estadoTitulo: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  estadoTexto: {
    color: cores.textoSecundario,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  botaoPrimario: {
    backgroundColor: degradeMarca[1],
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 13,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  botaoPrimarioTexto: {
    color: '#06281a',
    fontWeight: '800',
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  rodape: {
    color: cores.textoSecundario,
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 16,
  },
});
