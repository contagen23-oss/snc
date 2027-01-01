import { useState } from 'react';

const ASSUNTOS = [
  'Dúvida Geral',
  'Cadastrar Evento',
  'Parceria',
  'Sugestão',
  'Reportar Problema',
  'Outro',
];

// Formulário visual: monta um mailto para adm@somnacity.com.br com os
// campos preenchidos. Sem backend nesta versão.
export default function Contato() {
  const [campos, setCampos] = useState({
    nome: '',
    email: '',
    assunto: ASSUNTOS[0],
    mensagem: '',
  });

  const mudar = (chave) => (e) =>
    setCampos((atual) => ({ ...atual, [chave]: e.target.value }));

  const enviar = (e) => {
    e.preventDefault();
    const corpo = [
      `Nome: ${campos.nome}`,
      `E-mail: ${campos.email}`,
      '',
      campos.mensagem,
    ].join('\n');
    const url = `mailto:adm@somnacity.com.br?subject=${encodeURIComponent(
      `[Somnacity] ${campos.assunto}`,
    )}&body=${encodeURIComponent(corpo)}`;
    window.location.href = url;
  };

  return (
    <main className="conteudo pagina">
      <h1 className="titulo-pagina">Entre em Contato</h1>

      <section className="card-pagina">
        <h2>📧 E-mail</h2>
        <p>
          <a href="mailto:adm@somnacity.com.br">adm@somnacity.com.br</a>
        </p>
      </section>

      <section className="card-pagina">
        <h2>📱 Redes Sociais</h2>
        <a
          className="botao-instagram"
          href="https://www.instagram.com/somna.city"
          target="_blank"
          rel="noreferrer"
        >
          Instagram @somna.city
        </a>
      </section>

      <section className="card-pagina">
        <h2>Envie sua Mensagem</h2>
        <form className="formulario" onSubmit={enviar}>
          <label>
            Nome*
            <input
              required
              value={campos.nome}
              onChange={mudar('nome')}
              autoComplete="name"
            />
          </label>
          <label>
            E-mail*
            <input
              required
              type="email"
              value={campos.email}
              onChange={mudar('email')}
              autoComplete="email"
            />
          </label>
          <label>
            Assunto
            <select value={campos.assunto} onChange={mudar('assunto')}>
              {ASSUNTOS.map((assunto) => (
                <option key={assunto} value={assunto}>
                  {assunto}
                </option>
              ))}
            </select>
          </label>
          <label>
            Mensagem*
            <textarea
              required
              rows={5}
              value={campos.mensagem}
              onChange={mudar('mensagem')}
            />
          </label>
          <button type="submit" className="botao-primario">
            Enviar Mensagem
          </button>
        </form>
      </section>
    </main>
  );
}
