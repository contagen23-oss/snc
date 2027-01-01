import { useEffect, useMemo, useState } from 'react';
import { fetchAllEventos } from '../api/client.js';
import DayFilter from '../components/DayFilter.jsx';
import EmptyState from '../components/EmptyState.jsx';
import EventCard from '../components/EventCard.jsx';
import FilterPanel from '../components/FilterPanel.jsx';
import {
  diaSemanaEvento,
  normalizar,
  opcoesUnicas,
} from '../utils/format.js';

const FILTROS_VAZIOS = { genero: '', bairro: '', local: '', artista: '' };
const CHAVES_FILTRO = Object.keys(FILTROS_VAZIOS);

// Estado inicial vindo da URL (?dia=6&genero=Samba...), para link
// compartilhável da agenda filtrada.
function estadoDaUrl() {
  const params = new URLSearchParams(window.location.search);
  const dia = params.get('dia');
  const filtros = { ...FILTROS_VAZIOS };
  for (const chave of CHAVES_FILTRO) {
    filtros[chave] = params.get(chave) || '';
  }
  return {
    dia: dia === null || dia === 'todos' ? 'todos' : Number(dia),
    filtros,
  };
}

function sincronizarUrl(dia, filtros) {
  const params = new URLSearchParams();
  if (dia !== 'todos') params.set('dia', String(dia));
  for (const chave of CHAVES_FILTRO) {
    if (filtros[chave]) params.set(chave, filtros[chave]);
  }
  const busca = params.toString();
  window.history.replaceState(
    null,
    '',
    busca ? `/?${busca}` : '/',
  );
}

export default function Agenda() {
  const [eventos, setEventos] = useState(null);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const [{ dia, filtros }, setEstado] = useState(estadoDaUrl);

  useEffect(() => {
    let cancelado = false;
    setEventos(null);
    setErro(null);
    fetchAllEventos()
      .then((dados) => {
        if (!cancelado) setEventos(dados);
      })
      .catch((e) => {
        if (!cancelado) setErro(e.message || 'Erro ao carregar a agenda.');
      });
    return () => {
      cancelado = true;
    };
  }, [tentativa]);

  useEffect(() => {
    sincronizarUrl(dia, filtros);
  }, [dia, filtros]);

  // Um evento passa se casa com o dia e com todos os filtros ativos,
  // exceto opcionalmente um campo (para calcular as opções em cascata
  // daquele campo a partir do restante da seleção).
  const passa = (evento, ignorarCampo = null) => {
    if (dia !== 'todos' && diaSemanaEvento(evento) !== dia) return false;
    for (const chave of CHAVES_FILTRO) {
      if (chave === ignorarCampo || !filtros[chave]) continue;
      if (normalizar(evento[chave]) !== normalizar(filtros[chave])) {
        return false;
      }
    }
    return true;
  };

  const filtrados = useMemo(() => {
    if (!eventos) return [];
    return eventos
      .filter((evento) => passa(evento))
      .sort((a, b) => String(a.dia).localeCompare(String(b.dia)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventos, dia, filtros]);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventos, dia, filtros]);

  const mudarFiltro = (chave, valor) =>
    setEstado((atual) => ({
      ...atual,
      filtros: { ...atual.filtros, [chave]: valor },
    }));

  const limpar = () => setEstado({ dia: 'todos', filtros: { ...FILTROS_VAZIOS } });

  return (
    <main className="conteudo">
      <DayFilter
        diaSelecionado={dia}
        aoSelecionar={(novoDia) =>
          setEstado((atual) => ({ ...atual, dia: novoDia }))
        }
      />

      <FilterPanel
        total={filtrados.length}
        filtros={filtros}
        opcoes={opcoes}
        aoMudar={mudarFiltro}
        aoLimpar={limpar}
      />

      {erro && (
        <section className="estado-erro" role="alert">
          <h2>Não deu para carregar a agenda 😕</h2>
          <p>{erro}</p>
          <button
            type="button"
            className="botao-primario"
            onClick={() => setTentativa((t) => t + 1)}
          >
            Tentar de novo
          </button>
        </section>
      )}

      {!erro && eventos === null && (
        <p className="estado-carregando" role="status">
          Carregando a agenda de Fortaleza… 🎶
        </p>
      )}

      {!erro && eventos !== null && filtrados.length === 0 && <EmptyState />}

      {!erro && filtrados.length > 0 && (
        <section className="grade-eventos" aria-label="Eventos">
          {filtrados.map((evento) => (
            <EventCard key={evento.id} evento={evento} />
          ))}
        </section>
      )}
    </main>
  );
}
