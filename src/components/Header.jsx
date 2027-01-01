import Logo from './Logo.jsx';

const INSTAGRAM_URL = 'https://www.instagram.com/somna.city';

export default function Header({ rota, navegar }) {
  const item = (destino, rotulo) => (
    <a
      href={destino}
      className={rota === destino ? 'menu-item ativo' : 'menu-item'}
      aria-current={rota === destino ? 'page' : undefined}
      onClick={(e) => {
        e.preventDefault();
        navegar(destino);
      }}
    >
      {rotulo}
    </a>
  );

  return (
    <header className="header">
      <a
        href="/"
        className="marca"
        onClick={(e) => {
          e.preventDefault();
          navegar('/');
        }}
      >
        <Logo />
        <span className="marca-textos">
          <span className="wordmark">Somnacity</span>
          <span className="marca-subtitulo">RADAR DA MÚSICA</span>
        </span>
      </a>

      <nav className="menu" aria-label="Navegação principal">
        {item('/', 'Agenda')}
        {item('/sobre', 'Sobre')}
        {item('/contato', 'Contato')}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="menu-item menu-instagram"
          aria-label="Instagram do Somnacity"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
            <circle cx="17.4" cy="6.6" r="1.4" fill="currentColor" />
          </svg>
        </a>
      </nav>

      <div className="faixa-arco-iris" aria-hidden="true" />
    </header>
  );
}
