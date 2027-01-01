import { useCallback, useEffect, useState } from 'react';
import BackToTop from './components/BackToTop.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Agenda from './pages/Agenda.jsx';
import Contato from './pages/Contato.jsx';
import Privacidade from './pages/Privacidade.jsx';
import Sobre from './pages/Sobre.jsx';
import Termos from './pages/Termos.jsx';

// Roteamento próprio leve (History API): cinco rotas limpas, sem
// dependência extra. Em produção, o servidor precisa devolver o
// index.html para rotas desconhecidas (fallback de SPA) — ver README.
// URLs antigas em .php são redirecionadas para as rotas novas.
const REDIRECIONAMENTOS = {
  '/index.php': '/',
  '/sobre.php': '/sobre',
  '/contato.php': '/contato',
  '/pages/politica-de-privacidade.php': '/privacidade',
  '/pages/termos-de-uso.php': '/termos',
};

const ROTAS = ['/', '/sobre', '/contato', '/privacidade', '/termos'];

function rotaAtual() {
  const caminho = window.location.pathname;
  if (REDIRECIONAMENTOS[caminho]) return REDIRECIONAMENTOS[caminho];
  return ROTAS.includes(caminho) ? caminho : '/';
}

export default function App() {
  const [rota, setRota] = useState(rotaAtual);

  const navegar = useCallback((destino) => {
    window.history.pushState(null, '', destino);
    setRota(destino);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    // Normaliza URL antiga (.php) ou desconhecida na carga inicial.
    const normalizada = rotaAtual();
    if (normalizada !== window.location.pathname) {
      window.history.replaceState(
        null,
        '',
        normalizada + window.location.search,
      );
      setRota(normalizada);
    }
    const aoVoltar = () => setRota(rotaAtual());
    window.addEventListener('popstate', aoVoltar);
    return () => window.removeEventListener('popstate', aoVoltar);
  }, []);

  return (
    <div className="app">
      <Header rota={rota} navegar={navegar} />

      {rota === '/' && <Agenda />}
      {rota === '/sobre' && <Sobre navegar={navegar} />}
      {rota === '/contato' && <Contato />}
      {rota === '/privacidade' && <Privacidade />}
      {rota === '/termos' && <Termos />}

      <Footer navegar={navegar} />
      <BackToTop />
    </div>
  );
}
