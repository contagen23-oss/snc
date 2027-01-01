const SECOES = [
  {
    titulo: '1. Informações que Coletamos',
    texto:
      'O Somnacity exibe informações públicas de eventos, artistas e estabelecimentos de Fortaleza. Não exigimos cadastro para consultar a agenda. Ao entrar em contato pelo e-mail, recebemos apenas os dados que você nos enviar voluntariamente (nome, e-mail e mensagem).',
  },
  {
    titulo: '2. Como Usamos as Informações',
    texto:
      'Usamos as informações de contato somente para responder à sua mensagem, cadastrar eventos solicitados e melhorar o serviço. Não vendemos dados pessoais.',
  },
  {
    titulo: '3. Cookies e Registros',
    texto:
      'Podemos registrar dados técnicos básicos de acesso (como páginas visitadas e tipo de dispositivo) para fins estatísticos e de segurança. Você pode bloquear cookies nas configurações do seu navegador.',
  },
  {
    titulo: '4. Links Externos',
    texto:
      'A agenda contém links para Instagram, Google Maps, Uber e outros serviços de terceiros, que têm suas próprias políticas de privacidade. Não nos responsabilizamos pelo conteúdo ou pelas práticas desses sites.',
  },
  {
    titulo: '5. Seus Direitos',
    texto:
      'Você pode solicitar a correção ou a exclusão dos dados que nos enviou, a qualquer momento, pelo e-mail de contato abaixo, conforme a Lei Geral de Proteção de Dados (LGPD).',
  },
  {
    titulo: '6. Contato',
    texto:
      'Dúvidas sobre esta política: adm@somnacity.com.br — Fortaleza – CE.',
  },
];

export default function Privacidade() {
  return (
    <main className="conteudo pagina">
      <h1 className="titulo-pagina">Política de Privacidade</h1>
      <p className="pagina-atualizacao">Última atualização: 16/10/2025</p>
      {SECOES.map((secao) => (
        <section key={secao.titulo} className="card-pagina">
          <h2>{secao.titulo}</h2>
          <p>{secao.texto}</p>
        </section>
      ))}
    </main>
  );
}
