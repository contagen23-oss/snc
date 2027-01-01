export default function Sobre({ navegar }) {
  return (
    <main className="conteudo pagina">
      <h1 className="titulo-pagina">Sobre o Somnacity</h1>
      <p>
        O Somnacity é o radar da música ao vivo de Fortaleza: reunimos a
        programação de bares, restaurantes e casas de show da cidade para você
        descobrir onde tem som hoje, amanhã e no fim de semana — sem precisar
        caçar perfil por perfil.
      </p>
      <p>
        Conectamos público, artistas e estabelecimentos: quem quer sair
        encontra a agenda completa da cidade, e quem faz a música acontecer
        ganha visibilidade.
      </p>

      <section className="card-pagina">
        <h2>🎯 Nossa Missão</h2>
        <p>
          Valorizar a cena cultural de Fortaleza, dando visibilidade a artistas
          e estabelecimentos locais e facilitando o encontro entre quem toca e
          quem quer ouvir.
        </p>
      </section>

      <section className="card-pagina">
        <h2>📍 Como Funciona</h2>
        <ul className="lista-check">
          <li>✓ Agenda atualizada semanalmente com programações reais da cidade.</li>
          <li>✓ Filtros inteligentes por dia, gênero, bairro, local e artista.</li>
          <li>✓ Informações completas: horário, endereço e entrada quando houver.</li>
          <li>✓ Acesso direto ao Instagram da casa, ao mapa e ao Uber.</li>
        </ul>
      </section>

      <section className="card-pagina">
        <h2>🎸 Para Artistas e Estabelecimentos</h2>
        <p>
          Quer divulgar seu evento ou a programação da sua casa no Somnacity?
          Fale com a gente.
        </p>
        <button
          type="button"
          className="botao-primario"
          onClick={() => navegar('/contato')}
        >
          Entre em Contato
        </button>
      </section>
    </main>
  );
}
