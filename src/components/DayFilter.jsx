import { DIAS_SEMANA } from '../utils/format.js';

export default function DayFilter({ diaSelecionado, aoSelecionar }) {
  return (
    <div className="dias" role="group" aria-label="Filtrar por dia da semana">
      {DIAS_SEMANA.map(({ valor, rotulo }) => (
        <button
          key={String(valor)}
          type="button"
          className={diaSelecionado === valor ? 'dia ativo' : 'dia'}
          aria-pressed={diaSelecionado === valor}
          onClick={() => aoSelecionar(valor)}
        >
          {rotulo}
        </button>
      ))}
    </div>
  );
}
