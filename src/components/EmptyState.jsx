// Estado vazio institucional, como o do site atual.
export default function EmptyState() {
  return (
    <section className="estado-vazio">
      <h2>🎶 Ainda não há eventos cadastrados nesta data</h2>
      <p>
        Mas o <strong>Somnacity</strong> está sempre de olho no que acontece na
        cena musical de Fortaleza!
      </p>
      <p>
        Em breve, você vai poder conferir aqui os melhores bares e restaurantes
        com <strong>música ao vivo</strong>, de todos os estilos — do samba ao
        rock, do MPB ao pop.
      </p>

      <h3 className="estado-vazio-titulo">
        ENQUANTO ISSO, SAIBA MAIS SOBRE O PROJETO:
      </h3>
      <ul className="estado-vazio-lista">
        <li>✓ O Somnacity conecta artistas, estabelecimentos e público apaixonado por música.</li>
        <li>✓ Atualizações semanais com programações reais da cidade.</li>
        <li>✓ Filtros por dia, gênero e bairro.</li>
      </ul>

      <p>
        Se você é dono de bar, restaurante ou artista e quer divulgar seu
        evento, entre em contato pelo e-mail{' '}
        <a href="mailto:adm@somnacity.com.br">adm@somnacity.com.br</a>.
      </p>
      <p>O Somnacity está crescendo — obrigado por fazer parte dessa batida! 🎧</p>
    </section>
  );
}
