const SECOES = [
  {
    titulo: '1. Aceitação dos Termos',
    texto:
      'Ao acessar o Somnacity, você concorda com estes Termos de Uso. Se não concordar com algum ponto, recomendamos não utilizar o serviço.',
  },
  {
    titulo: '2. Descrição do Serviço',
    texto:
      'O Somnacity é um guia de música ao vivo em Fortaleza que reúne programações de bares, restaurantes e casas de show, com filtros por dia, gênero, bairro, local e artista.',
  },
  {
    titulo: '3. Responsabilidades do Usuário',
    texto:
      'Você se compromete a usar o serviço de forma lícita, sem tentar prejudicar seu funcionamento ou acessar áreas restritas sem autorização.',
  },
  {
    titulo: '4. Conteúdo de Terceiros',
    texto:
      'As programações exibidas vêm de artistas e estabelecimentos e podem mudar sem aviso (horários, atrações e valores de entrada). Confirme os detalhes com a casa antes de sair.',
  },
  {
    titulo: '5. Limitação de Responsabilidade',
    texto:
      'Trabalhamos para manter a agenda correta e atualizada, mas não garantimos a exatidão de todas as informações nem nos responsabilizamos por alterações, cancelamentos ou prejuízos decorrentes do uso das informações exibidas.',
  },
  {
    titulo: '6. Propriedade Intelectual',
    texto:
      'A marca Somnacity, sua identidade visual e o conteúdo editorial do site pertencem aos seus titulares. Nomes de artistas e estabelecimentos pertencem aos respectivos donos.',
  },
  {
    titulo: '7. Modificações dos Termos',
    texto:
      'Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página.',
  },
  {
    titulo: '8. Contato',
    texto: 'Dúvidas sobre estes termos: adm@somnacity.com.br — Fortaleza – CE.',
  },
];

export default function Termos() {
  return (
    <main className="conteudo pagina">
      <h1 className="titulo-pagina">Termos de Uso</h1>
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
