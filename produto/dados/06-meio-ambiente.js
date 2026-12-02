// MEIO AMBIENTE: mapas 37 a 40
module.exports = [
{
  n: 37, area: 'MEIO AMBIENTE',
  titulo: 'Poluição do ar — o que sai do escapamento',
  sub: 'Os gases do motor e como reduzir.',
  blocos: [
    { titulo: 'Os poluentes', nota: '(o que cai na prova)', itens: [
      { i: 'skull', t: 'Monóxido de carbono (CO)', d: 'sem cor e sem cheiro, tóxico', tag: 'Tóxico' },
      { i: 'world', t: 'Gás carbônico (CO₂)', d: 'agrava o efeito estufa', tag: 'Efeito estufa' },
      { i: 'cloud', t: 'Fumaça preta', d: 'material particulado, típica do diesel', tag: 'Partículas' },
    ]},
    { titulo: 'O que piora', nota: '(motor desregulado)', itens: [
      { i: 'engine', t: 'Motor desregulado', d: 'queima mal e polui mais', tag: 'Polui' },
      { i: 'gas-station', t: 'Combustível adulterado', d: 'aumenta a emissão e danifica o motor', tag: 'Evite' },
      { i: 'filter', t: 'Filtro de ar sujo', d: 'mistura errada, mais fumaça', tag: 'Troque' },
    ]},
    { titulo: 'O que ajuda', nota: '(menos emissão)', itens: [
      { i: 'recycle', t: 'Catalisador', d: 'transforma gases tóxicos em menos nocivos', tag: 'Filtra' },
      { i: 'leaf', t: 'Etanol', d: 'combustível renovável', tag: 'Renovável' },
      { i: 'tool', t: 'Revisão em dia', d: 'regulagem e velas conforme o manual', tag: 'Revise' },
    ]},
  ],
  regra: 'Motor **regulado** e revisão em dia poluem menos e **gastam menos** combustível.',
  atencao: 'O **monóxido de carbono** não tem cor nem cheiro. Nunca deixe o motor ligado em **garagem fechada**.',
  pegadinha: 'Soltar fumaça acima do limite do Contran é **infração grave** com **retenção** do veículo (art. 231, III).',
  figs: ['cloud', 'skull', 'recycle'],
  questoes: [
    { q: 'O gás sem cor e sem cheiro, altamente tóxico, é o:', a: ['Oxigênio', 'Monóxido de carbono', 'Vapor de água', 'Nitrogênio'], c: 1 },
    { q: 'O catalisador serve para:', a: ['Aumentar a potência', 'Reduzir gases poluentes', 'Esfriar o motor', 'Economizar óleo'], c: 1 },
    { q: 'Motor desregulado:', a: ['Polui menos', 'Polui mais', 'Não muda nada', 'Economiza'], c: 1 },
    { q: 'O CO₂ está ligado a:', a: ['Efeito estufa', 'Chuva de granizo', 'Desgaste do pneu', 'Ruído'], c: 0 },
    { q: 'Veículo soltando fumaça acima do limite é infração:', a: ['Leve', 'Média', 'Grave', 'Não é infração'], c: 2 },
    { q: 'Qual combustível é renovável?', a: ['Gasolina', 'Diesel', 'Etanol', 'GNV'], c: 2 },
  ],
},
{
  n: 38, area: 'MEIO AMBIENTE',
  titulo: 'Ruído e descarte — o que vai para fora',
  sub: 'Barulho e lixo do veículo também são poluição.',
  blocos: [
    { titulo: 'Poluição sonora', nota: '(o CTB pune)', itens: [
      { i: 'speakerphone', t: 'Buzina entre 22h e 6h', d: 'ou de forma prolongada', tag: 'Leve' },
      { i: 'volume', t: 'Som alto', d: 'audível do lado de fora (art. 228)', tag: 'Grave' },
      { i: 'wind', t: 'Escapamento sem silenciador', d: 'descarga livre ou defeituosa', tag: 'Grave' },
    ]},
    { titulo: 'Descarte certo', nota: '(volta para quem vende)', itens: [
      { i: 'droplet', t: 'Óleo usado', d: 'fica no posto ou na oficina, para rerrefino', tag: 'Posto' },
      { i: 'circle-dashed', t: 'Pneu velho', d: 'devolva na troca, vai para reciclagem', tag: 'Devolva' },
      { i: 'battery', t: 'Bateria', d: 'devolva ao revendedor', tag: 'Revendedor' },
    ]},
    { titulo: 'Na via', nota: '(nada pela janela)', itens: [
      { i: 'trash', t: 'Atirar objetos do veículo', d: 'lixo, bituca, lata (art. 172)', tag: 'Média' },
      { i: 'droplet-exclamation', t: 'Derramar óleo ou carga', d: 'suja e deixa a pista escorregadia', tag: 'Grave' },
      { i: 'trash-x', t: 'Leve um saco de lixo', d: 'descarte no lugar certo', tag: 'Guarde' },
    ]},
  ],
  regra: 'Óleo, pneu e bateria **voltam para quem vende**. Nada sai pela **janela**.',
  atencao: 'Som que se ouve **do lado de fora** do veículo é infração **grave**.',
  pegadinha: 'Buzina **não é proibida**: é infração usar de forma **prolongada** ou entre **22h e 6h**.',
  figs: ['volume', 'recycle', 'trash'],
  questoes: [
    { q: 'Jogar lixo pela janela do veículo é infração:', a: ['Leve', 'Média', 'Grave', 'Gravíssima'], c: 1 },
    { q: 'O óleo trocado deve ir para:', a: ['O ralo', 'O lixo comum', 'Rerrefino, pelo posto ou oficina', 'A terra'], c: 2 },
    { q: 'Usar a buzina entre 22h e 6h é:', a: ['Permitido', 'Infração', 'Obrigatório', 'Só para táxi'], c: 1 },
    { q: 'A bateria velha deve ser:', a: ['Jogada no lixo', 'Devolvida ao revendedor', 'Enterrada', 'Guardada em casa'], c: 1 },
    { q: 'Som alto audível fora do veículo é infração:', a: ['Leve', 'Média', 'Grave', 'Não é infração'], c: 2 },
    { q: 'Escapamento com descarga livre é:', a: ['Permitido em moto', 'Infração grave', 'Exigido em rodovia', 'Só leve'], c: 1 },
  ],
},
{
  n: 39, area: 'MEIO AMBIENTE',
  titulo: 'Direção econômica — gastar menos',
  sub: 'O jeito de dirigir muda o consumo e a emissão.',
  blocos: [
    { titulo: 'No pé', nota: '(acelerar com calma)', itens: [
      { i: 'gauge', t: 'Acelere suave', d: 'arrancada forte gasta mais', tag: 'Suave' },
      { i: 'manual-gearbox', t: 'Marcha certa', d: 'troque na rotação indicada', tag: 'Troque' },
      { i: 'arrow-down-right', t: 'Antecipe a frenagem', d: 'tire o pé e use o freio motor', tag: 'Antecipe' },
    ]},
    { titulo: 'No veículo', nota: '(o carro ajuda)', itens: [
      { i: 'adjustments', t: 'Pneu calibrado', d: 'pneu murcho aumenta o consumo', tag: 'Calibre' },
      { i: 'weight', t: 'Peso extra', d: 'tire do porta-malas o que não usa', tag: 'Tire' },
      { i: 'wind', t: 'Janela aberta na estrada', d: 'aumenta a resistência do ar', tag: 'Feche' },
    ]},
    { titulo: 'Os mitos', nota: '(não fazem bem)', itens: [
      { i: 'arrow-down', t: 'Banguela na descida', d: 'desengrenado em declive é infração (art. 231)', tag: 'Média' },
      { i: 'clock', t: 'Esquentar parado', d: 'motor moderno aquece rodando devagar', tag: 'Rode' },
      { i: 'gas-station', t: 'Completar além do automático', d: 'transborda e danifica o sistema', tag: 'Pare no 1º' },
    ]},
  ],
  regra: 'Aceleração **suave**, marcha **certa** e pneu **calibrado** economizam combustível e poluem menos.',
  atencao: 'Na descida, use **marcha engatada** e freio motor. Assim gasta menos e não esquenta o freio.',
  pegadinha: '**Banguela** não economiza: transitar **desengrenado em declive** é **infração média** e tira o controle.',
  figs: ['leaf', 'adjustments', 'arrow-down'],
  questoes: [
    { q: 'Descer a serra em ponto morto (banguela) é:', a: ['Econômico e permitido', 'Infração média', 'Obrigatório', 'Recomendado'], c: 1 },
    { q: 'Pneu com pouca pressão faz o consumo:', a: ['Cair', 'Aumentar', 'Não mudar', 'Zerar'], c: 1 },
    { q: 'Qual atitude economiza combustível?', a: ['Arrancada forte', 'Aceleração suave', 'Marcha baixa sempre', 'Freadas bruscas'], c: 1 },
    { q: 'Peso desnecessário no porta-malas:', a: ['Economiza', 'Aumenta o consumo', 'Melhora a frenagem', 'Não muda'], c: 1 },
    { q: 'Na descida longa, o certo é:', a: ['Banguela', 'Marcha engatada e freio motor', 'Só freio de mão', 'Desligar o motor'], c: 1 },
    { q: 'Completar o tanque após o desarme automático:', a: ['É o ideal', 'Pode transbordar e danificar', 'Economiza', 'É obrigatório'], c: 1 },
  ],
},
{
  n: 40, area: 'MEIO AMBIENTE',
  titulo: 'O condutor e o ambiente — cuidar do entorno',
  sub: 'Natureza, animais e vizinhança também fazem parte do trânsito.',
  blocos: [
    { titulo: 'Na estrada', nota: '(áreas de preservação)', itens: [
      { i: 'paw', t: 'Animal na pista', d: 'reduza, sem desviar bruscamente', tag: 'Reduza' },
      { i: 'flame', t: 'Bituca acesa', d: 'pode causar queimada no acostamento', tag: 'Jamais' },
      { i: 'trees', t: 'Área de preservação', d: 'respeite a sinalização e o limite', tag: 'Respeite' },
    ]},
    { titulo: 'Na cidade', nota: '(quem mora ali)', itens: [
      { i: 'building-hospital', t: 'Hospital e escola', d: 'silêncio e velocidade menor', tag: 'Silêncio' },
      { i: 'engine-off', t: 'Motor parado', d: 'desligue em espera longa', tag: 'Desligue' },
      { i: 'bus', t: 'Transporte coletivo', d: 'menos carros, menos poluição', tag: 'Use' },
    ]},
    { titulo: 'Cargas perigosas', nota: '(produtos químicos)', itens: [
      { i: 'biohazard', t: 'Painel laranja', d: 'número de risco e da substância (ONU)', tag: 'Identifica' },
      { i: 'alert-triangle', t: 'Vazamento', d: 'afaste-se e não toque no produto', tag: 'Afaste' },
      { i: 'phone-call', t: 'Avise o socorro', d: 'informe o número do painel', tag: '193' },
    ]},
  ],
  regra: 'O trânsito divide espaço com **natureza, animais e moradores**. Respeitar é parte da direção.',
  atencao: 'Veículo de **produto perigoso** tem **painel laranja** com o número de risco e o número da ONU.',
  pegadinha: 'Animal na pista: **reduza** e não faça **desvio brusco**. Desviar com tudo pode causar capotamento.',
  figs: ['trees', 'building-hospital', 'biohazard'],
  questoes: [
    { q: 'Animal atravessando a rodovia. O condutor deve:', a: ['Desviar com tudo', 'Reduzir sem manobra brusca', 'Buzinar e acelerar', 'Frear de qualquer jeito'], c: 1 },
    { q: 'O painel laranja no caminhão indica:', a: ['Carga viva', 'Produto perigoso', 'Excesso de peso', 'Mudança'], c: 1 },
    { q: 'Vazamento de produto químico. O certo é:', a: ['Tocar para identificar', 'Afastar-se e avisar o socorro', 'Lavar com água', 'Esperar no local'], c: 1 },
    { q: 'Jogar bituca acesa na rodovia pode causar:', a: ['Nada', 'Queimada', 'Só sujeira', 'Melhoria do solo'], c: 1 },
    { q: 'Perto de hospital, o condutor deve:', a: ['Buzinar', 'Fazer silêncio e reduzir', 'Acelerar para sair logo', 'Ligar o som'], c: 1 },
    { q: 'Em espera longa, com o veículo parado:', a: ['Deixar o motor ligado', 'Desligar o motor', 'Acelerar em ponto morto', 'Ligar o farol alto'], c: 1 },
  ],
},
];
