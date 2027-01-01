import {
  formatarData,
  formatarEntrada,
  formatarHora,
  linkMaps,
  linkUber,
} from '../utils/format.js';

export default function EventCard({ evento }) {
  const hora = formatarHora(evento.hora);
  const entrada = formatarEntrada(evento.entrada);

  return (
    <article className="card">
      <div className="card-topo">
        <span className="card-data">📅 {formatarData(evento.dia)}</span>
        {hora && <span className="card-hora">🕐 {hora}</span>}
      </div>

      <h3 className="card-artista">{evento.artista}</h3>

      {evento.detalhes && <p className="card-detalhes">{evento.detalhes}</p>}

      {evento.genero && <p className="card-genero">{evento.genero}</p>}

      {entrada && <p className="card-entrada">{entrada}</p>}

      {evento.link ? (
        <a
          className="card-local"
          href={evento.link}
          target="_blank"
          rel="noreferrer"
        >
          📍 {evento.local}
        </a>
      ) : (
        <p className="card-local">📍 {evento.local}</p>
      )}

      <div className="card-localizacao">
        <p className="card-localizacao-titulo">📍 LOCALIZAÇÃO</p>
        <div className="card-localizacao-acoes">
          <a
            className="pilula-endereco"
            href={linkMaps(evento)}
            target="_blank"
            rel="noreferrer"
          >
            {evento.endereco}
            {evento.bairro ? ` · ${evento.bairro}` : ''}
          </a>
          <a
            className="pilula-uber"
            href={linkUber(evento)}
            target="_blank"
            rel="noreferrer"
          >
            Uber
          </a>
        </div>
      </div>
    </article>
  );
}
