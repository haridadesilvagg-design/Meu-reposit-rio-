// CONVÍVIO SOCIAL: mapas 48 a 50
module.exports = [
{
  n: 48, area: 'CONVÍVIO SOCIAL',
  titulo: 'Cidadania no trânsito — espaço de todos',
  sub: 'Trânsito seguro é direito de todos e dever de cada um (art. 1º).',
  blocos: [
    { titulo: 'Direitos e deveres', nota: '(o que o CTB diz)', itens: [
      { i: 'users-group', t: 'Trânsito é coletivo', d: 'pedestres, ciclistas e veículos dividem a via', tag: 'De todos' },
      { i: 'shield-check', t: 'Direito à segurança', d: 'os órgãos de trânsito respondem por ela', tag: 'Direito' },
      { i: 'scale', t: 'Dever de cada um', d: 'não pôr ninguém em risco (art. 26)', tag: 'Dever' },
    ]},
    { titulo: 'Gentileza que conta', nota: '(atitudes simples)', itens: [
      { i: 'hand-stop', t: 'Dar passagem', d: 'deixar o outro entrar na faixa', tag: 'Ceda' },
      { i: 'arrow-big-right-lines', t: 'Sinalizar a manobra', d: 'seta antes de virar ou mudar de faixa', tag: 'Avise' },
      { i: 'speakerphone', t: 'Buzina só para avisar', d: 'toque breve, para evitar sinistro', tag: 'Breve' },
    ]},
    { titulo: 'O que atrapalha', nota: '(evite)', itens: [
      { i: 'parking', t: 'Fila dupla', d: 'trava a via e cria risco', tag: 'Evite' },
      { i: 'walk', t: 'Parar sobre a faixa', d: 'empurra o pedestre para o meio dos carros', tag: 'Libere' },
      { i: 'wheelchair', t: 'Vaga reservada', d: 'idoso e pessoa com deficiência', tag: 'Respeite' },
    ]},
  ],
  regra: 'O trânsito é **coletivo**: o direito de um termina onde começa a **segurança do outro**.',
  atencao: 'A buzina é para **toque breve**, como advertência, para evitar sinistro. Não serve para reclamar.',
  pegadinha: 'Ser **cortês** não é só educação: **ceder passagem** evita conflito e é parte da direção defensiva.',
  figs: ['users-group', 'speakerphone', 'wheelchair'],
  questoes: [
    { q: 'Segundo o CTB, o trânsito seguro é:', a: ['Privilégio de motoristas', 'Direito de todos', 'Dever só do Detran', 'Opcional'], c: 1 },
    { q: 'A buzina deve ser usada:', a: ['Para reclamar', 'Em toque breve, para advertir', 'Para cumprimentar', 'Sempre no trânsito lento'], c: 1 },
    { q: 'Parar o carro sobre a faixa de pedestre:', a: ['É permitido no vermelho', 'Atrapalha e é infração', 'Ajuda o fluxo', 'É obrigatório'], c: 1 },
    { q: 'Deixar um carro entrar na sua faixa é atitude de:', a: ['Fraqueza', 'Cortesia e segurança', 'Infração', 'Distração'], c: 1 },
    { q: 'Estacionar em fila dupla:', a: ['Atrapalha a via', 'É permitido por 5 minutos', 'É obrigatório na escola', 'Não muda nada'], c: 0 },
    { q: 'Sinalizar antes de mudar de faixa é:', a: ['Opcional', 'Dever do condutor', 'Só à noite', 'Só na rodovia'], c: 1 },
  ],
},
{
  n: 49, area: 'CONVÍVIO SOCIAL',
  titulo: 'Os vulneráveis — os maiores protegem os menores',
  sub: 'O veículo maior responde pela segurança do menor (art. 29, § 2º).',
  blocos: [
    { titulo: 'A cadeia de proteção', nota: '(do maior ao menor)', itens: [
      { i: 'truck', t: 'Veículo maior', d: 'protege o menor', tag: 'Protege' },
      { i: 'motorbike', t: 'Motorizado', d: 'protege o não motorizado', tag: 'Protege' },
      { i: 'walk', t: 'Todos', d: 'protegem o pedestre', tag: 'Pedestre' },
    ]},
    { titulo: 'Pedestre', nota: '(o mais frágil)', itens: [
      { i: 'dots-diagonal', t: 'Na faixa', d: 'preferência ao pedestre que atravessa', tag: 'Preferência' },
      { i: 'old', t: 'Idoso e criança', d: 'mais tempo para atravessar, mais atenção', tag: 'Paciência' },
      { i: 'disabled', t: 'Pessoa com deficiência', d: 'aguarde a travessia completa', tag: 'Espere' },
    ]},
    { titulo: 'Ciclista', nota: '(também é trânsito)', itens: [
      { i: 'bike', t: 'Distância lateral', d: 'mínimo de 1,5 m ao ultrapassar', tag: '1,5 m' },
      { i: 'arrow-right', t: 'Bordo da pista', d: 'sem ciclovia, no mesmo sentido dos carros', tag: 'Mesmo sentido' },
      { i: 'door', t: 'Abrir a porta', d: 'olhe antes, o ciclista pode estar vindo', tag: 'Olhe' },
    ]},
  ],
  regra: 'Os **maiores** protegem os **menores**, os **motorizados** protegem os **não motorizados**, e **todos** protegem o **pedestre**.',
  atencao: 'Ao ultrapassar **ciclista**, deixe **1,5 m** de distância lateral e reduza a velocidade.',
  pegadinha: 'Deixar de dar preferência ao pedestre **na faixa** é infração **gravíssima** (art. 214).',
  figs: ['walk', 'bike', 'disabled'],
  questoes: [
    { q: 'Pela regra do CTB, quem protege o pedestre?', a: ['Só o ônibus', 'Todos os veículos', 'Só o agente', 'Ninguém'], c: 1 },
    { q: 'Não dar preferência ao pedestre na faixa é infração:', a: ['Leve', 'Média', 'Grave', 'Gravíssima'], c: 3 },
    { q: 'A distância lateral mínima para ultrapassar ciclista é:', a: ['50 cm', '1 m', '1,5 m', '2,5 m'], c: 2 },
    { q: 'Sem ciclovia, o ciclista circula:', a: ['Na contramão', 'No bordo da pista, no mesmo sentido', 'Na calçada sempre', 'No meio da faixa'], c: 1 },
    { q: 'Um caminhão e uma moto dividem a via. Quem protege quem?', a: ['A moto protege o caminhão', 'O caminhão protege a moto', 'Ninguém', 'Só o agente'], c: 1 },
    { q: 'Idoso ainda atravessando quando o sinal abre. O condutor:', a: ['Buzina', 'Aguarda a travessia', 'Passa por trás', 'Acelera'], c: 1 },
  ],
},
{
  n: 50, area: 'CONVÍVIO SOCIAL',
  titulo: 'Atitude ao volante — emoção sob controle',
  sub: 'O comportamento decide mais que a técnica.',
  blocos: [
    { titulo: 'As emoções', nota: '(elas dirigem junto)', itens: [
      { i: 'mood-angry', t: 'Raiva', d: 'leva a revidar e a correr', tag: 'Respire' },
      { i: 'mood-sad', t: 'Tristeza e preocupação', d: 'tiram a atenção da via', tag: 'Foco' },
      { i: 'mood-crazy-happy', t: 'Euforia', d: 'dá excesso de confiança', tag: 'Cuidado' },
    ]},
    { titulo: 'Diante da provocação', nota: '(não entre)', itens: [
      { i: 'hand-off', t: 'Não revide', d: 'gesto, buzina ou fechada', tag: 'Ignore' },
      { i: 'arrow-bear-right', t: 'Deixe passar', d: 'abra espaço para o apressado', tag: 'Ceda' },
      { i: 'phone-call', t: 'Ameaça real', d: 'afaste-se e acione a polícia', tag: '190' },
    ]},
    { titulo: 'O bom condutor', nota: '(atitude de prova)', itens: [
      { i: 'clock', t: 'Sai com antecedência', d: 'pressa gera risco', tag: 'Planeje' },
      { i: 'heart-handshake', t: 'Respeita o erro alheio', d: 'todos erram, inclusive você', tag: 'Tolere' },
      { i: 'thumb-up', t: 'Dá o exemplo', d: 'cumpre a regra mesmo sem fiscalização', tag: 'Exemplo' },
    ]},
  ],
  regra: 'Quem controla a **emoção** controla o **veículo**. Diante da provocação, **não revide**.',
  atencao: 'Estado emocional alterado é **condição adversa do condutor**. Se não está bem, não dirija.',
  pegadinha: 'Revidar uma fechada não é "se defender": é **entrar no conflito** e aumentar o risco de sinistro.',
  figs: ['mood-angry', 'hand-off', 'thumb-up'],
  questoes: [
    { q: 'Outro condutor fez um gesto ofensivo. O certo é:', a: ['Revidar', 'Ignorar e seguir', 'Persegui-lo', 'Fechar o carro dele'], c: 1 },
    { q: 'Um carro apressado cola atrás de você. Você:', a: ['Freia de propósito', 'Abre espaço para ele passar', 'Acelera', 'Liga o farol alto'], c: 1 },
    { q: 'A raiva ao volante leva a:', a: ['Mais atenção', 'Revidar e correr', 'Mais paciência', 'Melhor reflexo'], c: 1 },
    { q: 'Sair com antecedência ajuda porque:', a: ['Evita a pressa', 'Permite correr', 'Gasta mais', 'Não muda nada'], c: 0 },
    { q: 'Estado emocional abalado é condição adversa de:', a: ['Via', 'Tempo', 'Condutor', 'Luz'], c: 2 },
    { q: 'O bom condutor cumpre as regras:', a: ['Só com fiscalização', 'Sempre, como exemplo', 'Quando tem pressa', 'Só na prova'], c: 1 },
  ],
},
];
