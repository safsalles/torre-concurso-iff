// Bíblia: entradas de leitura por assunto (gestão, cargo 402). Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Doutrina escrita de memória, pelo consenso dos manuais de Administração.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'ges-funcoes': {
      fichas: ['ges-funcoes'],
      titulo: 'Funções, níveis, habilidades e papéis do administrador',
      edital: 'Específicas 402, item 14: Funções da administração: planejamento (estratégico, tático e operacional), organização, direção e controle.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Chiavenato, Maximiano, Fayol, Katz, Mintzberg), escrita de memória em 2026-12-22',
      naProva: 'Caso curto para dizer qual função, nível, habilidade ou papel aparece.',
      antes: [
        'Quando um chefe escolhe quem vai responder por cada tarefa, ele já está liderando?',
        'Quem precisa entender mais de planilha e sistema: o chefe de seção ou o reitor?',
      ],
      ideia: 'Administrar é um ciclo de quatro funções (**planejar, organizar, dirigir e controlar**), feito em três níveis, que pedem doses diferentes de habilidade.',
      esquema: L(
        'Planejar ► Organizar ► Dirigir ► Controlar',
        '   ▲                                  │',
        '   └──────── informação de volta ─────┘',
        'Níveis: estratégico (topo) ► tático (meio) ► operacional (base)'),
      termos: [
        ['Função administrativa', 'um tipo de trabalho que todo gestor faz, em qualquer área.'],
        ['Autoridade', 'o direito de dar ordens e usar recursos, que vem do cargo.'],
        ['Amplitude de controle', 'quantos subordinados respondem direto a um chefe.'],
        ['Padrão', 'a medida esperada, usada para comparar o que foi feito.'],
        ['Habilidade', 'capacidade de pôr o conhecimento em prática.'],
        ['Papel gerencial', 'o tipo de comportamento que o gestor assume numa situação.'],
      ],
      secoes: [
        {
          id: 'funcoes', titulo: '1. As quatro funções',
          texto: L(
            'Ache o **verbo** do caso. A pista é o que a pessoa fez, não o cargo dela nem o fato de haver gente por perto.',
            'As funções são ligadas e se repetem em ciclo: o controle alimenta o próximo planejamento. Elas se sobrepõem na prática.',
            '**Fayol**, da teoria clássica, usava cinco: prever, organizar, comandar, coordenar e controlar. O quadro moderno juntou comandar e coordenar na direção.'),
          quadro: {
            cab: ['Função', 'Faz o quê', 'Pista no caso'],
            linhas: [
              ['**Planejamento**', 'define objetivos e meios', 'meta, prazo, plano'],
              ['**Organização**', 'divide o trabalho e reparte recursos e autoridade', 'setor, responsável, atribuição'],
              ['**Direção**', 'conduz pessoas na execução', 'orientar, motivar, comunicar'],
              ['**Controle**', 'compara com o padrão e corrige', 'medir, conferir, ajustar'],
            ],
          },
          pare: {
            p: 'A coordenação de biblioteca cria dois turnos e diz quem cuida de cada um. Que função é?',
            r: 'Organização: divide o trabalho e atribui responsabilidade, ainda que envolva pessoas.',
          },
        },
        {
          id: 'niveis', titulo: '2. Três níveis de planejamento e decisão',
          texto: L(
            'Quanto mais alto o nível, mais longo o prazo, mais amplo o alcance e mais incerta a decisão.',
            '**Amplitude de controle** grande (muitos por chefe) dá estrutura **achatada**, com poucos níveis. Amplitude pequena dá estrutura **alta**, com muitos níveis e controle mais próximo.'),
          quadro: {
            cab: ['Nível', 'Alcance', 'Prazo', 'No instituto'],
            linhas: [
              ['Estratégico', 'a organização toda', 'longo', 'reitoria e conselho: plano institucional'],
              ['Tático', 'uma área', 'médio', 'pró-reitoria ou diretoria: plano da área'],
              ['Operacional', 'uma tarefa ou equipe', 'curto', 'seção: escala e cronograma da semana'],
            ],
          },
          pare: {
            p: 'O plano de ensino de todos os campi para os próximos três anos, feito pela pró-reitoria de ensino, é de que nível?',
            r: 'Tático: cuida de uma área (o ensino), no médio prazo, desdobrando o estratégico.',
          },
        },
        {
          id: 'habilidades', titulo: '3. As três habilidades de Katz',
          texto: L(
            '**Técnica:** saber fazer a tarefa (método, sistema, norma). **Humana:** trabalhar com pessoas, ouvir, motivar. **Conceitual:** ver a organização inteira e como as partes se afetam.',
            'O que muda com o nível é o **peso**: a técnica pesa mais na supervisão, a conceitual no topo, e a humana importa em **todos**. Nenhuma some por completo.'),
          pare: {
            p: 'Um diretor percebe que mudar o horário das aulas afeta transporte, merenda e contratos de limpeza. Que habilidade usou?',
            r: 'Conceitual: enxergou o conjunto e as ligações entre as partes.',
          },
        },
        {
          id: 'mintzberg', titulo: '4. Os dez papéis de Mintzberg',
          texto: L(
            'Mintzberg observou o que gerentes fazem de fato e agrupou em três famílias.',
            'Os pares que confundem: **porta-voz** fala para **fora** da unidade; **disseminador** repassa para **dentro**. **Negociador** fecha acordo; **solucionador de distúrbios** apaga incêndio; **empreendedor** começa mudança por iniciativa própria.'),
          quadro: {
            cab: ['Família', 'Papéis'],
            linhas: [
              ['**Interpessoais** (gente)', 'símbolo (representante), líder, ligação (elo com outros grupos)'],
              ['**Informacionais** (informação)', 'monitor (busca), disseminador (repassa), porta-voz (fala para fora)'],
              ['**Decisórios** (escolha)', 'empreendedor, solucionador de distúrbios, alocador de recursos, negociador'],
            ],
          },
          pare: {
            p: 'O diretor volta da reunião de reitoria e conta aos coordenadores o que foi decidido. Qual papel?',
            r: 'Disseminador: traz informação e a espalha dentro da própria unidade.',
          },
        },
      ],
      vizinho: 'O **ciclo PDCA** (planejar, fazer, checar, agir) é ferramenta de melhoria de processos, não a lista das funções administrativas.',
      caso: {
        titulo: 'A semana de matrícula no registro acadêmico',
        passos: [
          'Em outubro, a chefia fixa a meta: atender todos em cinco dias. É **planejamento**, de nível operacional.',
          'Monta três guichês, escala servidores e reserva computadores. É **organização**, mesmo falando de pessoas.',
          'Na semana, orienta um novato e anima a equipe no pico. É **direção**, com habilidade humana.',
          'No terceiro dia, compara a fila atendida com a meta e vê atraso. É **controle**.',
          'Muda um servidor de guichê: é a correção, parte do controle. Como decide sobre recursos, faz o papel de **alocador de recursos**.',
        ],
      },
      banca: [
        ['organização ↔ direção', 'montar a estrutura × conduzir as pessoas dentro dela'],
        ['porta-voz ↔ disseminador', 'fala para fora × repassa para dentro'],
        ['técnica ↔ conceitual', 'base × topo; a humana vale em todos'],
        ['"O controle só ocorre no fim"', 'falso: pode ser antes, durante ou depois'],
      ],
      macete: 'Meta = planejar. Divisão = organizar. Gente em ação = dirigir. Comparação = controlar.',
      checagem: [
        { tipo: 'escolha', p: 'Ao conferir se os processos saíram no prazo previsto e ajustar a rotina, o chefe exerce:', alts: ['controle', 'planejamento', 'organização', 'direção'],
          porque: 'Controle compara o feito com o padrão e corrige o desvio. Planejar é fixar o padrão antes.', secao: 'funcoes' },
        { tipo: 'vf', p: 'Uma chefia com vinte subordinados diretos, sem níveis intermediários, tende a uma estrutura achatada.', certa: true,
          porque: 'Amplitude de controle grande (muitos por chefe) reduz o número de níveis.', secao: 'niveis' },
        { tipo: 'escolha', p: 'A habilidade que Katz considera importante em todos os níveis é a:', alts: ['humana', 'técnica', 'conceitual', 'financeira'],
          porque: 'Em qualquer nível se trabalha com pessoas. A técnica pesa na base e a conceitual no topo.', secao: 'habilidades' },
        { tipo: 'completar', p: 'Buscar e acompanhar informações dentro e fora da unidade é o papel de ____.', alts: ['monitor', 'porta-voz', 'disseminador', 'símbolo'],
          porque: 'O monitor recebe e procura informação; o disseminador repassa para dentro; o porta-voz, para fora.', secao: 'mintzberg' },
        { tipo: 'vf', p: 'O papel de solucionador de distúrbios pertence à família informacional.', certa: false,
          porque: 'É decisório: o gestor decide como agir diante de uma crise.', secao: 'mintzberg' },
        { tipo: 'escolha', p: 'Na lista de Fayol aparece uma função que o quadro atual costuma embutir na direção:', alts: ['coordenar', 'orçar', 'motivar', 'avaliar'],
          porque: 'Fayol: prever, organizar, comandar, coordenar, controlar. Comando e coordenação viram direção.', secao: 'funcoes' },
      ],
      mapa: { 'ges-funcoes-1': 'funcoes', 'ges-funcoes-2': 'funcoes', 'ges-funcoes-3': 'habilidades', 'ges-funcoes-4': 'funcoes', 'ges-funcoes-n1': 'habilidades', 'ges-funcoes-n2': 'funcoes', 'ges-funcoes-n3': 'funcoes', 'ges-funcoes-n4': 'mintzberg' },
      ligacoes: ['ges-swot', 'ges-controle', 'ges-racionalizacao'],
    },
    'ges-racionalizacao': {
      fichas: ['ges-racionalizacao'],
      titulo: 'Racionalização do trabalho e as primeiras teorias',
      edital: 'Específicas 402, item 15: Racionalização do trabalho.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Chiavenato, Maximiano, Cury), escrita de memória em 2026-12-22',
      naProva: 'Ligar autor à ideia e escolher a ferramenta certa para o problema do setor.',
      antes: [
        'Um setor está atrasado. Contratar mais gente é a primeira coisa a fazer?',
        'Que desenho mostra onde um pedido de material vai e volta entre salas?',
      ],
      ideia: 'Racionalizar é fazer o trabalho com **menos esforço e desperdício**: primeiro cortar o inútil, depois arrumar o que sobra, usando método e não palpite.',
      esquema: L(
        'Observar e medir',
        '  └─ A etapa é necessária? não ► eliminar',
        '        └─ Dá para juntar com outra? sim ► combinar',
        '              └─ A ordem e o lugar ajudam? não ► reordenar',
        '                    └─ Simplificar e padronizar'),
      termos: [
        ['Tempos e movimentos', 'observar a tarefa, cronometrar e tirar gestos inúteis.'],
        ['Padronização', 'todos fazem a tarefa do mesmo jeito definido.'],
        ['Especialização', 'cada pessoa cuida de uma parte pequena e fica boa nela.'],
        ['Fluxograma', 'desenho da sequência de etapas e decisões de um processo.'],
        ['QDT', 'quadro de distribuição do trabalho: quem gasta quantas horas em qual tarefa.'],
        ['Layout', 'arranjo físico de móveis, equipamentos e pessoas.'],
        ['Unidade de comando', 'cada pessoa recebe ordens de um só chefe.'],
      ],
      secoes: [
        {
          id: 'taylor-ford', titulo: '1. Taylor e Ford: a fábrica',
          texto: L(
            '**Taylor** (Administração Científica) olha a **tarefa** do operário. Propõe estudar tempos e movimentos, achar o melhor método, selecionar e treinar a pessoa, pagar por produção e separar quem **planeja** (gerência) de quem **executa**. O casal Gilbreth aprofundou o estudo dos movimentos.',
            '**Ford** leva a ideia à **produção em massa**: linha de montagem móvel, peças padronizadas, trabalho fragmentado. O produto vai até o trabalhador.',
            'Crítica comum: trata a pessoa como peça e aposta demais no dinheiro (o "homo economicus", homem movido a salário).'),
          pare: {
            p: 'Um setor pede que cada servidor invente o próprio modo de arquivar. Qual ideia de Taylor isso contraria?',
            r: 'O método padronizado, estudado e definido pela gerência, em lugar do improviso.',
          },
        },
        {
          id: 'outras', titulo: '2. Fayol, Weber e Mayo',
          texto: L(
            'Cada um olha um pedaço diferente. A banca troca o autor de lugar.',
            '**Hawthorne** (Mayo) começou testando a **iluminação**. A produção mudava por outros motivos: atenção recebida, grupo, relações. Daí a Escola das Relações Humanas, que **não** se apoia no cronômetro.'),
          quadro: {
            cab: ['Autor', 'Foco', 'Palavra-chave'],
            linhas: [
              ['**Taylor**', 'tarefa', 'tempos e movimentos'],
              ['**Fayol**', 'estrutura e direção', 'funções e 14 princípios (um só chefe, divisão do trabalho)'],
              ['**Weber**', 'burocracia', 'norma escrita, cargo, impessoalidade, mérito'],
              ['**Mayo**', 'pessoas e grupo', 'fator social, grupo informal'],
            ],
          },
          pare: {
            p: '"Obedece-se à regra e ao cargo, não à pessoa do chefe." De quem é a ideia?',
            r: 'Weber: autoridade racional-legal, própria da burocracia.',
          },
        },
        {
          id: 'ferramentas', titulo: '3. As ferramentas do setor',
          texto: L(
            'Primeiro pergunte **o que você quer enxergar**. Cada desenho responde a uma pergunta só.'),
          quadro: {
            cab: ['Quero ver', 'Uso'],
            linhas: [
              ['o caminho das etapas e decisões', 'fluxograma'],
              ['quem faz o quê e quanto tempo gasta', 'QDT'],
              ['cargos e quem manda em quem', 'organograma'],
              ['onde ficam coisas e pessoas', 'estudo de layout'],
              ['início, fim e duração de atividades', 'gráfico de Gantt'],
            ],
          },
          pare: {
            p: 'Na secretaria, uma pessoa faz quase tudo e outra fica parada parte do dia. Que ferramenta mostra isso?',
            r: 'O QDT, que cruza tarefas, pessoas e horas e revela sobrecarga e ociosidade.',
          },
        },
        {
          id: 'melhoria', titulo: '4. A ordem de atacar o problema',
          texto: L(
            'Antes de acelerar, informatizar ou contratar, pergunte: **por que esta etapa existe?** Automatizar uma tarefa inútil só faz o inútil mais depressa.',
            'A sequência usual é eliminar, combinar, reordenar e simplificar. Só então se mede a carga de trabalho e se decide o quadro de pessoal.',
            '**Formulários** entram na análise: campo repetido, via sem destino e assinatura sem função são desperdício.'),
          pare: {
            p: 'Um requerimento passa por três assinaturas que apenas dão "ciente". O que fazer primeiro?',
            r: 'Verificar se as assinaturas são necessárias e eliminar as que não decidem nada.',
          },
        },
      ],
      vizinho: 'O **modelo burocrático** de Weber aparece também na ficha de modelos de administração pública, ao lado do patrimonialista e do gerencial.',
      caso: {
        titulo: 'Fila no almoxarifado do campus',
        passos: [
          'Queixa: a entrega de material leva cinco dias.',
          'O fluxograma mostra o pedido impresso indo à direção duas vezes: a segunda ida não decide nada. **Eliminar**.',
          'Duas conferências do mesmo item, em salas diferentes: **combinar**.',
          'O material de maior saída está no fundo do depósito: mudar o **layout**.',
          'O QDT mostra um servidor digitando o que já está no sistema. Cortada a digitação, pedir estagiário deixa de ser a primeira resposta.',
        ],
      },
      banca: [
        ['fluxograma ↔ organograma', 'caminho do processo × hierarquia'],
        ['Taylor ↔ Fayol', 'tarefa, de baixo para cima × estrutura, de cima para baixo'],
        ['"Mayo estudou tempos e movimentos"', 'falso: estudou o efeito do grupo e das relações'],
        ['"Primeiro contrate, depois analise"', 'falso: primeiro elimine o desnecessário'],
      ],
      macete: 'Taylor = tarefa; Fayol = funções; Weber = regra; Mayo = gente.',
      checagem: [
        { tipo: 'escolha', p: 'A separação entre quem planeja o método e quem o executa é marca de:', alts: ['Taylor', 'Mayo', 'Weber', 'McGregor'],
          porque: 'Na Administração Científica, a gerência estuda e define o método; o operário o segue.', secao: 'taylor-ford' },
        { tipo: 'vf', p: 'A experiência de Hawthorne reforçou que só o salário explica a produtividade.', certa: false,
          porque: 'Ela destacou fatores sociais, como o grupo e a atenção recebida.', secao: 'outras' },
        { tipo: 'completar', p: 'Para ver onde um processo se ramifica em aprovar ou devolver, desenha-se um ____.', alts: ['fluxograma', 'organograma', 'cronograma', 'layout'],
          porque: 'O fluxograma representa etapas e pontos de decisão na ordem em que ocorrem.', secao: 'ferramentas' },
        { tipo: 'escolha', p: 'Aproximar a impressora de quem a usa o dia todo é melhoria de:', alts: ['layout', 'departamentalização', 'organograma', 'especialização'],
          porque: 'Layout é o arranjo físico; o objetivo aqui é reduzir deslocamento.', secao: 'ferramentas' },
        { tipo: 'vf', p: 'Informatizar uma etapa sem utilidade continua sendo desperdício.', certa: true,
          porque: 'A tecnologia só acelera o que já existe; primeiro se pergunta se a etapa é necessária.', secao: 'melhoria' },
        { tipo: 'escolha', p: 'A produção em massa com linha de montagem móvel é associada a:', alts: ['Ford', 'Fayol', 'Gantt', 'Weber'],
          porque: 'Ford padronizou peças e levou o produto até o trabalhador.', secao: 'taylor-ford' },
      ],
      mapa: { 'ges-racionalizacao-1': 'taylor-ford', 'ges-racionalizacao-2': 'ferramentas', 'ges-racionalizacao-3': 'ferramentas', 'ges-racionalizacao-4': 'outras', 'ges-racionalizacao-n1': 'ferramentas', 'ges-racionalizacao-n2': 'melhoria', 'ges-racionalizacao-n3': 'outras', 'ges-racionalizacao-n4': 'ferramentas' },
      ligacoes: ['ges-processos', 'ges-funcoes', 'ges-nap'],
    },
    'ges-pessoas': {
      fichas: ['ges-pessoas'],
      titulo: 'Motivação, liderança, competências e avaliação',
      edital: 'Específicas 402, item 16: Gestão de Pessoas.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 8,
      conferido: 'doutrina (Chiavenato, Robbins), escrita de memória em 2026-12-22',
      naProva: 'Reconhecer a teoria, o erro de avaliação ou o tipo de poder num caso.',
      antes: [
        'Um aumento de salário faz a pessoa gostar do trabalho por muito tempo?',
        'Se o avaliador lembra só do último mês, a nota do ano é justa?',
      ],
      ideia: 'Gerir pessoas é alinhar o que a organização precisa com o que as pessoas **sabem, fazem e querem**, motivando, liderando e avaliando sem distorção.',
      esquema: L(
        'Pessoa',
        '  ├─ o que a move: Maslow, ERC, Herzberg, Vroom',
        '  ├─ o que entrega: CHA (competência)',
        '  ├─ quem a influencia: liderança e poder',
        '  └─ como é medida: avaliação (cuidado com vieses)'),
      termos: [
        ['Motivação', 'a força que faz a pessoa agir e persistir.'],
        ['Competência (CHA)', 'conhecimento (saber), habilidade (saber fazer) e atitude (querer fazer).'],
        ['Liderança', 'capacidade de influenciar pessoas rumo a um objetivo.'],
        ['Viés', 'erro repetido de julgamento que puxa a nota para um lado.'],
        ['Clima', 'como as pessoas percebem o ambiente de trabalho agora.'],
        ['Feedback', 'retorno sobre o desempenho, para a pessoa corrigir ou manter.'],
      ],
      secoes: [
        {
          id: 'necessidades', titulo: '1. Maslow, ERC e McGregor',
          texto: L(
            '**Maslow**, de baixo para cima: fisiológicas, segurança, sociais (pertencer, ter amigos), **estima** (reconhecimento, respeito) e **autorrealização** (crescer até o próprio potencial). A necessidade já satisfeita deixa de motivar.',
            '**ERC**, de Alderfer: existência, relacionamento e crescimento. Várias podem agir juntas, e a frustração numa alta pode fazer a pessoa voltar a uma baixa.',
            '**McGregor:** são duas suposições do chefe. **Teoria X:** as pessoas evitam trabalho e precisam de controle. **Teoria Y:** buscam responsabilidade e se autocontrolam.'),
          pare: {
            p: 'Um servidor quer fazer mestrado para se desenvolver ao máximo, não por dinheiro nem aplauso. Qual degrau de Maslow?',
            r: 'Autorrealização: o desejo de realizar o próprio potencial. Estima seria querer ser reconhecido.',
          },
        },
        {
          id: 'herzberg-vroom', titulo: '2. Herzberg e Vroom',
          texto: L(
            '**Herzberg** separa dois grupos. O oposto da insatisfação não é satisfação: é **ausência de insatisfação**. Para motivar, ele sugere **enriquecer o cargo** (mais autonomia e desafio).',
            '**Vroom** (expectativa): a pessoa se esforça se acredita que o esforço gera desempenho, que o desempenho gera recompensa e que **valoriza** essa recompensa. Faltando um, a motivação cai.'),
          quadro: {
            cab: ['', 'Higiênicos', 'Motivacionais'],
            linhas: [
              ['Ligados a', 'ambiente do trabalho', 'o próprio trabalho'],
              ['Exemplos', 'salário, supervisão, condições, normas, colegas', 'realização, reconhecimento, responsabilidade, crescimento'],
              ['Efeito', 'evitam insatisfação', 'geram satisfação'],
            ],
          },
          pare: {
            p: 'A chefia oferece como prêmio um curso que a equipe não quer. Pela expectativa, o que falha?',
            r: 'A valência (o valor dado à recompensa): sem querer o prêmio, não há motivo para o esforço extra.',
          },
        },
        {
          id: 'lideranca', titulo: '3. Liderança e bases do poder',
          texto: L(
            '**Transacional:** troca (cumpriu, ganha; falhou, é corrigido). **Transformacional:** inspira, muda valores e amplia a visão. **Situacional** (Hersey e Blanchard): o estilo depende da maturidade do liderado.',
            'French e Raven descrevem de onde vem o poder. Os três primeiros da tabela vêm do **cargo**; os dois últimos, da **pessoa**.'),
          quadro: {
            cab: ['Poder', 'A pessoa obedece porque'],
            linhas: [
              ['Legítimo', 'o cargo dá o direito de mandar'],
              ['Recompensa', 'pode ganhar algo'],
              ['Coercitivo', 'teme punição'],
              ['Especialista', 'o outro domina o assunto'],
              ['Referência', 'admira e se identifica'],
            ],
          },
          pare: {
            p: 'Sem chefiar ninguém, um técnico é sempre consultado sobre o sistema de ponto. Que poder é esse?',
            r: 'De especialista: vem do conhecimento, não do cargo.',
          },
        },
        {
          id: 'competencias', titulo: '4. Competências, avaliação e clima',
          texto: L(
            '**Gestão por competências:** define as que a organização precisa, mede as que tem e age na **lacuna** (capacitar, alocar, selecionar). Liga pessoas à estratégia.',
            '**Avaliação 360 graus:** várias fontes (chefia, pares, subordinados, usuários e a própria pessoa). **180 graus**, em geral, chefia e avaliado.',
            '**Clima** é percepção do momento; **cultura** é o conjunto de crenças, mais duradouro.'),
          quadro: {
            cab: ['Erro', 'Como aparece'],
            linhas: [
              ['Halo', 'um traço marcante contamina as outras notas'],
              ['Recência', 'pesa demais o que aconteceu há pouco'],
              ['Tendência central', 'nota média para todos, para não se expor'],
              ['Leniência ou severidade', 'notas altas demais ou baixas demais'],
            ],
          },
          pare: {
            p: 'O chefe dá 5 em tudo a quem é muito simpático. Qual viés?',
            r: 'Halo: a simpatia contamina os demais critérios. Se desse 5 a toda a equipe, seria leniência.',
          },
        },
      ],
      vizinho: 'Recrutar é atrair candidatos; selecionar é escolher entre eles. No serviço público efetivo, a escolha se faz por concurso.',
      caso: {
        titulo: 'A coordenação de gestão de pessoas e o setor desanimado',
        passos: [
          'O setor de protocolo ganhou cadeiras novas e a queixa sumiu, mas o empenho não mudou: cadeira é fator **higiênico**.',
          'A CGP redesenha o trabalho: cada servidor acompanha o processo até o fim e apresenta melhorias (**motivacional**).',
          'Mapeia competências: conhecem a norma, mas erram no sistema. A lacuna é de **habilidade**: treino prático.',
          'Na avaliação, a chefia anota fatos ao longo do ano, contra a **recência**.',
          'Armadilha: a chefia propõe premiar todos com nota máxima para "motivar". Isso é leniência e apaga a informação.',
        ],
      },
      banca: [
        ['higiênico ↔ motivacional', 'evita queixa × gera satisfação'],
        ['X ↔ Y', 'desconfiança e controle × confiança e autonomia'],
        ['transacional ↔ transformacional', 'troca × inspiração'],
        ['estima ↔ autorrealização', 'ser reconhecido × realizar o potencial'],
      ],
      macete: 'Salário e sala só apagam incêndio; desafio e reconhecimento acendem a vontade.',
      checagem: [
        { tipo: 'escolha', p: 'Para Herzberg, a política de normas do órgão é um fator:', alts: ['higiênico', 'motivacional', 'de autorrealização', 'de valência'],
          porque: 'É parte do ambiente: ruim, gera queixa; boa, apenas não incomoda.', secao: 'herzberg-vroom' },
        { tipo: 'vf', p: 'O chefe que vigia cada passo por achar que ninguém quer trabalhar age conforme a Teoria Y.', certa: false,
          porque: 'Essa suposição é a Teoria X. A Y confia na responsabilidade das pessoas.', secao: 'necessidades' },
        { tipo: 'completar', p: 'Saber operar bem o sistema é, no CHA, ____.', alts: ['habilidade', 'conhecimento', 'atitude', 'clima'],
          porque: 'Habilidade é saber fazer. Conhecimento é a informação; atitude é a disposição.', secao: 'competencias' },
        { tipo: 'escolha', p: 'Obedecer a alguém apenas porque ocupa a direção é reconhecer o poder:', alts: ['legítimo', 'de especialista', 'de referência', 'transformacional'],
          porque: 'Legítimo é o poder formal, dado pelo cargo.', secao: 'lideranca' },
        { tipo: 'escolha', p: 'Um erro grave em novembro faz o avaliador esquecer dez meses bons. É o efeito de:', alts: ['recência', 'halo', 'tendência central', 'leniência'],
          porque: 'O fato recente pesa demais na nota do ano inteiro.', secao: 'competencias' },
        { tipo: 'vf', p: 'Na teoria ERC, uma pessoa pode buscar crescimento e relacionamento ao mesmo tempo.', certa: true,
          porque: 'Alderfer admite várias necessidades ativas, sem escada rígida.', secao: 'necessidades' },
      ],
      mapa: { 'ges-pessoas-1': 'herzberg-vroom', 'ges-pessoas-2': 'competencias', 'ges-pessoas-3': 'necessidades', 'ges-pessoas-4': 'herzberg-vroom', 'ges-pessoas-n1': 'lideranca', 'ges-pessoas-n2': 'herzberg-vroom', 'ges-pessoas-n3': 'competencias', 'ges-pessoas-n4': 'lideranca' },
      ligacoes: ['ges-cultura', 'ges-funcoes', 'ges-conflitos'],
    },
    'ges-cultura': {
      fichas: ['ges-cultura'],
      titulo: 'Cultura organizacional; homem, cultura e sociedade',
      edital: 'Específicas 402, item 18: Homem, Cultura e Sociedade; item 4: Cultura, aprendizagem e mudança organizacional.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Schein, Robbins, Chiavenato, noções de antropologia), escrita de memória em 2026-12-22',
      naProva: 'Classificar o nível de Schein e separar pares: cultura × clima, etnocentrismo × relativismo.',
      antes: [
        'O mural e o crachá de um campus já revelam no que as pessoas de lá acreditam?',
        'Os costumes de um povo vêm no sangue ou se aprendem?',
      ],
      ideia: 'Cultura é o **jeito aprendido e compartilhado** de um grupo pensar e agir. Na organização, parte se vê e a parte que mais manda fica escondida.',
      esquema: L(
        'Níveis de Schein (do visível ao fundo)',
        '  Artefatos: o que se vê e ouve',
        '    └─ Valores declarados: o que se diz defender',
        '          └─ Pressupostos básicos: o que ninguém discute'),
      termos: [
        ['Artefato', 'sinal visível da cultura: roupa, sala, ritual, linguagem.'],
        ['Valor declarado', 'princípio que o grupo afirma seguir.'],
        ['Pressuposto básico', 'crença tão natural que ninguém a percebe nem questiona.'],
        ['Socialização', 'aprender as normas e costumes do grupo em que se entra ou cresce.'],
        ['Subcultura', 'jeito próprio de um setor ou grupo dentro da cultura maior.'],
        ['Clima', 'a percepção e o humor das pessoas num certo momento.'],
      ],
      secoes: [
        {
          id: 'schein', titulo: '1. Os três níveis de Schein',
          texto: L(
            'O teste: **vejo, ouço dizer ou só percebo pelo comportamento repetido?**',
            'Exemplo de leitura: salas sem porta podem indicar abertura ou vigilância. Só conversando e observando condutas se descobre.',
            'Quando o discurso e a prática divergem, a prática costuma revelar o pressuposto. O artefato se enxerga fácil, mas é difícil de **interpretar**: o mesmo mural pode ter sentidos diferentes.'),
          quadro: {
            cab: ['Nível', 'Como se percebe', 'Exemplo'],
            linhas: [
              ['Artefatos', 'vê-se e ouve-se', 'portas abertas, cerimônia anual'],
              ['Valores declarados', 'lê-se e ouve-se em discursos', '"aqui a inovação vem primeiro"'],
              ['Pressupostos básicos', 'inferidos da conduta repetida', '"errar acaba com a carreira"'],
            ],
          },
          pare: {
            p: 'O plano fala em "trabalho em equipe", mas cada um esconde o que sabe para não perder espaço. O que é o medo de perder espaço?',
            r: 'Pressuposto básico: crença não dita que de fato orienta a conduta. A frase do plano é valor declarado.',
          },
        },
        {
          id: 'organizacao', titulo: '2. Força, clima, subculturas e entrada de novatos',
          texto: L(
            '**Cultura forte:** valores centrais aceitos intensamente e por muitos. Coordena sem precisar de tanta regra, mas pode **resistir** a mudar.',
            '**Subculturas** convivem com a cultura dominante (o setor de TI, os laboratórios). A existência delas não apaga a cultura comum.',
            'A cultura se transmite por histórias, ritos, símbolos, linguagem e pelo exemplo dos líderes. A **socialização** do servidor começa antes da posse e continua ao longo da carreira.'),
          quadro: {
            cab: ['', 'Cultura', 'Clima'],
            linhas: [
              ['É', 'crenças e valores', 'percepção do ambiente'],
              ['Duração', 'longa, muda devagar', 'curta, muda mais depressa'],
              ['Pergunta', 'como as coisas são feitas aqui?', 'como você está se sentindo aqui?'],
            ],
          },
          pare: {
            p: 'Depois de um mês de sobrecarga, a satisfação despencou e voltou ao normal no semestre seguinte. Cultura ou clima?',
            r: 'Clima: é o humor do momento, que oscila sem mudar as crenças de fundo.',
          },
        },
        {
          id: 'antropologia', titulo: '3. Homem, cultura e sociedade',
          texto: L(
            'Aqui o sentido é antropológico: cultura é **tudo o que se aprende** em sociedade, e não a herança biológica. Ela varia entre grupos e muda com o tempo.',
            '**Cultura material:** objetos e técnicas. **Imaterial:** ideias, crenças, valores, normas, saberes.'),
          quadro: {
            cab: ['Conceito', 'Ideia'],
            linhas: [
              ['Endoculturação (ou enculturação)', 'aprender a cultura do próprio grupo'],
              ['Aculturação', 'mudança pelo contato entre culturas'],
              ['Etnocentrismo', 'julgar o outro pelo meu padrão, visto como superior'],
              ['Relativismo cultural', 'entender o costume no contexto de quem o pratica'],
              ['Diversidade', 'convivência de modos de vida diferentes'],
            ],
          },
          pare: {
            p: 'Um visitante chama de "atrasada" a festa tradicional de uma comunidade porque na cidade dele não é assim. Que atitude é?',
            r: 'Etnocentrismo: usa o próprio padrão como régua para julgar o outro.',
          },
        },
      ],
      vizinho: 'Mudar a cultura é o último passo de Kotter ("ancorar na cultura"), assunto da ficha de mudança organizacional.',
      caso: {
        titulo: 'Professores novos chegam ao campus',
        passos: [
          'Eles veem o hall com trabalhos de alunos e a sala de reunião sem cabeceira: **artefatos**.',
          'Na acolhida, ouvem que "todos aqui colaboram": **valor declarado**.',
          'Com o tempo, percebem que ninguém pede ajuda, porque pedir soa como fraqueza: **pressuposto básico**.',
          'Aprendem isso nas conversas de corredor: é **socialização**, mesmo informal.',
          'Armadilha: trocar o mural não muda a crença. A direção precisa agir sobre condutas, exemplos e o que é premiado.',
        ],
      },
      banca: [
        ['valor declarado ↔ pressuposto básico', 'o que se diz × o que se crê sem discutir'],
        ['cultura ↔ clima', 'crenças duradouras × percepção do momento'],
        ['aculturação ↔ endoculturação', 'contato entre culturas × aprender a própria'],
        ['"Cultura forte é sempre boa"', 'falso: pode travar mudança necessária'],
      ],
      macete: 'Vejo = artefato. Dizem = valor. Fazem sem pensar = pressuposto.',
      checagem: [
        { tipo: 'escolha', p: 'Uma cerimônia anual de entrega de medalhas é, para Schein:', alts: ['artefato', 'valor declarado', 'pressuposto básico', 'clima'],
          porque: 'Ritual é algo que se observa; o significado mais fundo exige interpretação.', secao: 'schein' },
        { tipo: 'vf', p: 'Quando há subculturas fortes, a organização deixa de ter cultura dominante.', certa: false,
          porque: 'As subculturas convivem com os valores centrais partilhados.', secao: 'organizacao' },
        { tipo: 'completar', p: 'A mudança produzida pelo contato prolongado entre dois povos chama-se ____.', alts: ['aculturação', 'endoculturação', 'etnocentrismo', 'socialização'],
          porque: 'Aculturação vem do contato; endoculturação é aprender a cultura do próprio grupo.', secao: 'antropologia' },
        { tipo: 'vf', p: 'O clima organizacional costuma mudar mais depressa que a cultura.', certa: true,
          porque: 'Clima é percepção do momento; cultura são crenças formadas ao longo do tempo.', secao: 'organizacao' },
        { tipo: 'escolha', p: 'O nível de Schein mais difícil de observar e de mudar é o dos:', alts: ['pressupostos básicos', 'artefatos', 'valores declarados', 'símbolos visíveis'],
          porque: 'São crenças inconscientes, tidas como óbvias pelo grupo.', secao: 'schein' },
        { tipo: 'escolha', p: 'Procurar entender um ritual a partir da lógica do povo que o realiza é:', alts: ['relativismo cultural', 'etnocentrismo', 'aculturação', 'determinismo biológico'],
          porque: 'O relativismo analisa o costume em seu contexto, sem usar o próprio padrão como régua.', secao: 'antropologia' },
      ],
      mapa: { 'ges-cultura-1': 'schein', 'ges-cultura-2': 'schein', 'ges-cultura-3': 'organizacao', 'ges-cultura-4': 'schein', 'ges-cultura-n1': 'organizacao', 'ges-cultura-n2': 'schein', 'ges-cultura-n3': 'organizacao', 'ges-cultura-n4': 'antropologia', 'ges-cultura-n5': 'antropologia' },
      ligacoes: ['ges-mudanca', 'ges-pessoas'],
    },
    'ges-comunicacao': {
      fichas: ['ges-comunicacao'],
      titulo: 'Comunicação organizacional e trabalho em equipe',
      edital: 'Específicas 402, item 32: Comunicação interna e externa; relacionamento interpessoal e trabalho em equipe.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Robbins, Chiavenato, Tuckman), escrita de memória em 2026-12-22',
      naProva: 'Dar nome à barreira, à direção da mensagem ou à fase da equipe a partir de um caso.',
      antes: [
        'Se o e-mail foi enviado, a comunicação aconteceu?',
        'Uma equipe que acabou de parar de brigar já está rendendo?',
      ],
      ideia: 'Comunicar só se completa quando o outro **entende**; e um grupo só vira equipe quando passa a ter meta comum e responsabilidade partilhada.',
      esquema: L(
        'Emissor ► codifica ► canal ► decodifica ► Receptor',
        '   ▲              (ruído atrapalha)          │',
        '   └──────────────── feedback ───────────────┘'),
      termos: [
        ['Ruído', 'qualquer coisa que atrapalha ou distorce a mensagem.'],
        ['Feedback', 'a resposta do receptor, que mostra o que ele entendeu.'],
        ['Canal', 'o meio usado: conversa, telefone, e-mail, mural.'],
        ['Rede informal', 'a conversa fora do organograma, o "corredor".'],
        ['Sinergia', 'o conjunto rende mais que a soma das partes.'],
        ['Jargão', 'vocabulário próprio de um grupo, opaco para os de fora.'],
      ],
      secoes: [
        {
          id: 'processo', titulo: '1. O processo e os canais',
          texto: L(
            'A mensagem sai do emissor, é posta em palavras ou sinais (**codificação**), viaja por um canal e é interpretada (**decodificação**). A falha pode estar em qualquer ponto.',
            '**Ruído** não é resposta: resposta é **feedback**, necessário mesmo em mensagem escrita.',
            '**Canal rico** (face a face) permite ver reação e ajustar na hora: use em assunto delicado ou ambíguo. **Canal pobre** (aviso, boletim) serve a informação simples e repetitiva.',
            'Gestos, tom e postura (**não verbal**) podem contradizer as palavras. A **escuta ativa** presta atenção, pergunta e repete com as próprias palavras o que entendeu.',
            'Comunicação **interna** vai aos servidores; **externa**, à comunidade, outros órgãos e imprensa.'),
          pare: {
            p: 'A direção vai anunciar a extinção de um setor. Mural ou reunião?',
            r: 'Reunião: assunto sensível pede canal rico, com chance de perguntas e reação.',
          },
        },
        {
          id: 'direcoes', titulo: '2. Direções e redes',
          texto: L(
            'Siga a mensagem no organograma.',
            'Nas redes: **cadeia** segue a hierarquia; **roda** passa tudo por uma pessoa central; **todos os canais** permite que todos falem com todos. A rede informal existe sempre; o gestor convive com ela e combate boatos com informação clara.'),
          quadro: {
            cab: ['Direção', 'Caminho', 'Exemplo'],
            linhas: [
              ['Descendente', 'chefia para equipe', 'portaria, orientação'],
              ['Ascendente', 'equipe para chefia', 'relatório, sugestão, queixa'],
              ['Lateral (horizontal)', 'mesmo nível', 'duas seções acertam um prazo'],
              ['Diagonal', 'níveis e áreas diferentes', 'técnico consulta direto o diretor de outra área'],
            ],
          },
          pare: {
            p: 'A equipe responde a um questionário e o resultado vai à reitoria. Qual direção?',
            r: 'Ascendente: parte de baixo e chega ao nível superior.',
          },
        },
        {
          id: 'barreiras', titulo: '3. Barreiras',
          texto: L(
            'Pergunte **quem** causa o problema: quem envia, quem recebe ou o volume.'),
          quadro: {
            cab: ['Barreira', 'O que acontece'],
            linhas: [
              ['Filtragem', 'quem envia esconde ou suaviza'],
              ['Percepção seletiva', 'quem recebe capta o que quer ou espera'],
              ['Sobrecarga', 'há mais informação do que dá para processar'],
              ['Linguagem ou jargão', 'palavras que o outro não entende'],
              ['Emoções', 'raiva ou medo distorcem a leitura'],
            ],
          },
          pare: {
            p: 'Nervoso com uma cobrança, o servidor lê um e-mail neutro como ameaça. Qual barreira?',
            r: 'Emoções: o estado de ânimo muda a interpretação da mensagem.',
          },
        },
        {
          id: 'equipe', titulo: '4. Equipe e as fases de Tuckman',
          texto: L(
            '**Grupo** soma trabalhos individuais, com responsabilidade de cada um. **Equipe** tem meta comum, habilidades que se completam, sinergia e responsabilidade **conjunta**. Bom relacionamento pede respeito, escuta e críticas ao trabalho, não à pessoa.'),
          quadro: {
            cab: ['Fase', 'O que se vê'],
            linhas: [
              ['Formação', 'conhecer-se, incerteza sobre o objetivo'],
              ['Tormenta', 'disputa por papéis e liderança'],
              ['Normatização', 'regras e papéis aceitos, coesão'],
              ['Desempenho', 'energia voltada para entregar'],
              ['Encerramento', 'entrega final e dispersão (grupos temporários)'],
            ],
          },
          pare: {
            p: 'A comissão já trabalha afinada, entregando as etapas no prazo. Que fase?',
            r: 'Desempenho: não basta ter regras combinadas, o grupo já está produzindo.',
          },
        },
      ],
      vizinho: 'Redação oficial (ofício, ata, padrões) é outra matéria: aqui importa o processo de comunicação, não a forma do documento.',
      caso: {
        titulo: 'Novo sistema de reserva de salas',
        passos: [
          'A diretoria manda um comunicado cheio de siglas: **descendente**, com barreira de **jargão**.',
          'Ninguém responde e a chefia conclui que todos entenderam. Armadilha: sem **feedback** não se sabe.',
          'Surge o boato de que salas serão fechadas: **rede informal**. Responde-se com informação clara.',
          'Numa reunião, a equipe pergunta e sugere ajustes: **ascendente**, em canal rico.',
          'O grupo de trabalho discute quem treina quem (**tormenta**), combina as regras (**normatização**) e passa a atender (**desempenho**).',
        ],
      },
      banca: [
        ['ruído ↔ feedback', 'atrapalha × responde'],
        ['filtragem ↔ percepção seletiva', 'no emissor × no receptor'],
        ['normatização ↔ desempenho', 'combinar regras × produzir'],
        ['"Todo grupo é equipe"', 'falso: equipe tem responsabilidade coletiva'],
      ],
      macete: 'Quem envia filtra; quem recebe seleciona.',
      checagem: [
        { tipo: 'escolha', p: 'O barulho de obra que impede ouvir a orientação é um exemplo de:', alts: ['ruído', 'feedback', 'filtragem', 'canal'],
          porque: 'Ruído é tudo que interfere na mensagem no caminho.', secao: 'processo' },
        { tipo: 'vf', p: 'O acerto de horário entre a secretaria e a biblioteca, de mesmo nível, é comunicação descendente.', certa: false,
          porque: 'Entre iguais é lateral (horizontal). Descendente vai da chefia à equipe.', secao: 'direcoes' },
        { tipo: 'completar', p: 'Na rede em ____, toda a informação passa por uma pessoa central.', alts: ['roda', 'cadeia', 'todos os canais', 'diagonal'],
          porque: 'Na roda, o centro concentra; em todos os canais, não há intermediário.', secao: 'direcoes' },
        { tipo: 'escolha', p: 'O gestor omite do relatório os atrasos para não desagradar a reitoria. É:', alts: ['filtragem', 'sobrecarga', 'percepção seletiva', 'escuta ativa'],
          porque: 'Quem envia manipula o conteúdo para agradar quem recebe.', secao: 'barreiras' },
        { tipo: 'vf', p: 'Haver discussão sobre papéis no começo de uma equipe é esperado no modelo de Tuckman.', certa: true,
          porque: 'É a fase de tormenta, que antecede o acordo sobre regras.', secao: 'equipe' },
        { tipo: 'escolha', p: 'O resultado conjunto maior que a soma dos individuais chama-se:', alts: ['sinergia', 'coesão', 'amplitude', 'normatização'],
          porque: 'Sinergia é o ganho que só aparece quando os esforços se combinam.', secao: 'equipe' },
      ],
      mapa: { 'ges-comunicacao-1': 'equipe', 'ges-comunicacao-2': 'barreiras', 'ges-comunicacao-3': 'direcoes', 'ges-comunicacao-4': 'processo', 'ges-comunicacao-n1': 'processo', 'ges-comunicacao-n2': 'equipe', 'ges-comunicacao-n3': 'processo', 'ges-comunicacao-n4': 'barreiras' },
      ligacoes: ['ges-conflitos', 'ges-pessoas'],
    },
    'ges-conflitos': {
      fichas: ['ges-conflitos'],
      titulo: 'Gestão de conflitos e negociação',
      edital: 'Específicas 402, item 33: Gestão de Conflitos; item 4: Comportamento, mediação e comunicação organizacional.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Thomas e Kilmann, Robbins, Fisher e Ury), escrita de memória em 2026-12-22',
      naProva: 'Caso para nomear o estilo, o resultado (ganha ou perde) ou o papel do terceiro.',
      antes: [
        'Uma discussão entre colegas sempre piora o trabalho?',
        'Dividir ao meio é o mesmo que os dois ganharem?',
      ],
      ideia: 'Conflito é o choque entre interesses, ideias ou pessoas. O objetivo não é sumir com todo conflito, mas **escolher o jeito de lidar** que a situação pede.',
      esquema: L(
        'Cooperação alta │ Acomodação        Colaboração',
        '        média   │          Compromisso',
        'Cooperação baixa│ Evitação          Competição',
        '                └──── Assertividade baixa ► alta'),
      termos: [
        ['Assertividade', 'o quanto a pessoa busca o próprio interesse.'],
        ['Cooperação', 'o quanto ela busca atender o interesse do outro.'],
        ['Conflito funcional', 'o que ajuda o grupo a decidir melhor.'],
        ['Mediação', 'um terceiro ajuda as partes a construir o acordo, sem impor.'],
        ['Arbitragem', 'um terceiro escolhido pelas partes decide.'],
        ['MASA (ou BATNA)', 'a melhor alternativa que você tem se não houver acordo.'],
      ],
      secoes: [
        {
          id: 'tipos', titulo: '1. Nem todo conflito faz mal',
          texto: L(
            'Fontes comuns: recursos escassos, metas incompatíveis, papéis mal definidos, falhas de comunicação e diferenças pessoais.',
            'A visão antiga tratava todo conflito como erro a evitar. A atual aceita que ele é natural e que, na dose certa, tira o grupo da acomodação.',
            '**Funcional** melhora o resultado; **disfuncional** atrapalha.'),
          quadro: {
            cab: ['Tipo', 'Sobre o quê', 'Efeito usual'],
            linhas: [
              ['Tarefa', 'o conteúdo e a meta do trabalho', 'moderado, pode ajudar'],
              ['Processo', 'como fazer e quem faz', 'útil só em nível baixo'],
              ['Relacionamento', 'antipatia entre pessoas', 'quase sempre prejudica'],
            ],
          },
          pare: {
            p: 'Dois docentes divergem sobre qual método de avaliação é melhor e testam os dois. Que conflito é?',
            r: 'De tarefa, funcional: discute ideias e pode melhorar a decisão.',
          },
        },
        {
          id: 'estilos', titulo: '2. Os cinco estilos (Thomas e Kilmann)',
          texto: L(
            'Meça duas coisas: **quanto defendo o meu** (assertividade) e **quanto atendo o do outro** (cooperação). Nenhum estilo é o melhor em toda situação.'),
          quadro: {
            cab: ['Estilo', 'Assert. / Coop.', 'Quando serve'],
            linhas: [
              ['Competição', 'alta / baixa', 'emergência, decisão impopular necessária'],
              ['Colaboração', 'alta / alta', 'interesses importantes e há tempo'],
              ['Compromisso', 'média / média', 'prazo curto, forças parecidas'],
              ['Evitação', 'baixa / baixa', 'assunto trivial ou ânimos quentes'],
              ['Acomodação', 'baixa / alta', 'errei, ou o tema importa mais ao outro'],
            ],
          },
          pare: {
            p: 'Um chefe percebe que errou e aceita a proposta da equipe. Qual estilo?',
            r: 'Acomodação: cede o próprio ponto e atende o do outro.',
          },
        },
        {
          id: 'resultados', titulo: '3. Quem ganha e quem perde',
          texto: L(
            '**Ganha-ganha:** os interesses dos dois são atendidos (colaboração). **Ganha-perde:** um leva tudo (competição). **Perde-perde:** ambos saem pior.',
            'O compromisso costuma ser descrito como ganho e perda parcial para cada lado, e há autores que o chamam de perde-perde. Pela letra de Thomas-Kilmann, ele é solução intermediária.',
            'O resultado **muda com o tempo**: uma imposição que parecia vitória de um lado pode gerar retaliação e terminar em prejuízo para os dois.'),
          pare: {
            p: 'Duas áreas travam a compra de um equipamento até o dinheiro voltar ao orçamento geral. Que resultado?',
            r: 'Perde-perde: nenhuma das duas fica com o equipamento.',
          },
        },
        {
          id: 'negociacao', titulo: '4. Negociação e terceiros',
          texto: L(
            '**Distributiva:** bolo fixo, o que um ganha o outro perde. **Integrativa:** procura aumentar o bolo atendendo aos interesses.',
            '**Negociação por princípios** (Harvard): separar as pessoas do problema; focar **interesses**, não posições; criar opções; usar critérios objetivos. Conhecer a própria MASA evita aceitar acordo pior que não fechar.',
            'Com terceiro: o **mediador** facilita; o **conciliador** também pode sugerir soluções; o **árbitro** decide.'),
          pare: {
            p: '"Quero a sala de manhã" e "preciso de tomada trifásica". Qual é posição e qual é interesse?',
            r: 'Querer a sala de manhã é posição; precisar da tomada é interesse, e talvez outra sala resolva.',
          },
        },
      ],
      vizinho: 'A mediação e a conciliação na Administração têm lei própria (Lei 13.140/2015), que aqui não é cobrada em detalhe.',
      caso: {
        titulo: 'A van do campus para duas visitas técnicas',
        passos: [
          'Dois cursos pedem a van no mesmo dia: recurso escasso, conflito de **tarefa**.',
          'O coordenador pergunta o motivo, não só o pedido (**interesses**).',
          'Um curso depende da data da empresa; o outro aceita a tarde.',
          'Acertam ida de manhã para um e à tarde para o outro, ambos completos: **colaboração**, ganha-ganha.',
          'Se cada curso só pudesse fazer metade da visita, seria **compromisso**.',
        ],
      },
      banca: [
        ['colaboração ↔ compromisso', 'os dois atendidos × cada um cede'],
        ['evitação ↔ acomodação', 'ninguém é atendido × o outro é atendido'],
        ['mediação ↔ arbitragem', 'ajuda a acordar × decide'],
        ['"Todo conflito deve ser eliminado"', 'falso: o funcional ajuda'],
      ],
      macete: 'Imponho, cedo, fujo, divido ou resolvo junto: competição, acomodação, evitação, compromisso, colaboração.',
      checagem: [
        { tipo: 'escolha', p: 'Baixa assertividade e baixa cooperação definem a:', alts: ['evitação', 'acomodação', 'competição', 'colaboração'],
          porque: 'Quem evita não defende o próprio interesse nem atende o do outro.', secao: 'estilos' },
        { tipo: 'vf', p: 'Na arbitragem, o terceiro apenas facilita a conversa e as partes decidem.', certa: false,
          porque: 'Isso é mediação. O árbitro decide.', secao: 'negociacao' },
        { tipo: 'completar', p: 'A negociação que trata o valor em disputa como fixo é a ____.', alts: ['distributiva', 'integrativa', 'colaborativa', 'por princípios'],
          porque: 'Na distributiva, o ganho de um é a perda do outro.', secao: 'negociacao' },
        { tipo: 'escolha', p: 'Um conflito sobre antipatia pessoal entre dois colegas é de:', alts: ['relacionamento', 'tarefa', 'processo', 'natureza funcional'],
          porque: 'Envolve as pessoas, não o conteúdo do trabalho, e tende a prejudicar.', secao: 'tipos' },
        { tipo: 'vf', p: 'Uma solução imposta que leva o perdedor a retaliar pode terminar prejudicando os dois.', certa: true,
          porque: 'O ganha-perde inicial vira perde-perde com o passar do tempo.', secao: 'resultados' },
        { tipo: 'escolha', p: 'O estilo indicado quando há tempo e os dois interesses são importantes demais para ceder é:', alts: ['colaboração', 'compromisso', 'evitação', 'acomodação'],
          porque: 'Colaboração busca atender por inteiro aos dois, o que exige tempo.', secao: 'estilos' },
      ],
      mapa: { 'ges-conflitos-1': 'estilos', 'ges-conflitos-2': 'estilos', 'ges-conflitos-3': 'estilos', 'ges-conflitos-4': 'tipos', 'ges-conflitos-n1': 'tipos', 'ges-conflitos-n2': 'resultados', 'ges-conflitos-n3': 'negociacao', 'ges-conflitos-n4': 'estilos' },
      ligacoes: ['ges-comunicacao', 'ges-mudanca'],
    },
    'ges-mudanca': {
      fichas: ['ges-mudanca'],
      titulo: 'Mudança organizacional',
      edital: 'Específicas 402, item 4: Cultura, aprendizagem e mudança organizacional.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Lewin, Kotter, Kotter e Schlesinger, Robbins), escrita de memória em 2026-12-22',
      naProva: 'Achar a etapa de Lewin ou o passo de Kotter no caso, e a estratégia contra a resistência.',
      antes: [
        'Se o sistema novo foi instalado e funcionou, a mudança terminou?',
        'Quem resiste a uma mudança está sempre errado?',
      ],
      ideia: 'Mudar uma organização é **soltar o jeito antigo, implantar o novo e firmá-lo**, lidando com a resistência em vez de ignorá-la.',
      esquema: L(
        'Lewin: descongelar ► mudar ► recongelar',
        '              forças que impulsionam ► │ ◄ forças que restringem'),
      termos: [
        ['Mudança incremental', 'ajuste aos poucos, sem mexer na essência.'],
        ['Mudança transformacional', 'alteração profunda de estratégia, estrutura ou cultura.'],
        ['Resistência', 'reação contrária das pessoas, aberta ou silenciosa.'],
        ['Coalizão', 'grupo de pessoas influentes que conduz a mudança.'],
        ['Ancorar', 'fixar o novo jeito para que não se desfaça.'],
        ['Agente de mudança', 'quem conduz e facilita o processo.'],
      ],
      secoes: [
        {
          id: 'lewin', titulo: '1. Lewin e o campo de forças',
          texto: L(
            'A mudança pode ser **incremental** (ajustes graduais) ou **transformacional** (profunda). Lewin descreve três etapas, nesta ordem.',
            '**Campo de forças:** a situação fica parada quando o que empurra equilibra o que segura. Para mudar, aumente as forças **impulsionadoras** ou, melhor para evitar tensão, **reduza as restritivas**.'),
          quadro: {
            cab: ['Etapa', 'O que se faz', 'Pista'],
            linhas: [
              ['Descongelamento', 'mostrar por que o atual não serve', 'convencer, preparar'],
              ['Mudança (movimento)', 'aprender e pôr o novo em prática', 'treinar, implantar'],
              ['Recongelamento', 'transformar em hábito e regra', 'normas, recompensas, acompanhamento'],
            ],
          },
          pare: {
            p: 'A reitoria publica resolução que torna obrigatório o novo fluxo já testado e passa a acompanhar o uso. Que etapa?',
            r: 'Recongelamento: a norma e o acompanhamento firmam o que já foi implantado.',
          },
        },
        {
          id: 'kotter', titulo: '2. Os oito passos de Kotter',
          texto: L(
            'A ordem importa: urgência vem **primeiro**; cultura vem **por último**. A banca embaralha as pontas.',
            '- 1. Criar senso de urgência',
            '- 2. Formar a coalizão de liderança',
            '- 3. Criar a visão e a estratégia',
            '- 4. Comunicar a visão',
            '- 5. Dar poder para agir, removendo obstáculos',
            '- 6. Gerar vitórias de curto prazo',
            '- 7. Consolidar os ganhos e produzir mais mudança',
            '- 8. Ancorar as novas práticas na cultura',
            'Os primeiros passos equivalem ao descongelar de Lewin; o último, ao recongelar.'),
          pare: {
            p: 'A equipe do projeto consegue que a direção acabe com uma assinatura que travava o novo processo. Qual passo?',
            r: 'Passo 5: remover obstáculos para que as pessoas possam agir.',
          },
        },
        {
          id: 'resistencia', titulo: '3. Por que resistem e o que fazer',
          texto: L(
            'Causas: medo do desconhecido, hábito, receio de perder poder, renda ou posição, falta de informação e de confiança. A resistência também pode **apontar defeitos reais** no projeto.',
            'Kotter e Schlesinger listam seis abordagens, das mais participativas às mais forçadas.'),
          quadro: {
            cab: ['Abordagem', 'Usar quando'],
            linhas: [
              ['Educação e comunicação', 'falta informação ou há boato'],
              ['Participação e envolvimento', 'os afetados têm conhecimento ou força para barrar'],
              ['Facilitação e apoio', 'há dificuldade de adaptação: treino, escuta'],
              ['Negociação', 'um grupo perde e pede contrapartida'],
              ['Manipulação e cooptação', 'atalho arriscado: destrói a confiança'],
              ['Coerção', 'urgência extrema; último recurso'],
            ],
          },
          pare: {
            p: 'Servidores querem a mudança, mas travam no sistema novo e ficam ansiosos. Qual abordagem?',
            r: 'Facilitação e apoio: o problema é adaptação, não falta de informação.',
          },
        },
        {
          id: 'aprendizagem', titulo: '4. Organização que aprende',
          texto: L(
            '**Aprendizagem organizacional** é o conhecimento das pessoas virar prática do grupo, que fica mesmo quando alguém sai.',
            'Argyris e Schön separam o **circuito simples** (corrige o erro mantendo a regra) do **circuito duplo** (questiona a própria regra).',
            'Peter Senge aponta cinco disciplinas: domínio pessoal, modelos mentais, visão compartilhada, aprendizagem em equipe e **pensamento sistêmico**, a quinta, que integra as outras.'),
          pare: {
            p: 'Formulários voltam com erro. A chefia, em vez de só devolvê-los, pergunta se o formulário precisa existir. Que circuito?',
            r: 'Duplo: põe em dúvida a regra, não apenas o erro cometido dentro dela.',
          },
        },
      ],
      vizinho: 'Cultura organizacional (níveis de Schein) e liderança transformacional andam junto, mas têm fichas próprias.',
      caso: {
        titulo: 'Atendimento ao estudante passa a ser por agendamento',
        passos: [
          'A chefia mostra o tempo médio de espera e as reclamações: **urgência**, descongelamento.',
          'Junta registro, assistência estudantil e TI: **coalizão**.',
          'Alguns temem perder autonomia. Ouvidos, apontam que há aluno sem internet, e o balcão é mantido para eles: **participação**, com falha real corrigida.',
          'Treino e implantação: **mudança**. A queda da fila no primeiro curso é divulgada: **vitória de curto prazo**.',
          'Norma interna, rotina e acolhimento de novatos usam o agendamento: **recongelamento**. Comemorar e desmontar tudo antes disso é a armadilha.',
        ],
      },
      banca: [
        ['descongelar ↔ recongelar', 'preparar × consolidar'],
        ['urgência ↔ ancoragem', 'primeiro passo × último'],
        ['facilitação ↔ negociação', 'apoio e treino × troca de vantagens'],
        ['"A resistência é sempre irracional"', 'falso: pode revelar falha do projeto'],
      ],
      macete: 'Lewin é gelo: derrete, molda, congela.',
      checagem: [
        { tipo: 'escolha', p: 'Treinar os servidores e começar a usar o novo sistema corresponde, em Lewin, a:', alts: ['mudança', 'descongelamento', 'recongelamento', 'ancoragem'],
          porque: 'É o movimento: aprender e praticar o novo.', secao: 'lewin' },
        { tipo: 'vf', p: 'No campo de forças, diminuir as forças restritivas é um modo de fazer a mudança avançar.', certa: true,
          porque: 'O equilíbrio se rompe quando o que segura fica menor que o que empurra.', secao: 'lewin' },
        { tipo: 'completar', p: 'No modelo de Kotter, o oitavo passo é ancorar as novas práticas na ____.', alts: ['cultura', 'coalizão', 'urgência', 'visão'],
          porque: 'Só quando vira parte do jeito de ser da organização a mudança não volta atrás.', secao: 'kotter' },
        { tipo: 'escolha', p: 'Um boato de que haverá demissões alimenta a resistência. A primeira abordagem é:', alts: ['educação e comunicação', 'coerção', 'manipulação', 'negociação'],
          porque: 'O problema é informação falsa, e se resolve esclarecendo.', secao: 'resistencia' },
        { tipo: 'vf', p: 'Para Kotter, comunicar a visão vem antes de formar a coalizão.', certa: false,
          porque: 'A coalizão é o passo 2; a visão é criada no 3 e comunicada no 4.', secao: 'kotter' },
        { tipo: 'escolha', p: 'Trocar o papel do setor inteiro, a estrutura e a estratégia de uma vez é mudança:', alts: ['transformacional', 'incremental', 'operacional', 'de clima'],
          porque: 'É profunda e atinge a essência; a incremental faz ajustes graduais.', secao: 'lewin' },
      ],
      mapa: { 'ges-mudanca-1': 'lewin', 'ges-mudanca-2': 'lewin', 'ges-mudanca-3': 'kotter', 'ges-mudanca-4': 'resistencia', 'ges-mudanca-n1': 'lewin', 'ges-mudanca-n2': 'lewin', 'ges-mudanca-n3': 'resistencia', 'ges-mudanca-n4': 'kotter' },
      ligacoes: ['ges-cultura', 'ges-conflitos'],
    },
    //FIM
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
