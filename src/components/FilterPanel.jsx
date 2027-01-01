const CAMPOS = [
  { chave: 'genero', rotulo: 'GÊNERO MUSICAL' },
  { chave: 'bairro', rotulo: 'BAIRRO' },
  { chave: 'local', rotulo: 'LOCAL' },
  { chave: 'artista', rotulo: 'ARTISTA' },
];

export default function FilterPanel({
  total,
  filtros,
  opcoes,
  aoMudar,
  aoLimpar,
}) {
  return (
    <section className="painel-filtros" aria-label="Filtros da agenda">
      <div className="painel-cabecalho">
        <h2 className="painel-titulo">
          Filtros{' '}
          <span className="selo-contagem">
            {total} {total === 1 ? 'evento' : 'eventos'}
          </span>
        </h2>
        <button type="button" className="botao-limpar" onClick={aoLimpar}>
          Limpar Filtros
        </button>
      </div>

      <div className="filtros-grade">
        {CAMPOS.map(({ chave, rotulo }) => (
          <label key={chave} className="filtro">
            <span className="filtro-rotulo">{rotulo}</span>
            <select
              value={filtros[chave]}
              onChange={(e) => aoMudar(chave, e.target.value)}
            >
              <option value="">Todos</option>
              {opcoes[chave].map((opcao) => (
                <option key={opcao} value={opcao}>
                  {opcao}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}
