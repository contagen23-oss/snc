export default function Footer({ navegar }) {
  const link = (destino, rotulo) => (
    <a
      href={destino}
      onClick={(e) => {
        e.preventDefault();
        navegar(destino);
      }}
    >
      {rotulo}
    </a>
  );

  return (
    <footer className="footer">
      <p className="wordmark footer-marca">Somnacity</p>
      <p>Feito com ❤️ para a cena cultural de Fortaleza</p>
      <p className="footer-descricao">
        O som da cidade – descubra bares, eventos e artistas locais com música
        ao vivo.
      </p>
      <nav className="footer-links" aria-label="Links do rodapé">
        {link('/sobre', 'Sobre')}
        {link('/privacidade', 'Política de Privacidade')}
        {link('/termos', 'Termos de Uso')}
        {link('/contato', 'Contato')}
      </nav>
      <p>
        E-mail: <a href="mailto:adm@somnacity.com.br">adm@somnacity.com.br</a>
      </p>
      <p>Fortaleza – CE</p>
      <p>© {new Date().getFullYear()} Somnacity. Todos os direitos reservados.</p>
    </footer>
  );
}
