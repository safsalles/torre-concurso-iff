// Bíblia: entradas de leitura por assunto (gestão, cargo 402). Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Lei conferida no planalto.gov.br em 22/12/2026; doutrina escrita de memória, pelo consenso dos manuais.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'ges-swot': {
      fichas: ['ges-swot'],
      titulo: 'Planejamento estratégico e análise SWOT',
      edital: 'Específicas 402, item 7: Planejamento e administração estratégicos.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Chiavenato, Maximiano, Djalma Oliveira), escrita de memória em 2026-12-22',
      naProva: 'Separar o que é de dentro e o que é de fora; trocar missão por visão; trocar os níveis e as posturas.',
      antes: [
        'Uma verba federal nova para laboratórios é um ponto forte do campus?',
        '"Formar técnicos para a região" diz onde o instituto quer chegar ou por que ele existe?',
      ],
      ideia: 'Planejar estrategicamente é decidir **quem somos, onde estamos e aonde vamos**, olhando para dentro (o que controlamos) e para fora (o que só podemos aproveitar ou enfrentar).',
      esquema: L(
        'Identidade: missão, visão, valores',
        '  └─ Diagnóstico (SWOT)',
        '        ├─ dentro: forças e fraquezas',
        '        └─ fora: oportunidades e ameaças',
        '             └─ Objetivos e estratégias',
        '                   └─ Planos: estratégico ► tático ► operacional',
        '                         └─ Acompanhar, controlar, revisar'),
      termos: [
        ['Estratégia', 'o caminho escolhido para chegar ao objetivo, sabendo que o dinheiro e a gente são limitados.'],
        ['Ambiente interno', 'o que está dentro da organização e ela pode mudar: equipe, processos, estrutura.'],
        ['Ambiente externo', 'o que está fora e ela não controla: lei, economia, outras escolas, governo federal.'],
        ['SWOT (ou FOFA)', 'quadro com forças, oportunidades, fraquezas e ameaças.'],
        ['Cenário', 'descrição de um futuro possível, usada para se preparar. Não é previsão.'],
        ['Governabilidade', 'o quanto quem planeja consegue mandar naquilo.'],
      ],
      secoes: [
        {
          id: 'identidade', titulo: '1. Missão, visão e valores',
          texto: L(
            'Antes de analisar o ambiente, a organização diz quem é. São três declarações que a banca mistura:'),
          quadro: {
            cab: ['', 'Pergunta', 'Sinal no enunciado', 'Exemplo'],
            linhas: [
              ['**Missão**', 'Por que existimos?', 'verbo no presente, razão de ser', '"ofertar educação profissional pública"'],
              ['**Visão**', 'Aonde queremos chegar?', 'futuro desejado, "ser", "até tal ano"', '"ser reconhecido pela pesquisa aplicada até 2035"'],
              ['**Valores**', 'Como agimos?', 'princípios de conduta', '"ética, inclusão, transparência"'],
            ],
          },
          pare: {
            p: 'O conselho aprovou: "respeito à diversidade e zelo com o dinheiro público". É missão, visão ou valor?',
            r: 'Valores: são princípios que orientam a conduta, não a razão de existir nem o destino.',
          },
        },
        {
          id: 'swot', titulo: '2. SWOT: dentro ou fora, ajuda ou atrapalha',
          texto: L(
            'Faça **duas perguntas**, nesta ordem. Primeira: a organização controla isso? Sim = interno. Não = externo. Segunda: ajuda ou atrapalha?',
            'A armadilha: chamar de força uma coisa boa que vem de fora (é oportunidade) e de ameaça um problema da própria casa (é fraqueza).',
            'O mesmo fato pode mudar de quadrante conforme quem analisa: uma decisão da reitoria é externa para uma coordenação e interna para o instituto inteiro.'),
          quadro: {
            cab: ['', 'Ajuda', 'Atrapalha'],
            linhas: [
              ['**Interno** (controla)', 'Força: equipe experiente', 'Fraqueza: sistema de matrícula falho'],
              ['**Externo** (não controla)', 'Oportunidade: edital de fomento', 'Ameaça: queda do número de jovens na região'],
            ],
          },
          pare: {
            p: 'A biblioteca do campus tem acervo desatualizado. A prefeitura anunciou transporte escolar até o campus. Classifique os dois.',
            r: 'Acervo velho é fraqueza (interno, atrapalha). Transporte da prefeitura é oportunidade (externo, ajuda).',
          },
        },
        {
          id: 'posturas', titulo: '3. Do diagnóstico à postura, e os cenários',
          texto: L(
            'Cruzando o que predomina por dentro com o que predomina por fora, Djalma Oliveira propõe quatro **posturas estratégicas**.',
            'Outros autores chamam os cruzamentos pelas letras (FO, FA, WO, WT: a matriz TOWS), mas a lógica é a mesma.',
            '**Cenários** são narrativas de futuros possíveis (por exemplo: orçamento estável, em queda ou em alta). Servem para preparar respostas antes, sem pretensão de adivinhar.'),
          quadro: {
            cab: ['Por dentro + por fora', 'Postura', 'Ideia'],
            linhas: [
              ['Fraquezas + ameaças', 'Sobrevivência', 'cortar perdas, resistir'],
              ['Forças + ameaças', 'Manutenção', 'usar a força para segurar a posição'],
              ['Fraquezas + oportunidades', 'Crescimento', 'aproveitar a chance e corrigir a falha'],
              ['Forças + oportunidades', 'Desenvolvimento', 'expandir'],
            ],
          },
          pare: {
            p: 'Um campus tem poucos docentes e salas precárias, mas surgiu programa federal que paga obras. Qual postura?',
            r: 'Crescimento: predominam fraquezas, e o ambiente traz oportunidade.',
          },
        },
        {
          id: 'niveis', titulo: '4. Três níveis, plano e revisão',
          texto: L(
            'O plano geral é **desdobrado** (quebrado em planos menores, um dentro do outro). Cada nível tem alcance e prazo próprios.',
            'Os prazos são relativos: "longo" costuma ser de vários anos, "curto" de até um ano.',
            'Planejamento é **contínuo**: depois de executar, mede-se, compara-se com a meta e corrige-se. Se o ambiente muda, o plano muda. Plano não é documento intocável.',
            'No Instituto Federal, o documento de planejamento de médio e longo prazo é o PDI (Plano de Desenvolvimento Institucional).'),
          quadro: {
            cab: ['Nível', 'Alcance', 'Prazo', 'Quem'],
            linhas: [
              ['**Estratégico**', 'a organização toda', 'longo', 'alta administração'],
              ['**Tático**', 'uma área (pessoas, ensino)', 'médio', 'chefias intermediárias'],
              ['**Operacional**', 'tarefas e rotinas', 'curto', 'quem executa'],
            ],
          },
          pare: {
            p: 'A escala semanal de limpeza dos laboratórios é plano de qual nível?',
            r: 'Operacional: trata de tarefa de um setor, no curto prazo.',
          },
        },
      ],
      vizinho: 'A **matriz GUT** não faz diagnóstico: ela ordena problemas, multiplicando Gravidade, Urgência e Tendência. O **BSC** vem depois, para medir a execução da estratégia.',
      caso: {
        titulo: 'O campus vai rever o plano de cinco anos',
        passos: [
          'A direção relembra a missão e redige a visão: ser referência regional em manutenção industrial.',
          'A equipe lista fatos: técnicos dedicados, evasão alta, indústria contratando, risco de corte de recursos.',
          'Separa por controle: dedicação e evasão são internos; contratação e corte são externos.',
          'Armadilha: alguém põe "indústria contratando" como força. É bom, mas vem de fora: oportunidade.',
          'Cruza: a força (técnicos) aproveita a oportunidade (oferta de cursos com as empresas).',
          'A pró-reitoria traduz em plano tático de ensino, e cada curso monta suas tarefas do semestre.',
          'A cada semestre, compara o indicador com a meta e ajusta.',
        ],
      },
      banca: [
        ['Força ↔ oportunidade', 'as duas ajudam; só a força é interna.'],
        ['Fraqueza ↔ ameaça', 'as duas atrapalham; só a ameaça é externa.'],
        ['Missão ↔ visão', 'razão de existir hoje × futuro desejado.'],
        ['Tático ↔ operacional', 'área, médio prazo × tarefa, curto prazo.'],
        ['"Cenários preveem o futuro"', 'falso: descrevem futuros possíveis.'],
        ['Manutenção ↔ desenvolvimento', 'com ameaça fora, não se fala em desenvolvimento.'],
      ],
      macete: 'Primeiro pergunte **"eu mando nisso?"**; só depois "é bom ou ruim?".',
      checagem: [
        { tipo: 'escolha', p: 'Uma nova lei federal reduz o repasse a institutos. Para um campus, isso é:', alts: ['ameaça', 'fraqueza', 'força', 'oportunidade'], porque: 'O campus não controla a lei (externo) e ela prejudica: ameaça. Fraqueza seria problema da própria casa.', secao: 'swot' },
        { tipo: 'vf', p: 'A visão descreve a razão de existir da organização no presente.', certa: false, porque: 'Razão de existir é a missão. Visão é o futuro que se deseja alcançar.', secao: 'identidade' },
        { tipo: 'completar', p: 'Predominam forças internas e ameaças externas: a postura indicada é a de ______.', alts: ['manutenção', 'sobrevivência', 'crescimento', 'desenvolvimento'], porque: 'Forte por dentro e pressionado de fora: usa-se a força para manter a posição.', secao: 'posturas' },
        { tipo: 'vf', p: 'Um cenário é a previsão exata do que ocorrerá no período do plano.', certa: false, porque: 'Cenário é um futuro possível, construído para preparar respostas, e não uma certeza.', secao: 'posturas' },
        { tipo: 'escolha', p: 'O plano de capacitação da área de gestão de pessoas, para os próximos anos, dentro do plano geral, é:', alts: ['tático', 'estratégico', 'operacional', 'uma declaração de visão'], porque: 'Trata de uma área específica e traduz o plano geral: é o nível do meio.', secao: 'niveis' },
        { tipo: 'escolha', p: 'É fator interno na análise SWOT:', alts: ['processo de compras demorado do próprio campus', 'alta do dólar que encarece equipamentos', 'abertura de um curso concorrente na cidade', 'programa federal que distribui computadores'], porque: 'O processo é da própria organização, que pode mudá-lo. Os demais vêm do ambiente externo.', secao: 'swot' },
      ],
      mapa: {
        'ges-swot-1': 'swot', 'ges-swot-2': 'swot', 'ges-swot-3': 'identidade', 'ges-swot-4': 'niveis',
        'ges-swot-n1': 'posturas', 'ges-swot-n2': 'posturas', 'ges-swot-n3': 'niveis', 'ges-swot-n4': 'swot',
      },
      ligacoes: ['ges-bsc', 'ges-pes', 'ges-apo'],
    },
    'ges-pes': {
      fichas: ['ges-pes'],
      titulo: 'Planejamento Estratégico Situacional (PES)',
      edital: 'Específicas 402, item 9 (Planejamento estratégico governamental e metodologias de diagnósticos e planejamento de situações) e item 19 (Planejamento Estratégico).',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Carlos Matus), escrita de memória em 2026-12-22',
      naProva: 'Reconhecer o momento pelo caso e diferenciar o PES do planejamento tradicional.',
      antes: [
        'Um plano de governo tecnicamente perfeito pode fracassar. Por quê?',
        'Quem planeja está fora ou dentro do problema que quer resolver?',
      ],
      ideia: 'O PES, do economista chileno **Carlos Matus**, é um modo de planejar que assume que **não se governa sozinho**: há outros atores, com interesses e poder próprios, e o futuro é incerto.',
      esquema: L(
        'Problema',
        '  └─ 1. Explicativo      por que acontece?',
        '  └─ 2. Normativo        como deve ser?',
        '  └─ 3. Estratégico      dá para fazer? com quem?',
        '  └─ 4. Tático-operacional   fazer, medir, corrigir',
        '(os momentos vão e voltam)'),
      termos: [
        ['Ator social', 'pessoa ou grupo organizado que tem interesse no problema e algum poder para agir.'],
        ['Situação', 'a realidade vista e explicada por quem age nela. Outro ator a explica de outro jeito.'],
        ['Nó crítico', 'causa do problema sobre a qual dá para agir e que, atacada, muda muito o resultado.'],
        ['Operação', 'conjunto de ações do plano para atacar um nó crítico.'],
        ['Viabilidade', 'se há poder, dinheiro e conhecimento para pôr a operação em pé.'],
        ['Momento', 'no PES, uma forma de olhar o plano em certa hora. Não é etapa que se fecha.'],
      ],
      secoes: [
        {
          id: 'critica', titulo: '1. Contra o planejamento tradicional',
          texto: L(
            'Matus critica o planejamento **normativo** tradicional (que parte de como as coisas deveriam ser e manda executar): um técnico faz o diagnóstico "certo" e supõe que todos obedecerão.',
            'No PES, o planejador é **um dos jogadores**. Os outros também planejam, apoiam ou sabotam.'),
          quadro: {
            cab: ['', 'Tradicional', 'PES'],
            linhas: [
              ['Quem planeja', 'um ator, de fora', 'um ator entre vários, de dentro'],
              ['Diagnóstico', 'único e "objetivo"', 'cada ator tem sua explicação'],
              ['Futuro', 'previsível', 'incerto: o plano é uma **aposta**'],
              ['Política', 'fica fora do plano', 'entra no plano'],
            ],
          },
          pare: {
            p: 'O relatório técnico provou que o novo horário é melhor, mas os alunos e o sindicato o derrubaram. O que faltou, na visão de Matus?',
            r: 'Considerar os outros atores, seus interesses e poder, e construir viabilidade.',
          },
        },
        {
          id: 'momentos', titulo: '2. Os quatro momentos',
          texto: L(
            'São chamados **momentos**, e não etapas, porque se repetem e se misturam: durante a execução, pode-se voltar a explicar o problema.',
            'Para achar o momento num caso, procure o **verbo** e a pergunta que a equipe está fazendo.'),
          quadro: {
            cab: ['Momento', 'Pergunta', 'O que se faz'],
            linhas: [
              ['**Explicativo**', 'o que é e por que acontece?', 'escolher o problema, mapear causas, achar nós críticos'],
              ['**Normativo**', 'como **deve ser**?', 'definir a situação desejada e desenhar operações'],
              ['**Estratégico**', 'o que **pode ser** feito?', 'analisar viabilidade, apoios, opositores, negociação'],
              ['**Tático-operacional**', 'o que **fazer** agora?', 'executar, acompanhar, corrigir'],
            ],
          },
          pare: {
            p: 'A comissão escreve que, em dois anos, toda sala terá internet estável e lista as obras necessárias. Em que momento está?',
            r: 'Normativo: define a situação desejada e as operações.',
          },
        },
        {
          id: 'triangulo', titulo: '3. Triângulo de governo',
          texto: L(
            'Para Matus, governar articula três coisas que dependem umas das outras. A banca troca uma definição pela outra.',
            '**Projeto de governo** é a proposta: o que se quer mudar. **Governabilidade** é a relação entre o que o ator controla e o que não controla. **Capacidade de governo** é a perícia para conduzir: experiência, métodos, liderança.',
            'Um bom projeto com pouca capacidade se perde na execução. Muita capacidade com pouca governabilidade esbarra em quem decide de fora.'),
          quadro: {
            cab: ['Vértice', 'Pergunta'],
            linhas: [
              ['Projeto de governo', 'o que queremos fazer?'],
              ['Governabilidade', 'quanto controlamos?'],
              ['Capacidade de governo', 'sabemos conduzir?'],
            ],
          },
          pare: {
            p: 'O campus sabe o que quer, mas ninguém na equipe sabe gerir obra. Qual vértice está fraco?',
            r: 'A capacidade de governo: falta conhecimento e método para conduzir.',
          },
        },
      ],
      vizinho: 'A **SWOT** separa o que é de dentro e o que é de fora; o PES pergunta **quem** são os atores e o que controlam. No triângulo de **Moore** (valor, apoio, capacidade), o foco é o valor público.',
      caso: {
        titulo: 'Filas no restaurante estudantil',
        passos: [
          'A equipe define o problema: fila de 40 minutos no almoço, com alunos perdendo a primeira aula da tarde.',
          'Explica: intervalo igual para todos os cursos, um só caixa e cardápio lento de servir.',
          'Aponta o nó crítico: o intervalo único, que junta todos no mesmo horário.',
          'Desenha a operação: escalonar os intervalos, com meta de fila de até 15 minutos.',
          'Armadilha: achar que basta a portaria. Coordenadores e professores podem não querer mudar a grade.',
          'Examina a viabilidade: quem decide o horário, quem perde com a mudança e o que negociar.',
          'Implanta em um bloco de cursos, mede a fila toda semana e revisa a explicação se ela não cair.',
        ],
      },
      banca: [
        ['Normativo ↔ estratégico', '"como deve ser" × "dá para fazer, e com quem".'],
        ['Explicativo ↔ diagnóstico único', 'no PES há várias explicações, uma por ator.'],
        ['Momentos ↔ etapas', '"sequência rígida" é frase falsa.'],
        ['Governabilidade ↔ capacidade', 'o que controlo × o que sei conduzir.'],
        ['Matus ↔ Kaplan, Porter, Ansoff', 'PES é de Matus; os outros são do mundo das empresas.'],
      ],
      macete: 'Explicar, desejar, viabilizar, agir: **por quê? o quê? dá? faça.**',
      checagem: [
        { tipo: 'escolha', p: 'A equipe levanta quem pode barrar cada ação e o que negociar. No PES, é o momento:', alts: ['estratégico', 'explicativo', 'normativo', 'tático-operacional'], porque: 'Ver apoios, opositores e recursos é analisar a viabilidade: momento estratégico.', secao: 'momentos' },
        { tipo: 'vf', p: 'No PES, cada momento só começa depois que o anterior é encerrado.', certa: false, porque: 'Os momentos se repetem e se combinam, sem ordem rígida.', secao: 'momentos' },
        { tipo: 'completar', p: 'No triângulo de governo, a relação entre o que o ator controla e o que não controla é a ______.', alts: ['governabilidade', 'capacidade de governo', 'viabilidade técnica', 'aposta'], porque: 'Governabilidade mede o controle. Capacidade de governo é a perícia para conduzir.', secao: 'triangulo' },
        { tipo: 'vf', p: 'Para Matus, quem planeja observa a realidade de fora, como um técnico neutro.', certa: false, porque: 'O planejador é um ator dentro da situação, e há outros que também planejam.', secao: 'critica' },
        { tipo: 'escolha', p: 'A causa sobre a qual se pode agir e que mais muda o problema chama-se:', alts: ['nó crítico', 'vértice de governo', 'cenário', 'meta operacional'], porque: 'Nó crítico é o ponto de ataque do plano; sobre cada um se desenha uma operação.', secao: 'momentos' },
        { tipo: 'escolha', p: 'Uma frase coerente com o PES é:', alts: ['o plano é uma aposta que se revê conforme os outros agem', 'o bom diagnóstico garante o resultado previsto', 'a política deve ser retirada do plano técnico', 'quem planeja controla todas as variáveis'], porque: 'Há incerteza e outros atores, por isso o plano é revisto o tempo todo.', secao: 'critica' },
      ],
      mapa: {
        'ges-pes-1': 'critica', 'ges-pes-2': 'momentos', 'ges-pes-3': 'critica', 'ges-pes-4': 'momentos',
        'ges-pes-n1': 'triangulo', 'ges-pes-n2': 'momentos', 'ges-pes-n3': 'critica', 'ges-pes-n4': 'momentos',
      },
      ligacoes: ['ges-swot', 'ges-estrategica-publica', 'ges-governamental'],
    },
    'ges-apo': {
      fichas: ['ges-apo'],
      titulo: 'Administração por objetivos (APO)',
      edital: 'Específicas 402, item 6: Administração Geral e Administração Pública. Administração por objetivos.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 6,
      conferido: 'doutrina (Drucker, Chiavenato; critério SMART de uso corrente), escrita de memória em 2026-12-22',
      naProva: 'A marca é a meta combinada a dois; a banca troca por meta imposta ou por controle do modo de fazer.',
      antes: [
        'Se o chefe define sozinho uma meta clara e com prazo, isso é administração por objetivos?',
        'O que falta na meta "melhorar o ensino"?',
      ],
      ideia: 'Na APO, **chefia e subordinado definem juntos os objetivos**, e o desempenho é julgado pelo **resultado alcançado**, não pelo jeito de fazer. A referência clássica é Peter Drucker (1954).',
      esquema: L(
        'Objetivos da organização',
        '  └─ Objetivos de cada área (negociados)',
        '        └─ Objetivos de cada pessoa (negociados)',
        '              └─ Plano de ação ► executar ► revisar ► avaliar resultado',
        '                                        ▲______________________│'),
      termos: [
        ['Objetivo', 'o resultado que se quer alcançar.'],
        ['Meta', 'o objetivo com número e prazo.'],
        ['Desdobramento', 'quebrar o objetivo geral em objetivos menores, de cima até cada pessoa.'],
        ['Plano de ação', 'quem faz o quê, até quando e com que recurso.'],
        ['Autocontrole', 'a própria pessoa acompanha se está chegando à meta.'],
        ['SMART', 'sigla em inglês com cinco testes para saber se a meta está bem escrita.'],
      ],
      secoes: [
        {
          id: 'marca', titulo: '1. A marca: participação e resultado',
          texto: L(
            'Três peças caracterizam a APO:',
            '- objetivos **definidos em conjunto** por superior e subordinado;',
            '- foco no **resultado**, com mais liberdade sobre como chegar;',
            '- **acompanhamento periódico** e avaliação do que foi alcançado.',
            'Medir e ter prazo não bastam. Meta que só desce de cima é imposição, mesmo que seja numérica.',
            'A APO nasce na linha **neoclássica** (retoma a administração clássica com foco em resultado). Difere de Taylor, que estuda o movimento da tarefa, e da burocracia, que controla o cumprimento da regra.'),
          pare: {
            p: 'A chefe e o servidor do protocolo acertam juntos o tempo de resposta a atingir no semestre e marcam conversas mensais. É APO?',
            r: 'Sim: meta combinada, acompanhada e avaliada pelo resultado.',
          },
        },
        {
          id: 'ciclo', titulo: '2. O ciclo e o que ele traz de bom',
          texto: L(
            'O ciclo se repete: fixar objetivos, montar o plano de ação, executar, **revisar** de tempos em tempos e avaliar. O resultado alimenta os objetivos do próximo período.',
            'A revisão serve para **corrigir a rota** (rever plano, apoio ou a própria meta), e não para caçar culpados.',
            'Os objetivos das áreas devem ser **compatíveis entre si** e derivar dos gerais. Se o ensino quer abrir turmas e a administração quer cortar contratos de apoio, há conflito a resolver antes.',
            'Ganhos esperados: compromisso de quem executa, clareza sobre o que se espera, avaliação mais objetiva (sobre resultados, não sobre traços de personalidade) e autocontrole.'),
          pare: {
            p: 'No meio do ano, um corte de verba torna a meta impossível. O que a APO manda fazer na revisão?',
            r: 'Renegociar o plano ou a meta: acompanhamento existe para ajustar.',
          },
        },
        {
          id: 'smart', titulo: '3. Meta SMART',
          texto: L(
            'O critério SMART é usado junto com a APO, mas é posterior a Drucker. As letras variam um pouco entre autores; a versão mais cobrada é a do quadro.',
            'Teste rápido: a frase diz **quanto** e **até quando**? Se não, falta o M ou o T.'),
          quadro: {
            cab: ['Letra', 'Pede', 'Falha típica'],
            linhas: [
              ['Específica (S)', 'um alvo claro', '"melhorar o setor"'],
              ['Mensurável (M)', 'um número ou medida', '"atender muito melhor"'],
              ['Alcançável (A)', 'possível com o que se tem', 'zerar a evasão em um mês'],
              ['Relevante (R)', 'ligada aos objetivos da organização', 'contar clipes usados'],
              ['Temporal (T)', 'um prazo', '"assim que der"'],
            ],
          },
          pare: {
            p: '"Publicar 30 relatórios de estágio atrasados." Qual letra falta, com certeza?',
            r: 'O T: há número, mas não há prazo.',
          },
        },
        {
          id: 'criticas', titulo: '4. Limites e críticas',
          texto: L(
            'A banca também cobra o lado fraco:',
            '- valoriza demais o que é **fácil de contar** e esquece a qualidade;',
            '- puxa para o **curto prazo**;',
            '- pode virar **papelada** e ritual de formulários;',
            '- sem apoio da cúpula e sem participação real, vira **cobrança de metas impostas**.',
            'Nada disso elimina a hierarquia: a chefia continua existindo e participa do acordo. Nem cada um escolhe sozinho o que quiser.'),
          pare: {
            p: 'O campus passa a premiar só o número de atendimentos, e as respostas ficam apressadas e erradas. Que crítica isso ilustra?',
            r: 'Excesso de ênfase no que é quantificável, em prejuízo da qualidade.',
          },
        },
      ],
      vizinho: 'O **BSC** organiza objetivos em perspectivas ligadas por causa e efeito. A **gestão por resultados** leva a lógica ao setor público, com indicadores e contrato de desempenho.',
      caso: {
        titulo: 'Metas da coordenação de registro escolar',
        passos: [
          'A direção informa o objetivo do ano: reduzir reclamações de alunos sobre documentos.',
          'A coordenadora e a equipe negociam a meta: entregar histórico escolar em até 7 dias, até junho.',
          'Fazem o plano: modelo único no sistema, responsável por turno e fila organizada por data.',
          'Armadilha: a direção quer trocar a meta por "3 dias" sem conversar. Isso desfaz a lógica da APO.',
          'Em março, a revisão mostra atraso por falha do sistema; pedem apoio à área de tecnologia.',
          'Em junho, avaliam o prazo obtido e a qualidade dos documentos.',
          'Os dados viram base para a meta seguinte.',
        ],
      },
      banca: [
        ['Definição conjunta ↔ definição pela cúpula', 'só a primeira é APO.'],
        ['Resultado ↔ processo', 'a APO cobra o resultado, não o jeito de fazer.'],
        ['Revisão para ajustar ↔ para punir', 'a finalidade é corrigir a rota.'],
        ['T de temporal ↔ tática, técnica, transparente', 'o T de SMART é prazo.'],
        ['"APO elimina a hierarquia"', 'falso: chefia e subordinado negociam.'],
      ],
      macete: 'Procure no caso a palavra **"juntos"** (ou o contrário, "sozinho"): ela decide.',
      checagem: [
        { tipo: 'escolha', p: 'O traço que distingue a APO é:', alts: ['superior e subordinado definirem juntos os objetivos', 'a existência de qualquer meta com número', 'o controle detalhado de cada movimento da tarefa', 'a avaliação por traços de personalidade'], porque: 'Número e prazo podem existir em meta imposta. O que marca a APO é a negociação.', secao: 'marca' },
        { tipo: 'vf', p: 'A revisão periódica das metas serve para ajustar planos quando algo sai do esperado.', certa: true, porque: 'O acompanhamento existe para corrigir a rota a tempo.', secao: 'ciclo' },
        { tipo: 'completar', p: 'Na sigla SMART, a letra T significa que a meta deve ser ______.', alts: ['temporal', 'tática', 'técnica', 'transversal'], porque: 'Temporal: com prazo definido.', secao: 'smart' },
        { tipo: 'vf', p: 'Na APO, cada servidor fixa sozinho seus objetivos, sem relação com os da organização.', certa: false, porque: 'Os objetivos são negociados e derivam dos objetivos gerais.', secao: 'ciclo' },
        { tipo: 'escolha', p: '"Capacitar bem os servidores" falha principalmente por não ser:', alts: ['mensurável e com prazo', 'relevante para a instituição', 'ligada a pessoas', 'escrita com verbo'], porque: '"Bem" não se mede e não há data. Capacitar é relevante.', secao: 'smart' },
        { tipo: 'escolha', p: 'É uma crítica frequente à APO:', alts: ['dar peso demais ao que se mede com facilidade', 'não trabalhar com objetivos', 'ignorar o resultado obtido', 'impedir qualquer participação'], porque: 'O número fácil de contar tende a encobrir a qualidade.', secao: 'criticas' },
      ],
      mapa: {
        'ges-apo-1': 'marca', 'ges-apo-2': 'marca', 'ges-apo-3': 'smart', 'ges-apo-4': 'marca',
        'ges-apo-n1': 'ciclo', 'ges-apo-n2': 'marca', 'ges-apo-n3': 'criticas', 'ges-apo-n4': 'smart',
      },
      ligacoes: ['ges-bsc', 'ges-resultados', 'ges-swot'],
    },
    'ges-bsc': {
      fichas: ['ges-bsc'],
      titulo: 'Balanced Scorecard (BSC)',
      edital: 'Específicas 402, item 8 (Processo de controle estratégico e de desempenho) e item 10 (Gestão estratégica). O Anexo III cita o BSC pelo nome no cargo 401; no 402 ele entra por esses itens.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Kaplan e Norton), escrita de memória em 2026-12-22',
      naProva: 'Encaixar um objetivo na perspectiva certa e saber o que muda no setor público.',
      antes: [
        'Uma organização com as contas em dia está necessariamente indo bem?',
        'Num órgão público, o dinheiro é o fim ou o meio?',
      ],
      ideia: 'O BSC (**placar equilibrado**), de Kaplan e Norton, traduz a estratégia em objetivos e medidas vistos por **quatro ângulos**, para não olhar só o dinheiro.',
      esquema: L(
        'Modelo original (empresa), de cima para baixo:',
        '  Financeira               ▲',
        '  Clientes                 │ causa e efeito',
        '  Processos internos       │ (lê-se de baixo',
        '  Aprendizado e crescimento│  para cima)',
        'No setor público: missão e sociedade no topo.'),
      termos: [
        ['Perspectiva', 'um ângulo de análise do desempenho.'],
        ['Mapa estratégico', 'desenho que liga os objetivos por setas de causa e efeito.'],
        ['Indicador', 'a régua que mede o objetivo.'],
        ['Meta', 'o valor que se quer na régua, com prazo.'],
        ['Iniciativa', 'o projeto ou ação que leva até a meta.'],
        ['Indicador de resultado e de tendência', 'o de resultado mostra o que já aconteceu; o de tendência antecipa o que vem.'],
      ],
      secoes: [
        {
          id: 'perspectivas', titulo: '1. As quatro perspectivas',
          texto: L(
            'O "equilibrado" do nome: dinheiro e não dinheiro, curto e longo prazo, visão de fora (cliente) e de dentro (processo).',
            'Para classificar um objetivo, pergunte **o que ele mexe primeiro**: nas pessoas e sistemas, no jeito de trabalhar, em quem recebe o serviço ou no dinheiro.'),
          quadro: {
            cab: ['Perspectiva', 'Pergunta', 'Exemplo num campus'],
            linhas: [
              ['**Financeira**', 'usamos bem o dinheiro?', 'executar o orçamento sem desperdício'],
              ['**Clientes**', 'como o público nos vê?', 'alunos satisfeitos com a biblioteca'],
              ['**Processos internos**', 'em que precisamos ser bons?', 'agilizar a matrícula'],
              ['**Aprendizado e crescimento**', 'estamos nos preparando?', 'clima, competências, sistemas de informação'],
            ],
          },
          pare: {
            p: '"Implantar um sistema integrado de informações" cai em qual perspectiva?',
            r: 'Aprendizado e crescimento: é a base (pessoas, sistemas, cultura) que sustenta as demais.',
          },
        },
        {
          id: 'mapa', titulo: '2. Mapa estratégico: causa e efeito',
          texto: L(
            'As perspectivas não são caixas soltas. O **mapa estratégico** mostra uma corrente: gente preparada melhora o processo; processo melhor serve melhor; serviço melhor leva ao resultado final.',
            'Por isso cortar a base para "economizar" derruba o topo mais adiante.',
            'O mapa lê-se **de baixo para cima** como causa, e de cima para baixo como pergunta: "para chegar a isso, o que preciso fazer bem?".'),
          pare: {
            p: 'Treinar os atendentes, responder mais rápido, aluno satisfeito. Qual é a perspectiva de cada um?',
            r: 'Aprendizado e crescimento, processos internos e clientes, nessa ordem de causa e efeito.',
          },
        },
        {
          id: 'desdobra', titulo: '3. Objetivo, indicador, meta, iniciativa',
          texto: L(
            'Cada perspectiva se desdobra em quatro elementos. A banca troca **meta** por **indicador** e **objetivo** por **iniciativa**.',
            'Um bom painel mistura **indicadores de resultado** (taxa de conclusão do ano) com **indicadores de tendência** (frequência nas primeiras semanas), que avisam antes.'),
          quadro: {
            cab: ['Elemento', 'Pergunta', 'Exemplo'],
            linhas: [
              ['Objetivo', 'o que queremos?', 'reduzir a evasão'],
              ['Indicador', 'como medir?', 'percentual de alunos que abandonam'],
              ['Meta', 'quanto e quando?', 'até 10% em 2029'],
              ['Iniciativa', 'o que faremos?', 'programa de monitoria'],
            ],
          },
          pare: {
            p: '"Abrir um programa de acolhimento aos ingressantes" é meta ou iniciativa?',
            r: 'Iniciativa: é a ação. A meta seria um valor com prazo.',
          },
        },
        {
          id: 'publico', titulo: '4. O BSC no setor público',
          texto: L(
            'O órgão público não busca lucro. Na adaptação mais usada, a **missão**, ou a sociedade, vai para o **topo** do mapa, e o orçamento passa a ser **meio**, muitas vezes na base.',
            'As perspectivas podem ser renomeadas (por exemplo, "sociedade", "alunos" no lugar de "clientes", "orçamento"). O que se mantém é a lógica: objetivos medidos e ligados por causa e efeito.',
            'O BSC não é só sistema de medição: serve para **comunicar e executar a estratégia**, alinhando as áreas.'),
          pare: {
            p: 'Um mapa de instituto põe "gerar superávit" no topo. O que está errado?',
            r: 'No setor público o topo é o resultado para a sociedade; o dinheiro é meio.',
          },
        },
      ],
      vizinho: 'A **SWOT** diagnostica o ambiente antes da estratégia; o BSC ajuda a **executar e medir** depois. A **APO** combina metas entre chefe e subordinado; o BSC liga objetivos da organização toda.',
      caso: {
        titulo: 'Biblioteca de um campus monta seu mapa',
        passos: [
          'Missão da instituição no topo: formar estudantes com acesso ao conhecimento.',
          'Público: aumentar o uso do acervo pelos alunos.',
          'Processo: diminuir o tempo entre a compra do livro e a sua chegada à estante.',
          'Base: preparar a equipe no novo sistema de catalogação.',
          'Orçamento: aplicar toda a verba de livros nos títulos das bibliografias dos cursos.',
          'Armadilha: registrar "comprar 200 livros" como objetivo final. Comprar é iniciativa; o que importa é o uso.',
          'Para cada objetivo, define indicador, meta e projeto, e revisa a cada semestre.',
        ],
      },
      banca: [
        ['Quatro originais ↔ SWOT ou níveis', 'forças e ameaças, ou estratégico e tático, não são perspectivas.'],
        ['Indicador ↔ meta', 'a régua × o ponto da régua com prazo.'],
        ['"Só mede resultado financeiro"', 'falso: é justamente o que o BSC quis superar.'],
        ['Topo privado ↔ topo público', 'financeiro × sociedade ou missão.'],
        ['Aprendizado ↔ processos', 'preparar gente e sistemas × melhorar o fluxo de trabalho.'],
      ],
      macete: 'De baixo para cima: **aprendo, faço melhor, agrado quem recebe, fecho a conta**.',
      checagem: [
        { tipo: 'escolha', p: 'No BSC original, "diminuir o retrabalho na emissão de documentos" é da perspectiva:', alts: ['processos internos', 'clientes', 'financeira', 'aprendizado e crescimento'], porque: 'Retrabalho é do jeito de fazer o serviço: processo interno.', secao: 'perspectivas' },
        { tipo: 'vf', p: 'No mapa original, o aprendizado e crescimento é a base que sustenta as outras perspectivas.', certa: true, porque: 'Pessoas e sistemas preparados melhoram processos, que servem o cliente e o resultado.', secao: 'mapa' },
        { tipo: 'completar', p: 'O valor desejado para um indicador, com prazo, é a ______.', alts: ['meta', 'iniciativa', 'perspectiva', 'missão'], porque: 'Indicador mede; meta diz quanto e até quando.', secao: 'desdobra' },
        { tipo: 'vf', p: 'No setor público, a perspectiva financeira continua sendo a finalidade última.', certa: false, porque: 'A finalidade é a missão e a sociedade; o dinheiro é meio.', secao: 'publico' },
        { tipo: 'escolha', p: 'São perspectivas do BSC original:', alts: ['financeira, clientes, processos internos e aprendizado e crescimento', 'forças, fraquezas, oportunidades e ameaças', 'estratégica, tática, operacional e financeira', 'missão, visão, valores e metas'], porque: 'São as quatro de Kaplan e Norton; os outros conjuntos vêm de outras ferramentas.', secao: 'perspectivas' },
        { tipo: 'escolha', p: 'Um indicador de tendência para a meta de conclusão de curso é:', alts: ['frequência dos alunos no primeiro mês', 'número de formados no ano passado', 'taxa de conclusão da última turma', 'total de diplomas já emitidos'], porque: 'A frequência avisa antes o que pode acontecer. Os outros só mostram o que já ocorreu.', secao: 'desdobra' },
      ],
      mapa: {
        'ges-bsc-1': 'perspectivas', 'ges-bsc-2': 'perspectivas', 'ges-bsc-3': 'publico', 'ges-bsc-4': 'desdobra',
        'ges-bsc-n1': 'desdobra', 'ges-bsc-n2': 'mapa', 'ges-bsc-n3': 'desdobra', 'ges-bsc-n4': 'perspectivas',
      },
      ligacoes: ['ges-swot', 'ges-apo', 'ges-resultados'],
    },
    'ges-estrategica-publica': {
      fichas: ['ges-estrategica-publica'],
      titulo: 'Gestão pública estratégica e valor público',
      edital: 'Específicas 402, item 4: Gestão Pública Estratégica e a visão de futuro. Pessoas, processos e recursos públicos.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'Decreto 9.203/2017 (arts. 2º, 4º e 5º) no planalto.gov.br em 2026-12-22; Moore escrito de memória',
      naProva: 'O triângulo de Moore em um caso e a diferença entre gastar, entregar e gerar valor.',
      antes: [
        'Um órgão que gastou 100% do orçamento fez um bom trabalho?',
        'Ter uma boa ideia e equipe para tocar é suficiente no serviço público?',
      ],
      ideia: 'Gerir estrategicamente no setor público é escolher prioridades e pôr pessoas, processos e recursos a serviço delas para **gerar valor público**: algo útil que muda a vida de quem o serviço atende.',
      esquema: L(
        '            VALOR PÚBLICO (vale a pena?)',
        '               /                \\',
        ' LEGITIMIDADE E APOIO ——— CAPACIDADE OPERACIONAL',
        '  (quem autoriza?)          (há meios de fazer?)'),
      termos: [
        ['Valor público', 'produto ou resultado que responde de forma útil a uma necessidade da sociedade e muda algo.'],
        ['Legitimidade', 'o reconhecimento de que a ação é devida e tem autorização.'],
        ['Capacidade operacional', 'gente, dinheiro, processos e parceiros para entregar.'],
        ['Parte interessada', 'quem pode influenciar a ação ou é afetado por ela (stakeholder).'],
        ['Visão de futuro', 'a situação que a instituição quer alcançar.'],
        ['Governança', 'liderança, estratégia e controle para avaliar, direcionar e monitorar a gestão.'],
      ],
      secoes: [
        {
          id: 'valor', titulo: '1. Valor público', artigos: 'Decreto 9.203/2017, art. 2º, II',
          texto: L(
            'Gastar, produzir e gerar valor são coisas diferentes. Dinheiro aplicado é **insumo**; a turma concluída é **produto**; a mudança útil na vida das pessoas é **valor**.',
            'O decreto vale para a administração federal direta, autárquica e fundacional, o que inclui os institutos federais (art. 1º). Cumprir a lei é condição obrigatória, mas um serviço legal ainda pode ser inútil.'),
          lei: [
            { ref: 'Art. 2º, II', texto: 'valor público: produtos e resultados **gerados, preservados ou entregues** pelas atividades de uma organização que representem **respostas efetivas e úteis** às necessidades ou às demandas de interesse público e **modifiquem** aspectos do conjunto da sociedade ou de alguns grupos específicos [...]' },
          ],
          pare: {
            p: 'Um campus comprou um equipamento caro que ficou encaixotado um ano. Houve valor público?',
            r: 'Não. Houve gasto, mas nenhuma resposta útil a alguém.',
          },
        },
        {
          id: 'triangulo', titulo: '2. O triângulo estratégico de Moore',
          texto: L(
            'Mark Moore, em **Creating Public Value** (1995), propõe que uma estratégia pública só se sustenta se os três vértices estiverem juntos.',
            'O gestor atua em três direções: **para cima** (autoridades que legitimam), **para fora** (sociedade e valor) e **para baixo** (capacidade da organização).'),
          quadro: {
            cab: ['Vértice', 'Pergunta', 'Sinal de falta no caso'],
            linhas: [
              ['Valor público', 'vale a pena para a sociedade?', 'ninguém precisa daquilo'],
              ['Legitimidade e apoio', 'quem autoriza e sustenta?', 'autoridade ou comunidade contra'],
              ['Capacidade operacional', 'há meios de fazer?', 'sem pessoal, verba ou parceiro'],
            ],
          },
          pare: {
            p: 'A comunidade pede o curso e o conselho aprovou, mas não há docente nem parceiro. O que falta?',
            r: 'Capacidade operacional.',
          },
        },
        {
          id: 'gerir', titulo: '3. Pessoas, processos, recursos e interessados',
          texto: L(
            'Estratégia é **escolher**: o que vem primeiro e o que fica para depois. Por isso alinha orçamento, equipe e fluxos de trabalho às prioridades.',
            'Antes de agir, faz-se a **análise das partes interessadas**: quem apoia, quem resiste, quem é afetado, e o que cada um pode fazer.',
            'O setor público tem particularidades: a finalidade é fixada em lei, o público não pode ser escolhido por conveniência, há controle externo e o mandato dos dirigentes é limitado.',
            'O plano não se conclui na aprovação. É preciso executar, **medir** e ajustar quando o ambiente muda.'),
          pare: {
            p: 'O plano foi aprovado e publicado, e ninguém voltou a olhar os indicadores. A gestão foi estratégica?',
            r: 'Não. Estratégia inclui execução, monitoramento e revisão.',
          },
        },
        {
          id: 'governanca', titulo: '4. A ligação com a governança', artigos: 'Decreto 9.203/2017, arts. 4º e 5º',
          texto: L(
            'O decreto põe a estratégia como um dos **três mecanismos** da governança. Não confunda com os três vértices de Moore.',
            '**Estratégia** é definir diretrizes, objetivos, planos e ações, com critérios de priorização e alinhamento entre organizações e partes interessadas, para chegar ao resultado pretendido (art. 5º, II).',
            'Entre as diretrizes estão direcionar ações para **resultados para a sociedade** e monitorar o desempenho (art. 4º, I e III).'),
          quadro: {
            cab: ['Conjunto', 'Peças', 'Fonte'],
            linhas: [
              ['Mecanismos de governança', 'liderança, estratégia, controle', 'Decreto 9.203, art. 5º'],
              ['Triângulo estratégico', 'valor público, legitimidade e apoio, capacidade operacional', 'Moore'],
            ],
          },
          pare: {
            p: '"Liderança, estratégia e controle" é o triângulo de Moore?',
            r: 'Não: são os mecanismos de governança do Decreto 9.203 (art. 5º).',
          },
        },
      ],
      vizinho: 'No **PES** de Matus há o triângulo de **governo** (projeto, governabilidade, capacidade). No de Moore, valor, apoio e capacidade. A banca mistura os vértices.',
      caso: {
        titulo: 'Um campus propõe aulas noturnas de reforço para adultos',
        passos: [
          'Pergunta o valor: há adultos na região com dificuldade de continuar os estudos?',
          'Mapeia interessados: alunos, docentes, direção, secretaria municipal e transporte.',
          'Verifica a legitimidade: o conselho aprova e a comunidade apoia.',
          'Verifica a capacidade: salas livres à noite, mas poucos docentes; busca bolsistas e parceria.',
          'Armadilha: comemorar o número de inscritos. Isso ainda não mostra mudança na vida deles.',
          'Define indicadores de resultado, como continuidade nos estudos um ano depois.',
          'Revisa a oferta com base no que os indicadores mostrarem.',
        ],
      },
      banca: [
        ['Valor ↔ gasto', 'executar o orçamento não prova valor.'],
        ['Produto ↔ valor', 'entregar × mudar algo útil.'],
        ['Legitimidade ↔ capacidade', 'quem autoriza × meios de fazer.'],
        ['Triângulo de Moore ↔ mecanismos de governança', 'valor, apoio, capacidade × liderança, estratégia, controle.'],
        ['Lucro ↔ valor público', 'no setor público, o critério final é o valor à sociedade.'],
      ],
      macete: 'Três perguntas: **vale? deixam? consigo?**',
      checagem: [
        { tipo: 'escolha', p: 'Há verba, equipe e utilidade comprovada, mas o conselho superior rejeitou a proposta. Em Moore, falta:', alts: ['legitimidade e apoio', 'capacidade operacional', 'valor público', 'insumo'], porque: 'Quem autoriza não sustenta a proposta.', secao: 'triangulo' },
        { tipo: 'vf', p: 'No Decreto 9.203/2017, valor público inclui produtos e resultados preservados, e não só os novos.', certa: true, porque: 'O texto fala em gerados, preservados ou entregues.', secao: 'valor' },
        { tipo: 'completar', p: 'Os mecanismos de governança do Decreto 9.203 são liderança, ______ e controle.', alts: ['estratégia', 'legitimidade', 'capacidade', 'transparência'], porque: 'Art. 5º. Transparência é princípio (art. 3º), não mecanismo.', secao: 'governanca' },
        { tipo: 'vf', p: 'A boa qualidade técnica de uma proposta dispensa o apoio de autoridades e sociedade.', certa: false, porque: 'Sem legitimidade, a proposta perde autorização, verba e continuidade.', secao: 'triangulo' },
        { tipo: 'escolha', p: 'A análise das partes interessadas serve para:', alts: ['ver quem influencia a ação e quem é afetado por ela', 'calcular o limite de despesa com pessoal', 'substituir o monitoramento dos resultados', 'escolher o público mais lucrativo'], porque: 'É o mapa de quem apoia, resiste ou recebe o serviço.', secao: 'gerir' },
        { tipo: 'escolha', p: 'O melhor sinal de valor público gerado por um curso é:', alts: ['egressos usando o que aprenderam para resolver necessidades', 'todo o recurso do curso ter sido gasto', 'o número de aulas previstas ter sido cumprido', 'a publicação do edital no prazo'], porque: 'Os demais mostram gasto, atividade ou formalidade, não mudança útil.', secao: 'valor' },
      ],
      mapa: {
        'ges-estrategica-publica-1': 'triangulo', 'ges-estrategica-publica-2': 'triangulo', 'ges-estrategica-publica-3': 'valor', 'ges-estrategica-publica-4': 'gerir',
        'ges-estrategica-publica-n1': 'gerir', 'ges-estrategica-publica-n2': 'valor', 'ges-estrategica-publica-n3': 'triangulo', 'ges-estrategica-publica-n4': 'triangulo',
      },
      ligacoes: ['ges-pes', 'ges-resultados', 'ges-bsc'],
    },
    'ges-governamental': {
      fichas: ['ges-governamental', 'adm-pecas'],
      titulo: 'Planejamento governamental: PPA, LDO e LOA',
      edital: 'Específicas 402, item 9 (Planejamento estratégico governamental) e item 12 (Orçamento e Finanças Públicas. Ciclo orçamentário; LC 101/2000). Específicas 305, item 5 (noções de orçamento público).',
      cargos: ['402', '305'],
      tipo: 'lei-extensa',
      minutos: 12,
      conferido: 'planalto.gov.br em 2026-12-22 (CF, arts. 57, 165 a 167 e ADCT, art. 35; LC 101/2000, arts. 4º, 5º e 52 a 55)',
      naProva: 'O conteúdo de cada lei trocado com o da outra, prazos, obra de mais de um ano e RREO x RGF.',
      antes: [
        'No primeiro ano de um presidente, qual plano plurianual está valendo?',
        'Se há dinheiro no orçamento deste ano, pode-se começar uma obra de três anos?',
      ],
      ideia: 'O governo planeja em **três leis encaixadas**, todas de iniciativa do Executivo e aprovadas pelo Legislativo: o **PPA** pensa em quatro anos, a **LDO** escolhe as prioridades do ano e a **LOA** põe o dinheiro.',
      esquema: L(
        'PPA (4 anos): diretrizes, objetivos, metas',
        '  └─ LDO (anual): metas e prioridades; guia a LOA',
        '        └─ LOA (anual): estima receita, fixa despesa',
        '              └─ Execução ► RREO (bimestre) e RGF (quadrimestre)'),
      termos: [
        ['PPA (plano plurianual)', 'o plano de quatro anos do governo.'],
        ['LDO (lei de diretrizes orçamentárias)', 'a lei anual que diz o que vem primeiro e as regras para montar o orçamento.'],
        ['LOA (lei orçamentária anual)', 'o orçamento do ano.'],
        ['Despesa de capital', 'gasto que aumenta o patrimônio ou reduz dívida: obra, equipamento, amortização.'],
        ['Programa de duração continuada', 'ação que se repete além de um ano, como um serviço permanente.'],
        ['Exercício financeiro', 'o ano do orçamento.'],
        ['Sessão legislativa', 'o ano de trabalho do Congresso: 2 de fevereiro a 17 de julho e 1º de agosto a 22 de dezembro.'],
        ['Emenda', 'mudança que o parlamentar propõe ao projeto.'],
      ],
      secoes: [
        {
          id: 'tres', titulo: '1. As três leis', artigos: 'CF, art. 165',
          texto: L(
            'Iniciativa é quem pode mandar o projeto: nas três, **só o Executivo**. Judiciário e outros órgãos fazem suas propostas, que seguem dentro do projeto do Executivo.',
            'Planos nacionais, regionais e setoriais da Constituição seguem o PPA (§ 4º). O PDI do instituto (plano de desenvolvimento institucional) não é lei orçamentária: precisa conversar com as três, mas não substitui nenhuma.',
            '**Regionalizado** quer dizer separado por região. No PPA, o par "capital + continuados" é o que se cobra: construir um campus (capital), pagar quem vai mantê-lo (despesa **decorrente** da obra) e manter um programa permanente de assistência ao estudante (duração continuada).'),
          lei: [
            { ref: 'Art. 165, § 1º', texto: 'A lei que instituir o plano plurianual estabelecerá, de forma **regionalizada**, as **diretrizes, objetivos e metas** da administração pública federal para as **despesas de capital e outras delas decorrentes** e para as relativas aos **programas de duração continuada**.' },
          ],
          quadro: {
            cab: ['', 'PPA', 'LDO', 'LOA'],
            linhas: [
              ['Duração', '4 anos', 'anual', 'anual'],
              ['Palavra-chave', '**diretrizes, objetivos e metas**, regionalizadas', '**metas e prioridades**', '**estima** receita e **fixa** despesa'],
              ['Função', 'médio prazo', 'ponte entre PPA e LOA', 'autoriza o gasto'],
            ],
          },
          pare: {
            p: '"Estabelecer, por região, objetivos para os novos campi nos próximos quatro anos" é conteúdo de qual lei?',
            r: 'Do PPA: objetivos regionalizados e de médio prazo (art. 165, § 1º).',
          },
        },
        {
          id: 'ldo', titulo: '2. LDO e seus anexos', artigos: 'CF, art. 165, § 2º; LC 101/2000, art. 4º',
          texto: L(
            'Pela redação atual (EC 109/2021), a LDO: traz metas e prioridades; fixa **diretrizes de política fiscal** e metas, com trajetória sustentável da dívida; **orienta a LOA**; trata de **alterações na legislação tributária**; e estabelece a política de aplicação das agências oficiais de fomento (bancos como o BNDES).',
            'A **LRF** (Lei de Responsabilidade Fiscal, LC 101/2000) acrescenta: equilíbrio entre receitas e despesas, critérios de **limitação de empenho** (frear gastos quando a receita não vem), controle de custos e avaliação de programas, e condições para transferências.',
            'O projeto da LDO traz dois anexos que a banca troca:'),
          quadro: {
            cab: ['Anexo', 'O que traz', 'Pergunta que responde'],
            linhas: [
              ['**Metas Fiscais**', 'metas anuais de receitas, despesas, resultados nominal e primário e dívida, para o ano e os **dois seguintes**', 'aonde as contas devem chegar?'],
              ['**Riscos Fiscais**', 'passivos contingentes (dívidas que podem surgir, como ação judicial perdida) e outros riscos, com as providências', 'o que pode dar errado?'],
            ],
          },
          pare: {
            p: 'Uma ação na Justiça pode obrigar a União a pagar valor alto. Em que anexo isso aparece?',
            r: 'No Anexo de Riscos Fiscais (LRF, art. 4º, § 3º).',
          },
        },
        {
          id: 'loa', titulo: '3. LOA: três orçamentos numa lei', artigos: 'CF, art. 165, §§ 5º e 8º; LC 101/2000, art. 5º',
          texto: L(
            'A LOA compreende:',
            '- o orçamento **fiscal** (Poderes, fundos, órgãos e entidades; é onde está o instituto federal);',
            '- o de **investimento das estatais** em que a União tem a maioria do capital votante;',
            '- o da **seguridade social** (saúde, previdência e assistência).',
            'Ela **não pode conter assunto estranho** à receita e à despesa. Exceção: pode autorizar créditos suplementares e operações de crédito (empréstimos), mesmo por antecipação de receita (§ 8º).',
            'Pela LRF, o projeto deve ser **compatível com o PPA e a LDO**, ter **reserva de contingência** (dinheiro guardado para imprevistos fiscais) e não pode ter crédito com finalidade imprecisa ou dotação ilimitada (art. 5º, III e § 4º).'),
          pare: {
            p: 'Um deputado quer incluir na LOA uma regra sobre jornada de servidores. Pode?',
            r: 'Não: é matéria estranha à previsão da receita e à fixação da despesa (art. 165, § 8º).',
          },
        },
        {
          id: 'prazos', titulo: '4. Prazos, vigência e votação', artigos: 'ADCT, art. 35, § 2º; CF, arts. 57 e 166',
          texto: L(
            'O PPA **não coincide** com o mandato: vale do **2º ano** de um governo até o fim do **1º ano** do seguinte. Assim, o novo governante executa no primeiro ano o plano herdado e prepara o seu.',
            'Os prazos da União valem até sair a lei complementar sobre o tema (ADCT). As datas do quadro são a contagem desses prazos.',
            'Os projetos vão ao **Congresso**, passam pela **Comissão mista** (deputados e senadores), que recebe as emendas, e são votados pelas duas Casas. O Presidente pode propor mudança enquanto não começar, na Comissão, a votação da parte alterada (art. 166).',
            'Sem aprovar a LDO, o Congresso **não interrompe** a sessão em julho (art. 57, § 2º).'),
          quadro: {
            cab: ['Lei', 'Executivo envia até', 'Congresso devolve até'],
            linhas: [
              ['PPA', '4 meses antes do fim do 1º exercício (**31/8**)', 'fim da sessão legislativa'],
              ['LDO', '8 meses e meio antes do fim do exercício (**15/4**)', 'fim do 1º período (17/7)'],
              ['LOA', '4 meses antes do fim do exercício (**31/8**)', 'fim da sessão legislativa'],
            ],
          },
          pare: {
            p: 'Um presidente toma posse em janeiro de 2027. Quando começa a valer o PPA que ele mandar em agosto?',
            r: 'Em 2028, e vai até o fim de 2031.',
          },
        },
        {
          id: 'obra', titulo: '5. Obra plurianual e emendas', artigos: 'CF, arts. 166, §§ 3º e 4º, e 167, § 1º',
          texto: L(
            'Ter crédito na LOA **não basta** para começar investimento que passa de um ano. A palavra **"ou"** importa: inclusão no PPA **ou** lei que autorize a inclusão.',
            'Emendas à LOA só passam se forem **compatíveis com o PPA e a LDO** e indicarem recursos vindos de **anulação de despesa**. Não se anula dotação de **pessoal e encargos**, de **serviço da dívida** nem de **transferências constitucionais** a estados e municípios. Emendas para corrigir erros ou omissões, ou ligadas ao texto do projeto, são admitidas.',
            'Emenda à LDO não pode ser incompatível com o PPA.',
            'Se um veto, emenda ou rejeição deixar recursos **sem despesa**, eles podem ser usados por crédito especial ou suplementar, com autorização do Legislativo específica e prévia (art. 166, § 8º).'),
          lei: [
            { ref: 'Art. 167, § 1º', texto: 'Nenhum investimento cuja execução **ultrapasse um exercício financeiro** poderá ser iniciado sem prévia inclusão no plano plurianual, **ou** sem lei que autorize a inclusão, sob pena de **crime de responsabilidade**.' },
          ],
          pare: {
            p: 'Para pagar uma emenda, o parlamentar propõe cortar a verba de salários. A emenda pode ser aprovada?',
            r: 'Não: dotação de pessoal e encargos não pode ser anulada (art. 166, § 3º, II, "a").',
          },
        },
        {
          id: 'relatorios', titulo: '6. Acompanhar a execução: RREO e RGF', artigos: 'CF, art. 165, § 3º; LC 101/2000, arts. 52 a 55',
          texto: L(
            'Os dois relatórios mostram como o plano está sendo cumprido. O RREO (**Relatório Resumido da Execução Orçamentária**) mostra receita e despesa; o RGF (**Relatório de Gestão Fiscal**) confere **limites** e indica medidas corretivas se forem ultrapassados.',
            'O RREO do último bimestre leva demonstrativos a mais, como o das projeções da previdência. O RGF do último quadrimestre mostra o **caixa em 31 de dezembro** e a inscrição em **restos a pagar** (despesas empenhadas e não pagas no ano).',
            'Quem atrasa a publicação fica sem receber **transferências voluntárias** e sem contratar **operações de crédito** até regularizar (LRF, art. 51, § 2º, aplicado pelos arts. 52 e 55). A exceção é o crédito para pagar a dívida mobiliária (títulos).'),
          quadro: {
            cab: ['', 'RREO', 'RGF'],
            linhas: [
              ['Frequência', 'cada **bimestre**', 'cada **quadrimestre**'],
              ['Publicação', 'até 30 dias após o período', 'até 30 dias após o período'],
              ['Conteúdo', 'balanço orçamentário e execução de receitas e despesas', 'despesa com pessoal, dívida, garantias, operações de crédito'],
              ['Quem', 'Poder Executivo, abrangendo todos os Poderes e o MP', 'cada Poder e órgão, pelo seu titular'],
            ],
          },
          pare: {
            p: 'A despesa com pessoal passou do limite. Em qual relatório aparecem as medidas para corrigir?',
            r: 'No RGF (art. 55, II).',
          },
        },
      ],
      vizinho: 'Créditos adicionais mudam a LOA durante o ano. Limites de pessoal e regras de empenho são detalhados em finanças públicas; princípios (anualidade, exclusividade) têm ficha própria.',
      caso: {
        titulo: 'Um bloco de laboratórios no campus',
        passos: [
          'O campus planeja um prédio com obra estimada em dois anos e meio.',
          'O planejamento verifica se o PDI prevê o bloco e se o investimento cabe no PPA.',
          'Não está no PPA. Armadilha: a direção lembra que "há crédito na LOA deste ano".',
          'Crédito anual não basta: a obra passa de um exercício (art. 167, § 1º).',
          'O campus pede a inclusão no PPA, ou a lei que a autorize, antes de licitar o início.',
          'Entra na proposta da LOA o valor da etapa do ano, compatível com a LDO.',
          'Durante a obra, a execução aparece nos relatórios, e cada novo ano exige nova dotação.',
          'No ano seguinte, a segunda etapa precisa estar na nova LOA, e as prioridades saem da nova LDO.',
        ],
      },
      banca: [
        ['Diretrizes, objetivos e metas ↔ metas e prioridades', 'PPA × LDO.'],
        ['"LOA orienta a LDO"', 'falso: a LDO orienta a LOA.'],
        ['"LDO estima receita e fixa despesa"', 'falso: é a LOA.'],
        ['PPA ↔ mandato', 'quatro anos, mas começa no 2º ano.'],
        ['Metas Fiscais ↔ Riscos Fiscais', 'aonde chegar × o que pode dar errado.'],
        ['Bimestre ↔ quadrimestre', 'RREO × RGF.'],
        ['PPA ↔ LDO na obra', 'a exigência para obra plurianual é o PPA.'],
      ],
      macete: 'PPA **planeja**, LDO **escolhe**, LOA **paga**. RREO é a cada **2**, RGF a cada **4** meses.',
      checagem: [
        { tipo: 'escolha', p: 'Dispor sobre alterações na legislação tributária cabe à:', alts: ['lei de diretrizes orçamentárias', 'lei orçamentária anual', 'lei do plano plurianual', 'lei de crédito especial'], porque: 'Está no art. 165, § 2º, junto de metas, prioridades e orientação da LOA.', secao: 'ldo' },
        { tipo: 'escolha', p: 'NÃO integra a lei orçamentária anual:', alts: ['o Anexo de Metas Fiscais', 'o orçamento fiscal', 'o orçamento da seguridade social', 'o orçamento de investimento das estatais'], porque: 'O Anexo de Metas Fiscais vai no projeto da LDO; a LOA tem os três orçamentos.', secao: 'loa' },
        { tipo: 'vf', p: 'O PPA começa no primeiro dia do mandato presidencial e termina no último.', certa: false, porque: 'Vai do 2º ano de um mandato ao 1º do seguinte.', secao: 'prazos' },
        { tipo: 'completar', p: 'O Relatório de Gestão Fiscal é emitido ao final de cada ______.', alts: ['quadrimestre', 'bimestre', 'semestre', 'exercício'], porque: 'RGF é quadrimestral; o bimestral é o RREO.', secao: 'relatorios' },
        { tipo: 'vf', p: 'Uma obra de dois anos pode começar se houver lei que autorize sua inclusão no PPA.', certa: true, porque: 'O art. 167, § 1º admite a inclusão no PPA ou a lei que a autorize.', secao: 'obra' },
        { tipo: 'escolha', p: 'O projeto da LDO da União deve ser enviado ao Congresso até:', alts: ['15 de abril', '31 de agosto', '17 de julho', '22 de dezembro'], porque: 'São 8 meses e meio antes do fim do ano. 31/8 é o prazo do PPA e da LOA.', secao: 'prazos' },
      ],
      mapa: {
        'ges-governamental-1': 'tres', 'ges-governamental-2': 'prazos', 'ges-governamental-3': 'obra', 'ges-governamental-4': 'ldo',
        'ges-governamental-n1': 'loa', 'ges-governamental-n2': 'obra', 'ges-governamental-n3': 'ldo', 'ges-governamental-n4': 'ldo',
        'adm-pecas-1': 'ldo', 'adm-pecas-2': 'tres', 'adm-pecas-3': 'tres', 'adm-pecas-4': 'ldo',
        'adm-pecas-n1': 'loa', 'adm-pecas-n2': 'obra', 'adm-pecas-n3': 'tres', 'adm-pecas-n4': 'relatorios',
      },
      ligacoes: ['ges-creditos-adicionais', 'ges-financas', 'ges-principios-orcamentarios'],
    },
    'ges-resultados': {
      fichas: ['ges-resultados'],
      titulo: 'Gestão por resultados',
      edital: 'Específicas 402, item 25: Gestão por resultados na produção de serviços públicos.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'CF, art. 37, § 8º, e Lei 13.934/2019 (arts. 1º, 2º e 5º) no planalto.gov.br em 2026-12-22; cadeia lógica e indicadores de memória',
      naProva: 'Colocar um elemento na cadeia lógica e separar eficiência, eficácia e efetividade.',
      antes: [
        'Um programa cumpriu todas as atividades previstas. Isso garante que funcionou?',
        '"Número de alunos formados" mede o que se entregou ou o que mudou?',
      ],
      ideia: 'Na gestão por resultados, o órgão define **o que quer mudar para a sociedade**, escolhe medidas e metas, acompanha e corrige. Fazer o procedimento certo continua obrigatório, mas não é o fim.',
      esquema: L(
        'Insumo ► Atividade ► Produto ► Resultado ► Impacto',
        '(o que se   (o que     (o que se   (o que muda   (mudança ampla',
        ' usa)        se faz)    entrega)    em quem       e duradoura)',
        '                                    recebeu)',
        '◄── mais controle do órgão ── mais influência de fora ──►'),
      termos: [
        ['Indicador', 'a medida que acompanha algo (a régua). Ex.: taxa de evasão.'],
        ['Meta', 'o valor a alcançar no indicador, com prazo.'],
        ['Linha de base', 'o valor do indicador antes da ação.'],
        ['Cadeia lógica', 'a sequência que mostra como o recurso vira mudança na sociedade.'],
        ['Contratualização', 'acordo em que o órgão assume metas e ganha mais liberdade para gerir.'],
        ['Monitoramento e avaliação', 'acompanhar durante; julgar o mérito e o efeito em momentos definidos.'],
      ],
      secoes: [
        {
          id: 'foco', titulo: '1. Do procedimento ao resultado',
          texto: L(
            'O modelo burocrático pergunta "seguimos a regra?". O **gerencial** acrescenta "e o que isso produziu?". A gestão por resultados é filha desse segundo olhar.',
            'Ela não abandona a lei nem o controle. O que muda é o centro: metas, indicadores, responsabilização pelo desempenho e correção de rumo.',
            'Gastar o orçamento, contar atividades ou vigiar a frequência mostra movimento, não valor.'),
          pare: {
            p: 'Uma unidade se orgulha de ter feito 300 reuniões no ano. O que um gestor por resultados perguntaria?',
            r: 'O que mudou para o público por causa delas: atividade não é resultado.',
          },
        },
        {
          id: 'cadeia', titulo: '2. A cadeia lógica',
          texto: L(
            'Para situar um elemento, pergunte: é recurso, ação, entrega ou mudança? E mudança em quem, por quanto tempo?',
            'Quanto mais à direita, mais fatores de fora interferem: o órgão controla bem o produto e só influencia o impacto.'),
          quadro: {
            cab: ['Nível', 'O que é', 'Ex.: oficina de currículo'],
            linhas: [
              ['**Insumo**', 'recurso usado', 'sala, instrutor, computadores'],
              ['**Atividade**', 'o que se faz', 'dar as oficinas'],
              ['**Produto**', 'entrega que se conta', 'currículos revisados'],
              ['**Resultado**', 'mudança no beneficiário', 'mais chamadas para entrevista'],
              ['**Impacto**', 'efeito amplo e duradouro', 'menos desemprego entre egressos'],
            ],
          },
          pare: {
            p: 'No curso de informática, as máquinas em que os alunos praticam são que nível da cadeia?',
            r: 'Insumo: são recurso usado para fazer o curso.',
          },
        },
        {
          id: 'tres-es', titulo: '3. Eficiência, eficácia e efetividade',
          texto: L(
            'São três perguntas diferentes, e a banca troca as definições. Um programa pode ser eficaz (entregou tudo), ineficiente (custou demais) e sem efetividade (nada mudou).',
            'Alguns manuais acrescentam **economicidade**: obter o insumo com o menor custo, mantida a qualidade.'),
          quadro: {
            cab: ['', 'Pergunta', 'Relação'],
            linhas: [
              ['**Eficiência**', 'fizemos bem com os recursos?', 'produto ÷ insumo'],
              ['**Eficácia**', 'entregamos o planejado?', 'entregue × meta'],
              ['**Efetividade**', 'mudou a realidade?', 'efeito na sociedade'],
            ],
          },
          pare: {
            p: 'Com a mesma equipe, a secretaria passou a emitir o dobro de declarações. Que dimensão melhorou?',
            r: 'Eficiência: mais produto com o mesmo recurso.',
          },
        },
        {
          id: 'medir', titulo: '4. Indicador, linha de base e meta',
          texto: L(
            'Sem a **linha de base** não se sabe se houve melhora. O indicador mede; a meta diz o valor e o prazo.',
            'Bom indicador é claro, mede o que importa, pode ser apurado com custo aceitável e permite comparar no tempo. Cada nível da cadeia tem os seus.',
            'Cuidado com o efeito colateral: cobrar um número só pode levar a cumprir o número e piorar o serviço.'),
          pare: {
            p: 'A meta é "evasão de 12% em 2028". O que falta saber para julgar se ela é ousada?',
            r: 'A linha de base: a evasão de hoje.',
          },
        },
        {
          id: 'contrato', titulo: '5. Contrato de desempenho', artigos: 'CF, art. 37, § 8º; Lei 13.934/2019',
          texto: L(
            'A Constituição permite **trocar autonomia por metas**. A Lei 13.934/2019 chama o acordo de **contrato de desempenho**, firmado entre quem supervisiona e quem é supervisionado, com metas, prazos e indicadores (arts. 1º e 2º).',
            'Vale para a administração federal direta, as autarquias e as fundações públicas federais. Os objetivos incluem facilitar o controle social e responsabilizar dirigentes pelos resultados (art. 5º).'),
          lei: [
            { ref: 'CF, art. 37, § 8º', texto: 'A autonomia **gerencial, orçamentária e financeira** dos órgãos e entidades da administração direta e indireta **poderá** ser ampliada mediante **contrato** [...] que tenha por objeto a fixação de **metas de desempenho** para o órgão ou entidade [...]' },
          ],
          pare: {
            p: 'Assinar metas obriga o governo a conceder autonomia total ao órgão?',
            r: 'Não: a autonomia "poderá ser ampliada", nos limites do contrato e da lei.',
          },
        },
      ],
      vizinho: 'O **BSC** organiza indicadores em perspectivas; a **APO** combina metas entre chefe e subordinado; o **valor público** de Moore é o resultado que se busca.',
      caso: {
        titulo: 'Programa para reduzir atrasos na entrega de diplomas',
        passos: [
          'Mede a linha de base: o diploma leva, em média, 120 dias.',
          'Fixa a meta: 45 dias até o fim do ano seguinte.',
          'Insumos: dois servidores e um sistema. Atividade: revisar o fluxo e digitalizar as assinaturas.',
          'Produto: diplomas emitidos. Resultado: egresso registra-se no conselho profissional sem perder vaga.',
          'Armadilha: comemorar "mil diplomas emitidos" sem olhar o prazo, que era o problema.',
          'Acompanha o prazo todo mês e age onde o processo emperra.',
          'No fim, compara com a linha de base e revisa a meta.',
        ],
      },
      banca: [
        ['Produto ↔ resultado', 'o que se entrega × o que muda em quem recebe.'],
        ['Resultado ↔ impacto', 'mudança no beneficiário × efeito amplo e duradouro.'],
        ['Eficiência ↔ eficácia', 'custo por entrega × meta atingida.'],
        ['"Insumo é a mudança gerada"', 'falso: insumo é o que se gasta para fazer.'],
        ['Orçamento executado ↔ resultado', 'gastar tudo não prova efeito.'],
      ],
      macete: 'Eficiência = **custo**; eficácia = **meta**; efetividade = **efeito**.',
      checagem: [
        { tipo: 'escolha', p: 'Num programa de inclusão digital, "ministrar oficinas à comunidade" é:', alts: ['atividade', 'insumo', 'resultado', 'impacto'], porque: 'É a ação que o órgão executa. Mudança seria o participante passar a usar os serviços digitais.', secao: 'cadeia' },
        { tipo: 'vf', p: 'O órgão costuma ter mais controle sobre o impacto do que sobre o produto.', certa: false, porque: 'É o contrário: o impacto sofre influência de muitos fatores externos.', secao: 'cadeia' },
        { tipo: 'completar', p: 'Alcançar a meta planejada é sinal de ______.', alts: ['eficácia', 'eficiência', 'efetividade', 'economicidade'], porque: 'Eficácia olha a meta; eficiência, o recurso gasto; efetividade, o efeito.', secao: 'tres-es' },
        { tipo: 'escolha', p: 'Um curso custava 1.000 reais por concluinte e passou a custar 800, com 40 concluintes. A economia total e a dimensão são:', alts: ['8.000 reais, ganho de eficiência', '8.000 reais, ganho de efetividade', '32.000 reais, ganho de eficiência', '200 reais, ganho de eficácia'], porque: '200 por aluno x 40 = 8.000. Menos recurso por entrega é eficiência.', secao: 'tres-es' },
        { tipo: 'escolha', p: 'A linha de base é:', alts: ['a situação medida antes da intervenção', 'o valor que se quer alcançar', 'o custo de cada atividade', 'o efeito de longo prazo'], porque: 'É o ponto de partida; o valor desejado é a meta.', secao: 'medir' },
        { tipo: 'vf', p: 'A Constituição admite ampliar a autonomia de órgãos por contrato que fixe metas de desempenho.', certa: true, porque: 'É o art. 37, § 8º, regulamentado na esfera federal pela Lei 13.934/2019.', secao: 'contrato' },
      ],
      mapa: {
        'ges-resultados-1': 'cadeia', 'ges-resultados-2': 'cadeia', 'ges-resultados-3': 'foco', 'ges-resultados-4': 'cadeia',
        'ges-resultados-n1': 'tres-es', 'ges-resultados-n2': 'tres-es', 'ges-resultados-n3': 'contrato', 'ges-resultados-n4': 'cadeia',
      },
      ligacoes: ['ges-bsc', 'ges-apo', 'ges-estrategica-publica'],
    },
    //FIM
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
