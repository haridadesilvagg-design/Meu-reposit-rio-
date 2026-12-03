// Páginas dos bônus. O Bônus 01 também é o app em simulado/ (esta página apresenta o app).
module.exports = { paginas: [
{
  n: 1, titulo: 'Simulado Estilo Prova Real', resumo: '30 questões · 40 minutos · gabarito comentado',
  paginas: [
    { titulo: 'Simulado Estilo Prova Real', sub: 'Simule o dia da prova antes do dia da prova.', secoes: [
      { titulo: 'A tela da prova', nota: '(cronômetro e cartão-resposta)', img: '../img/sim-01.png', alt: 'Tela do simulado',
        lado: ['REGRA RÁPIDA', '**30 questões**, **40 minutos**, aprovação com **21 acertos**.'] },
      { titulo: 'O gabarito', nota: '(comentado, no fim)', img: '../img/sim-04.png', alt: 'Gabarito comentado',
        lado: ['ATENÇÃO', 'As questões são **sorteadas** a cada vez. Dois simulados **nunca são iguais**.'] },
      { titulo: 'Como funciona', nota: '(igual ao dia da prova)', lista: [
        ['30 questões sorteadas', 'das 8 disciplinas, na proporção da prova'],
        ['40 minutos no relógio', 'e o resultado só aparece no fim'],
        ['Histórico dos seus simulados', 'melhor nota, média e evolução'],
      ], lado: ['PEGADINHA', 'Errou? O gabarito diz **qual mapa reler**. Revise só esse, **não tudo de novo**.'] },
    ]},
  ],
},
{
  n: 2, titulo: 'Placas que Mais Confundem', resumo: '6 páginas · placas oficiais',
  paginas: [
    { titulo: 'Placas que Mais Confundem', sub: 'As parecidas lado a lado — e o detalhe que diferencia uma da outra.', secoes: [
      { titulo: 'Círculo × losango', nota: '(proibir não é avisar)', par: [
        { i: 'placa:proib:bike', t: 'Proibido bicicleta', d: 'proíbe: desrespeitar é infração' },
        { i: 'placa:adv:bike', t: 'Ciclistas', d: 'só avisa: pode haver ciclistas' },
      ], lado: ['REGRA RÁPIDA', '**Círculo** = manda. **Losango** = avisa. **Retângulo** = informa.'] },
      { titulo: 'Escolar × pedestres', nota: '(quase iguais)', par: [
        { i: 'placa:adv:school', t: 'Área escolar', d: 'há escola por perto' },
        { i: 'placa:adv:walk', t: 'Pedestres', d: 'travessia de pedestres adiante' },
      ], lado: ['ATENÇÃO', 'A de **regulamentação** vale **daquele ponto em diante**. A de advertência avisa o que vem.'] },
      { titulo: 'As duas exceções', nota: '(fogem do círculo)', par: [
        { i: 'placa:pare', t: 'PARE', d: 'parar sempre, antes de cruzar' },
        { i: 'placa:pref', t: 'Dê a preferência', d: 'ceder, sem parar sempre' },
      ], lado: ['PEGADINHA', 'A prova troca **"proíbe"** por **"adverte"**. Olhe a **forma** antes do desenho.'] },
    ]},
    { titulo: 'Proibir × obrigar', sub: 'O mesmo desenho, com ou sem a faixa vermelha.', secoes: [
      { titulo: 'Pedestres', nota: '(a faixa muda tudo)', par: [
        { i: 'placa:proib:walk', t: 'Proibido pedestres', d: 'pedestre não pode transitar ali' },
        { i: 'placa:obrig:walk', t: 'Pedestre, ande por este lado', d: 'regulamenta por onde o pedestre anda' },
      ], lado: ['REGRA RÁPIDA', '**Com faixa vermelha** = proíbe. **Sem faixa** = obriga ou regulamenta.'] },
      { titulo: 'Bicicletas', nota: '(dois extremos)', par: [
        { i: 'placa:proib:bike', t: 'Proibido bicicletas', d: 'ciclista não pode circular' },
        { i: 'placa:obrig:bike', t: 'Circulação exclusiva', d: 'só bicicletas naquele espaço' },
      ], lado: ['ATENÇÃO', 'Bicicleta no **círculo sem faixa** reserva o espaço para o ciclista. Carro não entra.'] },
      { titulo: 'Setas', nota: '(virar ou não virar)', par: [
        { i: 'placa:proib:arrow-right', t: 'Proibido virar à direita', d: 'a conversão é proibida' },
        { i: 'placa:obrig:arrow-right', t: 'Vire à direita', d: 'a conversão é obrigatória' },
      ], lado: ['PEGADINHA', 'As duas têm a **mesma seta**. Só a **faixa vermelha** diz se proíbe ou obriga.'] },
    ]},
    { titulo: 'Parar e estacionar', sub: 'Uma barra, um X ou nenhuma: três regras diferentes.', secoes: [
      { titulo: 'Barra × X', nota: '(estacionar não é parar)', par: [
        { i: 'placa:proibtxt:E', t: 'Proibido estacionar', d: 'pode parar para embarque rápido' },
        { i: 'placa:proibx:E', t: 'Proibido parar e estacionar', d: 'nem parar pode' },
      ], lado: ['REGRA RÁPIDA', '**Uma barra**: não estaciona. **Um X**: não para nem estaciona.'] },
      { titulo: 'Com barra × sem barra', nota: '(o E sozinho)', par: [
        { i: 'placa:reg:E', t: 'Pode estacionar', d: 'nas condições da placa adicional' },
        { i: 'placa:proibtxt:E', t: 'Proibido estacionar', d: 'não pode estacionar' },
      ], lado: ['ATENÇÃO', 'O **E sem barra** permite estacionar, mas a **placa adicional** diz horário e quem pode.'] },
      { titulo: 'Sentido duplo', nota: '(mesmo desenho, formas diferentes)', par: [
        { i: 'placa:obrig:arrows-up-down', t: 'Duplo sentido', d: 'regulamenta: a via tem mão dupla' },
        { i: 'placa:adv:arrows-up-down', t: 'Sentido duplo', d: 'avisa: a mão dupla começa adiante' },
      ], lado: ['PEGADINHA', 'O desenho é o mesmo. **Círculo regulamenta**, **losango adverte**.'] },
    ]},
    { titulo: 'As cores que mudam tudo', sub: 'A cor de fundo diz o tipo de placa antes do desenho.', secoes: [
      { titulo: 'Amarela × laranja', nota: '(advertência × obra)', par: [
        { i: 'placa:adv:alert-triangle', t: 'Advertência', d: 'amarela: perigo permanente na via' },
        { i: 'placa:obra:barrier-block', t: 'Obras', d: 'laranja: situação temporária' },
      ], lado: ['REGRA RÁPIDA', '**Amarela** avisa um perigo da via. **Laranja** avisa uma **obra**, que é temporária.'] },
      { titulo: 'Verde × azul', nota: '(indicação × serviço)', par: [
        { i: 'placa:ind:CENTRO', t: 'Indicação', d: 'verde: destino, direção e distância' },
        { i: 'placa:serv:gas-station', t: 'Serviço auxiliar', d: 'azul: o que há ali (posto, hospital)' },
      ], lado: ['ATENÇÃO', 'Placa **azul** de serviço mostra **posto, hospital, telefone**. Verde orienta o **caminho**.'] },
      { titulo: 'Semáforo × PARE à frente', nota: '(dois avisos de parada)', par: [
        { i: 'placa:adv:traffic-lights', t: 'Semáforo à frente', d: 'avisa que há semáforo adiante' },
        { i: 'placa:adv:hand-stop', t: 'Parada obrigatória à frente', d: 'avisa que vem um PARE' },
      ], lado: ['PEGADINHA', 'As duas são **advertência**. Nenhuma manda parar ali: avisam o que vem **adiante**.'] },
    ]},
    { titulo: 'Limites e medidas', sub: 'Números no círculo: a seta mostra o que está limitado.', secoes: [
      { titulo: 'Altura × largura', nota: '(olhe as setas)', par: [
        { i: 'placa:altura:3,5 m', t: 'Altura máxima', d: 'setas em cima e embaixo' },
        { i: 'placa:largura:2,5 m', t: 'Largura máxima', d: 'setas nas laterais' },
      ], lado: ['REGRA RÁPIDA', 'Seta **vertical** = altura. Seta **horizontal** = largura.'] },
      { titulo: 'Velocidade', nota: '(a placa manda)', par: [
        { i: 'placa:vel:60', t: 'Velocidade máxima', d: 'vale a partir da placa' },
        { i: 'placa:vel:40', t: 'Nova placa', d: 'o limite muda quando outra placa aparece' },
      ], lado: ['ATENÇÃO', 'Sem placa, valem os limites do **art. 61** do CTB para o tipo de via.'] },
      { titulo: 'O que vale mais', nota: '(ordem de prevalência)', lista: [
        ['Ordens do agente', 'valem mais que tudo'],
        ['Semáforo', 'vale mais que a placa'],
        ['Placa', 'vale mais que as regras gerais do CTB'],
      ], marca: 'ok', lado: ['PEGADINHA', 'Agente mandou seguir com o **sinal vermelho**? **Siga o agente**.'] },
    ]},
    { titulo: 'Revisão relâmpago', sub: 'O resumo das placas para ler na véspera.', secoes: [
      { titulo: 'As formas', nota: '(decore)', lista: [
        ['Círculo com borda vermelha', 'regulamentação: manda ou proíbe'],
        ['Losango amarelo', 'advertência: avisa perigo'],
        ['Retângulo', 'indicação, serviço e educativas'],
      ], lado: ['REGRA RÁPIDA', 'Forma primeiro, desenho depois. A forma já elimina metade das alternativas.'] },
      { titulo: 'As exceções', nota: '(fogem da regra)', lista: [
        ['PARE é octógono', 'regulamentação com forma própria'],
        ['Dê a preferência é triângulo', 'de ponta para baixo'],
        ['Laranja é obra', 'advertência temporária'],
      ], lado: ['ATENÇÃO', 'PARE e Dê a preferência são de **regulamentação**, mesmo sem ser círculo.'] },
      { titulo: 'As trocas da prova', nota: '(onde mais se erra)', lista: [
        ['"Proíbe" no lugar de "adverte"', 'confira a forma'],
        ['Barra no lugar de X', 'estacionar × parar'],
        ['Altura no lugar de largura', 'confira as setas'],
      ], marca: 'x', lado: ['PEGADINHA', 'Na dúvida entre duas, procure o **detalhe**: barra, X, seta ou cor.'] },
    ]},
  ],
},
{
  n: 3, titulo: 'Plano de Revisão de 7 Dias', resumo: '3 páginas',
  paginas: [
    { titulo: 'Plano de Revisão de 7 Dias', sub: 'Os 50 mapas divididos por disciplina, do mais cobrado ao fechamento.', secoes: [
      { titulo: 'Dias 1 a 3', nota: '(a base e o que mais cai)', dias: [
        ['1', 'Legislação', 'Mapas 01 a 08'],
        ['2', 'Legislação e Sinalização', 'Mapas 09 a 16'],
        ['3', 'Sinalização e Infrações', 'Mapas 17 a 23'],
      ], lado: ['COMO USAR', '**Um dia = uma sentada só.** Leia o mapa inteiro, sem pular a caixa vermelha.'] },
      { titulo: 'Dias 4 a 6', nota: '(direção, socorro e veículo)', dias: [
        ['4', 'Condução Segura', 'Mapas 24 a 31'],
        ['5', 'Álcool, Socorros e Meio Ambiente', 'Mapas 32 a 39'],
        ['6', 'Meio Ambiente e O Veículo', 'Mapas 40 a 47'],
      ], lado: ['A ROTINA', 'Depois de cada mapa, responda as **miniquestões** dele. Errou? Releia **só aquele bloco**.'] },
      { titulo: 'Dia 7: véspera', nota: '(leve de propósito)', dias: [
        ['7', 'Convívio Social', 'Mapas 48 a 50'],
        ['✓', 'Releia só as caixas vermelhas', 'as pegadinhas dos 50 mapas'],
        ['✓', 'Faça o Simulado', 'e revise só o que errar'],
      ], lado: ['SE ATRASAR', 'Não pule dia: **junte com o seguinte**. Perder a sequência é pior que ler corrido.'] },
    ]},
    { titulo: 'O método de cada mapa', sub: 'A mesma ordem em todos os 50, em cerca de 15 minutos.', secoes: [
      { titulo: 'Ler', nota: '(de cima para baixo)', lista: [
        ['Título e subtítulo', 'o tema e o artigo do CTB'],
        ['Os 3 blocos', 'cada linha tem a palavra-chave na etiqueta'],
        ['As 3 caixas', 'regra rápida, atenção e pegadinha'],
      ], lado: ['COMO USAR', 'Leia a **etiqueta** de cada linha em voz alta. É a palavra que a prova cobra.'] },
      { titulo: 'Testar', nota: '(sem olhar o mapa)', lista: [
        ['Miniquestões', 'responda as 6 do rodapé'],
        ['Errou uma', 'volte ao bloco que fala dela'],
        ['Acertou todas', 'marque o mapa como feito'],
      ], lado: ['A ROTINA', 'No celular, o mapa fica **marcado** na área do aluno depois que você responde.'] },
      { titulo: 'Fixar', nota: '(no dia seguinte)', lista: [
        ['Releia a caixa vermelha', 'do dia anterior, antes de começar'],
        ['Explique em voz alta', 'uma regra de cada mapa'],
        ['Anote a dúvida', 'para conferir no simulado'],
      ], lado: ['SE ATRASAR', 'Sem tempo? Leia **só as três caixas** do mapa. É o resumo dele.'] },
    ]},
    { titulo: 'Controle da semana', sub: 'Marque cada dia concluído.', secoes: [
      { titulo: 'Primeira metade', nota: '(marque ao terminar)', dias: [
        ['1', 'Legislação', '☐ mapas 01 a 08   ☐ miniquestões'],
        ['2', 'Legislação e Sinalização', '☐ mapas 09 a 16   ☐ miniquestões'],
        ['3', 'Sinalização e Infrações', '☐ mapas 17 a 23   ☐ miniquestões'],
      ], lado: ['COMO USAR', 'Imprima esta página ou anote no caderno. Ver o avanço ajuda a não parar.'] },
      { titulo: 'Segunda metade', nota: '(marque ao terminar)', dias: [
        ['4', 'Condução Segura', '☐ mapas 24 a 31   ☐ miniquestões'],
        ['5', 'Álcool, Socorros e Meio Ambiente', '☐ mapas 32 a 39   ☐ miniquestões'],
        ['6', 'Meio Ambiente e O Veículo', '☐ mapas 40 a 47   ☐ miniquestões'],
      ], lado: ['A ROTINA', 'Mesmo horário todos os dias. A sequência pesa mais que a duração.'] },
      { titulo: 'Véspera', nota: '(o fechamento)', dias: [
        ['7', 'Convívio Social', '☐ mapas 48 a 50'],
        ['✓', 'Caixas vermelhas', '☐ as pegadinhas dos 50 mapas'],
        ['✓', 'Simulado', '☐ nota: ____ de 30'],
      ], lado: ['SE ATRASAR', 'Abaixo de **21** no simulado? Releia os mapas que o gabarito indicou e refaça.'] },
    ]},
  ],
},
{
  n: 4, titulo: 'Checklist do Dia da Prova', resumo: '2 páginas',
  paginas: [
    { titulo: 'Checklist do Dia da Prova', sub: 'O que levar, como chegar e como ler cada pergunta até o fim.', secoes: [
      { titulo: 'Antes de sair de casa', nota: '(o que vai na mão)', lista: [
        ['Documento de identidade original', 'ou equivalente, conforme o processo'],
        ['CPF', 'obrigatório desde a Res. Contran 789/2020'],
        ['Comprovante do agendamento', 'impresso ou no celular'],
      ], lado: ['REGRA RÁPIDA', 'Chegar cedo, documento na mão e ler a pergunta inteira. Só isso já evita erro bobo.'] },
      { titulo: 'Ler o enunciado', nota: '(a pergunta vem antes das respostas)', lista: [
        ['Leia até o ponto final', 'antes de olhar as alternativas'],
        ['Responda mentalmente', 'e só depois procure a parecida'],
        ['Sublinhe a palavra-chave', 'mentalmente ou no rascunho, se permitido'],
      ], lado: ['ATENÇÃO', 'A prova cobre **todo o conteúdo** do curso. Não há matéria "que não cai".'] },
      { titulo: 'As palavras-chave', nota: '(leia devagar quando aparecerem)', lista: [
        ['INCORRETA / NÃO / EXCETO', 'pergunta invertida: procure a errada'],
        ['SEMPRE / NUNCA / TODO', 'absolutas: regra de trânsito quase sempre tem exceção'],
        ['DEVE × PODE', 'obrigação e permissão não são a mesma coisa'],
      ], marca: 'x', lado: ['PEGADINHA', 'Um enunciado com **"EXCETO"** derruba quem lê rápido.'] },
    ]},
    { titulo: 'Na hora da prova', sub: 'O tempo, a ordem das questões e a revisão final.', secoes: [
      { titulo: 'O tempo', nota: '(sem pressa e sem sobra)', lista: [
        ['Confira o tempo no agendamento', 'o tempo e as regras variam por Detran'],
        ['Divida pelo número de questões', 'para saber o ritmo'],
        ['Travou?', 'marque a melhor opção e siga'],
      ], lado: ['REGRA RÁPIDA', 'Não gaste o tempo de três questões em uma. A difícil fica para o fim.'] },
      { titulo: 'A ordem', nota: '(a fácil primeiro)', lista: [
        ['Primeira volta', 'responda as que você sabe'],
        ['Segunda volta', 'volte nas que deixou em dúvida'],
        ['Última volta', 'nada em branco, em branco é erro'],
      ], lado: ['ATENÇÃO', 'Questão **em branco** conta como **erro**. Chute consciente: elimine as absurdas antes.'] },
      { titulo: 'Antes de entregar', nota: '(a revisão final)', lista: [
        ['Confira se marcou todas', 'nenhuma questão pulada'],
        ['Releia as invertidas', 'EXCETO, NÃO, INCORRETA'],
        ['Só troque com motivo', 'quando achar o erro no raciocínio'],
      ], marca: 'ok', lado: ['PEGADINHA', 'Mudar a resposta só por **insegurança** é chutar duas vezes. Troque quando achar o **erro**.'] },
    ]},
  ],
},
]};
