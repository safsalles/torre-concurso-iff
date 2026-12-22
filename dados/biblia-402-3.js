// Bíblia (leitura por assunto): específicas 402, lote 3.
(function (raiz) {
const BIBLIA = {
'ges-politicas': {
  fichas: ['ges-politicas'],
  titulo: 'Políticas públicas: ciclo, tipos e modelos de decisão',
  edital: 'Específicas 402, item 1: o ciclo das políticas públicas (construção de agenda, formulação da política, processo decisório, implementação e avaliação)',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 7,
  conferido: 'doutrina (Secchi, Lowi, Kingdon, Lindblom), escrita de memória em 2026-12-22; sem lei a conferir',
  naProva: 'Um caso curto para você dizer a etapa do ciclo, o tipo de Lowi ou o modelo de decisão.',
  antes: [
    'Um problema que todo mundo vê vira automaticamente política do governo?',
    'Quem executa uma política só cumpre o que foi escrito?'
  ],
  ideia: 'Política pública é a **resposta do governo a um problema coletivo**; estuda-se em etapas (o **ciclo**), mas na vida real elas se misturam.',
  esquema: 'Problema\n └─ 1. Agenda (entra na lista do governo)\n     └─ 2. Formulação (desenha opções)\n         └─ 3. Decisão (escolhe uma)\n             └─ 4. Implementação (executa)\n                 └─ 5. Avaliação (julga) ──► corrigir, manter ou extinguir\nMonitoramento: acompanha a etapa 4, o tempo todo',
  termos: [
    ['Agenda', 'a lista de temas que o governo resolve levar a sério.'],
    ['Ator', 'quem influencia a política: governo, servidores, empresas, sindicatos, mídia, cidadãos.'],
    ['Implementação', 'transformar a decisão em ação concreta.'],
    ['Ex ante / ex post', 'antes / depois. Avaliação ex ante vem antes de executar.'],
    ['Stakeholder', 'parte interessada: quem ganha, perde ou interfere.'],
    ['Incremental', 'mudança aos poucos, a partir do que já existe.']
  ],
  secoes: [
    {
      id: 'ciclo',
      titulo: '1. As etapas do ciclo',
      artigos: 'modelo de estudo (Secchi e outros)',
      texto: 'Cada etapa responde a uma pergunta. A banca descreve a cena e pede o nome.\nAlguns autores separam a **identificação do problema** antes da agenda e a **extinção** no fim. A lista do edital é: agenda, formulação, processo decisório, implementação e avaliação.\nAtenção: o ciclo é um **modelo didático**. As etapas se sobrepõem, voltam atrás e nem sempre seguem a ordem. Frase com "ordem fixa" é falsa.',
      quadro: {
        cab: ['Etapa', 'Pergunta', 'Pista no enunciado'],
        linhas: [
          ['Agenda', 'o governo vai cuidar disso?', '"passou a ser prioridade"'],
          ['Formulação', 'quais as saídas possíveis?', '"elaborou propostas, estimou custos"'],
          ['Decisão', 'qual saída fica?', '"o conselho aprovou a opção"'],
          ['Implementação', 'como fazer acontecer?', '"as equipes passaram a executar"'],
          ['Avaliação', 'funcionou?', '"julgou os resultados"']
        ]
      },
      pare: {
        p: 'A reitoria já reconheceu que falta moradia estudantil e agora compara aluguel social, alojamento próprio e auxílio em dinheiro. Qual etapa?',
        r: 'Formulação: o problema já está na agenda e ainda não se escolheu a saída.'
      }
    },
    {
      id: 'agenda',
      titulo: '2. Agenda e a janela de oportunidade',
      artigos: 'Kingdon; Cobb e Elder',
      texto: 'Há muito problema e pouca atenção. Por isso a agenda se divide:\n- **Agenda sistêmica** (ou pública): o que a sociedade discute.\n- **Agenda governamental** (ou institucional): o que o governo está olhando.\n- **Agenda decisória**: o que está pronto para ser decidido.\nPara **Kingdon**, três **fluxos** (correntes) andam separados: o dos **problemas** (o que é visto como problema), o das **soluções** (ideias já prontas, à espera) e o da **política** (humor do país, troca de governo, pressão de grupos). Quando se juntam, abre-se a **janela de oportunidade**, que dura pouco. Quem aproveita para empurrar sua ideia é o **empreendedor de políticas**.',
      pare: {
        p: 'Um grupo tem há anos um projeto pronto de energia solar. Uma crise de energia coincide com a posse de uma direção favorável. O que aconteceu, para Kingdon?',
        r: 'Abriu-se a janela de oportunidade: problema, solução e política se juntaram, e o tema entra na agenda.'
      }
    },
    {
      id: 'decisao',
      titulo: '3. Como se decide',
      artigos: 'Simon, Lindblom, Cohen-March-Olsen',
      texto: 'Quatro modelos. O que muda é quanta razão e quanta informação cada um supõe.',
      quadro: {
        cab: ['Modelo', 'Autor', 'Ideia'],
        linhas: [
          ['Racional', 'visão clássica', 'compara todas as opções e escolhe a melhor'],
          ['Racionalidade limitada', 'Simon', 'falta tempo e informação: aceita a primeira opção satisfatória'],
          ['Incremental', 'Lindblom', 'pequenos ajustes sobre o que já existe, negociados'],
          ['Lata de lixo', 'Cohen, March e Olsen', 'soluções prontas procuram problemas; decisão meio ao acaso']
        ]
      },
      pare: {
        p: 'O orçamento de extensão deste ano repete o do ano passado com 4% de reajuste e dois pequenos remanejamentos. Que modelo?',
        r: 'Incremental: parte do que já existe e muda pouco, sem rediscutir tudo.'
      }
    },
    {
      id: 'implementacao',
      titulo: '4. Implementação, monitoramento e avaliação',
      artigos: 'abordagens top-down e bottom-up',
      texto: 'Duas formas de olhar a implementação:\n- **Top-down** (de cima para baixo): quem decide no topo desenha, a ponta executa. Falha é desvio do plano.\n- **Bottom-up** (de baixo para cima): quem está na ponta interpreta, adapta e, assim, **também faz a política**. Lipsky chama esses agentes de **burocratas de nível de rua** (professor, atendente, assistente social): têm contato direto com o público e margem de escolha.\n**Monitoramento:** acompanhar **durante** a execução, de modo contínuo, para corrigir.\n**Avaliação:** julgar o mérito. Pode ser **ex ante** (antes: viabilidade), **in itinere** (no meio) ou **ex post** (depois). Conferir toda semana se as entregas saíram é monitorar, mesmo que se compare com metas.',
      pare: {
        p: 'No balcão, o atendente decide na hora quais casos podem entregar documento depois. Que abordagem explica melhor o peso dele na política?',
        r: 'A bottom-up: o burocrata de nível de rua usa a margem de escolha e molda o que o público de fato recebe.'
      }
    },
    {
      id: 'tipos',
      titulo: '5. Os quatro tipos de Lowi',
      artigos: 'tipologia de Lowi (1964, 1972)',
      texto: 'Pergunta que separa: **quem ganha e quem paga?** Para Lowi, a política pública define a disputa política: cada tipo gera um tipo de conflito. A redistributiva é a mais conflituosa.',
      quadro: {
        cab: ['Tipo', 'O que faz', 'Exemplo'],
        linhas: [
          ['Distributiva', 'benefício a um grupo ou lugar; custo diluído entre todos', 'quadra para um bairro'],
          ['Redistributiva', 'tira de um grupo para dar a outro', 'imposto progressivo que financia benefício'],
          ['Regulatória', 'impõe regra, proibição ou padrão', 'limite de ruído'],
          ['Constitutiva', 'regra sobre as regras: quem decide e como', 'reforma do sistema eleitoral']
        ]
      },
      pare: {
        p: 'Um regimento novo muda quem tem voto no conselho do campus. Que tipo é?',
        r: 'Constitutiva: mexe nas regras de quem decide, e não distribui bem nem impõe conduta ao público.'
      }
    }
  ],
  vizinho: 'Avaliação **por tipo e critério** (processo, resultado, impacto; eficácia, eficiência) é a ficha de avaliação de políticas. Aqui basta saber **quando** se avalia.',
  caso: {
    titulo: 'No IF: a evasão no curso noturno',
    passos: [
      'Estudantes reclamam do ônibus que para de circular antes do fim da aula. O assunto ainda é só **agenda pública**.',
      'A evasão sobe no mesmo semestre em que a prefeitura troca de gestão e a direção já tinha um estudo de transporte. Os três fluxos se juntam: o tema entra na **agenda decisória**.',
      'A equipe desenha três saídas: mudar o horário, pedir nova linha, pagar auxílio. É **formulação**.',
      'O conselho aprova o novo horário: **decisão**.',
      'Na prática, professores ajustam a última aula para atividade remota. É a ponta moldando a política (**bottom-up**).',
      'Toda semana conta-se a presença (**monitoramento**); no fim do ano julga-se o efeito na evasão (**avaliação ex post**).'
    ]
  },
  banca: [
    ['Formulação ↔ decisão', 'desenhar opções não é escolher uma.'],
    ['Monitoramento ↔ avaliação', 'acompanhar durante não é julgar o mérito.'],
    ['Racional ↔ incremental', '"compara todas as alternativas" é racional, nunca incremental.'],
    ['Distributiva ↔ redistributiva', 'custo diluído contra um grupo que perde.'],
    ['"As etapas são rígidas e sucessivas"', 'falso: o ciclo é modelo.']
  ],
  macete: '**Lowi:** regra = regulatória; quem decide = constitutiva; tira de um = redistributiva; todos pagam = distributiva.',
  checagem: [
    { tipo: 'escolha', p: 'Uma norma passa a exigir extintor de um modelo específico em todas as cantinas. É política:', alts: ['regulatória', 'distributiva', 'redistributiva', 'constitutiva'], porque: 'Impõe padrão de conduta a quem tem cantina. Regra e proibição são regulatórias.', secao: 'tipos' },
    { tipo: 'escolha', p: 'O gestor aceita a primeira proposta que atende ao mínimo, por falta de tempo para estudar as demais. O modelo é o da:', alts: ['racionalidade limitada', 'racionalidade completa', 'escolha por sorteio', 'tipologia de Lowi'], porque: 'Para Simon, com informação e tempo limitados busca-se o satisfatório, e não o ótimo.', secao: 'decisao' },
    { tipo: 'vf', p: 'Na visão bottom-up, a política fica pronta quando é aprovada e a execução não altera o seu conteúdo.', certa: false, porque: 'É o contrário: quem executa interpreta e adapta, e assim também faz a política.', secao: 'implementacao' },
    { tipo: 'vf', p: 'Para Kingdon, um tema tende a entrar na agenda quando problema, solução e clima político se encontram.', certa: true, porque: 'É a janela de oportunidade do modelo dos múltiplos fluxos.', secao: 'agenda' },
    { tipo: 'completar', p: 'Estimar, antes de começar, se um programa é viável é avaliação ___.', alts: ['ex ante', 'ex post', 'de impacto', 'somativa'], porque: 'Ex ante é "de antes": nada foi executado ainda.', secao: 'implementacao' },
    { tipo: 'escolha', p: 'Secretaria estima custo e efeito de quatro saídas para um problema já assumido pelo governo. A etapa é:', alts: ['formulação', 'agenda', 'implementação', 'avaliação ex post'], porque: 'Desenhar e comparar opções é formular; escolher vem depois.', secao: 'ciclo' }
  ],
  mapa: {
    'ges-politicas-1': 'ciclo',
    'ges-politicas-2': 'tipos',
    'ges-politicas-3': 'implementacao',
    'ges-politicas-4': 'ciclo',
    'ges-politicas-n1': 'implementacao',
    'ges-politicas-n2': 'implementacao',
    'ges-politicas-n3': 'agenda',
    'ges-politicas-n4': 'tipos'
  },
  ligacoes: ['ges-avaliacao', 'ges-corrupcao', 'ges-redes']
},
'ges-avaliacao': {
  fichas: ['ges-avaliacao'],
  titulo: 'Avaliação de políticas públicas e indicadores',
  edital: 'Específicas 402, item 1: indicadores de políticas públicas e avaliação de políticas públicas',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 7,
  conferido: 'doutrina (Cohen e Franco, Januzzi, critérios do CAD/OCDE de 2019), escrita de memória em 2026-12-22; sem lei a conferir',
  naProva: 'Um caso de IF para classificar a avaliação, ou um critério trocado pelo vizinho (eficácia × eficiência × efetividade).',
  antes: [
    'Entregar tudo o que foi prometido prova que a política mudou a vida de alguém?',
    'Uma avaliação pode ser feita com a política ainda em andamento?'
  ],
  ideia: 'Avaliar é **julgar o valor de uma política com dados**; o nome da avaliação muda conforme o que se olha, quando se olha e quem olha.',
  esquema: 'Cadeia da política\n  insumo ► processo ► produto ► resultado ► impacto\n  (verba)  (aulas)    (formados) (empregados) (mudança causada)\nQuando? antes (ex ante) | durante (formativa) | no fim (somativa)\nQuem?   interna | externa | mista | participativa',
  termos: [
    ['Indicador', 'um número que representa algo que se quer acompanhar, como a taxa de evasão.'],
    ['Meta', 'o valor que se quer atingir, com prazo.'],
    ['Linha de base', 'a medida de antes da política, para comparar depois.'],
    ['Grupo de controle (ou de comparação)', 'pessoas parecidas que não receberam a política.'],
    ['Formativa / somativa', 'ajuda a corrigir durante / dá o veredito no fim.'],
    ['CAD/OCDE', 'comitê de um organismo internacional cuja lista de critérios é muito usada.']
  ],
  secoes: [
    {
      id: 'objeto',
      titulo: '1. O que se avalia: processo, resultado, impacto',
      artigos: 'classificação por objeto',
      texto: 'A pergunta que separa é: **olho o caminho, a entrega ou a mudança causada?**\n**Impacto** exige isolar a causa: comparar com o que teria acontecido **sem** a política (o contrafactual), usando grupo de comparação e linha de base. Contar formados não prova que o curso causou o emprego.',
      quadro: {
        cab: ['Avaliação', 'Pergunta', 'Exemplo'],
        linhas: [
          ['De processo', 'está sendo executada como planejado?', 'turmas abriram no prazo? quem se inscreveu?'],
          ['De resultados', 'entregou o previsto e cumpriu metas?', 'quantos concluíram o curso'],
          ['De impacto', 'a mudança veio da política?', 'renda dos alunos contra a de quem não cursou']
        ]
      },
      pare: {
        p: 'Um relatório informa que 92% das oficinas previstas foram realizadas e 600 pessoas certificadas. Isso mostra impacto?',
        r: 'Não. São execução e resultados: falta comparar a vida dos participantes com a de um grupo semelhante que ficou de fora.'
      }
    },
    {
      id: 'momento',
      titulo: '2. Quando e quem avalia',
      artigos: 'classificações por momento, função e agente',
      texto: '**Momento:** *ex ante* (antes, para decidir se vale a pena); *in itinere* ou concomitante (durante); *ex post* (depois).\n**Função:** a **formativa** acompanha para **melhorar**; a **somativa** julga para **decidir** se continua, amplia ou encerra.\n**Agente** (quem faz):\n- **Interna:** a própria organização. Conhece o contexto, mas pode ser parcial.\n- **Externa:** gente de fora. Mais isenta, conhece menos a rotina.\n- **Mista:** as duas juntas.\n- **Participativa:** inclui os beneficiários no julgamento.',
      pare: {
        p: 'No último mês, uma consultoria sem vínculo com o campus julga o programa para a reitoria decidir se o renova. Classifique por função e agente.',
        r: 'Somativa (julga para decidir) e externa (feita por quem é de fora).'
      }
    },
    {
      id: 'criterios',
      titulo: '3. Critérios: a pergunta de cada um',
      artigos: 'CAD/OCDE (2019) e doutrina',
      texto: 'O CAD/OCDE usa seis: relevância, coerência, eficácia, eficiência, impacto e sustentabilidade. A doutrina brasileira junta a **efetividade** (mudar de fato a realidade), muito próxima de impacto. E a banca soma a **economicidade** (gastar menos na compra do insumo, sem perder qualidade).',
      quadro: {
        cab: ['Critério', 'Pergunta'],
        linhas: [
          ['Relevância', 'responde a uma necessidade real?'],
          ['Coerência', 'combina com outras políticas ou briga com elas?'],
          ['Eficácia', 'atingiu os objetivos e metas?'],
          ['Eficiência', 'quanto entregou pelo que gastou?'],
          ['Impacto / efetividade', 'que mudança produziu na vida das pessoas?'],
          ['Sustentabilidade', 'o benefício dura depois do fim do apoio?']
        ]
      },
      pare: {
        p: 'Dois campi formaram 100 alunos cada, mas um gastou a metade. Que critério os diferencia?',
        r: 'Eficiência: mesma entrega com menos recurso. A eficácia é igual nos dois.'
      }
    },
    {
      id: 'indicadores',
      titulo: '4. Indicadores',
      artigos: 'Januzzi e doutrina de gestão pública',
      texto: 'Indicadores acompanham cada elo da cadeia:\n- **Insumo:** o que se gasta (verba, servidores).\n- **Processo:** como se trabalha (dias para pagar um auxílio).\n- **Produto:** o que sai (bolsas pagas).\n- **Resultado:** o efeito sobre o público (permanência dos bolsistas).\n- **Impacto:** a mudança mais ampla e de longo prazo (renda na região).\nUm bom indicador é **válido** (mede mesmo o que diz medir), **confiável** (fonte segura, mesmo cálculo), **sensível** (muda quando a realidade muda), **simples** de entender e **comparável** no tempo.\nUm indicador não é a política: se só se cobra o número, a equipe pode melhorar o número sem melhorar o serviço.',
      pare: {
        p: '"Valor gasto por aluno atendido" e "alunos que conseguiram emprego" medem a mesma coisa?',
        r: 'Não. O primeiro relaciona insumo e entrega (eficiência); o segundo mede resultado para o público.'
      }
    }
  ],
  vizinho: 'No **ciclo de políticas**, monitoramento é o acompanhamento contínuo durante a execução; avaliação é o julgamento de mérito. No **BSC** e no controle estratégico, o indicador mede a organização, não a política.',
  caso: {
    titulo: 'No IF: o restaurante estudantil',
    passos: [
      'Antes de abrir, a direção estima demanda, custo e alternativas: **ex ante**.',
      'Registra a evasão e a frequência daquele ano: **linha de base**.',
      'Nos primeiros meses, verifica filas, horários e quem usa, e ajusta o turno: **processo**, **formativa**.',
      'No fim do ano, conta 40 mil refeições servidas contra meta de 35 mil: **eficaz** em produto.',
      'O custo por refeição ficou 20% acima de campi parecidos: problema de **eficiência**. A meta batida não esconde isso.',
      'Para saber se reduziu a evasão, compara usuários com estudantes de perfil semelhante sem acesso: **impacto**.'
    ]
  },
  banca: [
    ['Eficácia ↔ eficiência', 'meta cumprida contra recurso bem usado.'],
    ['Eficácia ↔ efetividade', 'cumprir a meta não garante mudar a realidade.'],
    ['Resultado ↔ impacto', 'só o impacto exige comparação para isolar a causa.'],
    ['Formativa ↔ somativa', 'corrigir durante contra julgar no fim.'],
    ['"Avaliação externa é sempre melhor"', 'falso: ganha isenção, mas perde conhecimento do contexto.']
  ],
  macete: '**Eficiência = custo; eficácia = meta; efetividade = efeito.**',
  checagem: [
    { tipo: 'escolha', p: 'A biblioteca atingiu a meta de 500 empréstimos por mês gastando o triplo do previsto. Ela foi:', alts: ['eficaz, mas ineficiente', 'eficiente, mas ineficaz', 'eficaz e eficiente', 'ineficaz e ineficiente'], porque: 'Meta cumprida é eficácia; gasto excessivo para a mesma entrega é falta de eficiência.', secao: 'criterios' },
    { tipo: 'vf', p: 'Avaliação formativa é a que dá o julgamento final sobre continuar ou encerrar o programa.', certa: false, porque: 'Essa é a somativa. A formativa serve para corrigir durante a execução.', secao: 'momento' },
    { tipo: 'completar', p: 'A medida feita antes da política, para comparar depois, chama-se linha de ___.', alts: ['base', 'chegada', 'comando', 'produção'], porque: 'Sem linha de base não há com o que comparar a situação posterior.', secao: 'objeto' },
    { tipo: 'escolha', p: '"Número de computadores entregues" é indicador de:', alts: ['produto', 'insumo', 'impacto', 'processo'], porque: 'É o que saiu da ação. Insumo é o que se gasta; impacto é a mudança ampla.', secao: 'indicadores' },
    { tipo: 'vf', p: 'Os beneficiários tomarem parte no julgamento da política caracteriza a avaliação participativa.', certa: true, porque: 'A participativa inclui quem recebe a política, e não só técnicos.', secao: 'momento' },
    { tipo: 'escolha', p: 'Encerrado o financiamento, a horta comunitária continuou funcionando. O critério atendido é:', alts: ['sustentabilidade', 'relevância', 'coerência', 'economicidade'], porque: 'Sustentabilidade é o benefício durar depois do apoio.', secao: 'criterios' }
  ],
  mapa: {
    'ges-avaliacao-1': 'objeto',
    'ges-avaliacao-2': 'objeto',
    'ges-avaliacao-3': 'momento',
    'ges-avaliacao-4': 'objeto',
    'ges-avaliacao-n1': 'momento',
    'ges-avaliacao-n2': 'objeto',
    'ges-avaliacao-n3': 'criterios',
    'ges-avaliacao-n4': 'criterios'
  },
  ligacoes: ['ges-politicas', 'ges-resultados', 'ges-bsc']
},
'ges-estado': {
  fichas: ['ges-estado'],
  titulo: 'Tipos de Estado: do patrimonial ao regulador',
  edital: 'Específicas 402, item 1: o Estado oligárquico e patrimonial, o Estado autoritário e burocrático, o Estado do bem-estar, o Estado regulador',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 6,
  conferido: 'doutrina (Weber, Bresser-Pereira, PDRAE de 1995), escrita de memória em 2026-12-22; agências reguladoras conferidas na Lei 13.848/2019 (planalto.gov.br, mesma data)',
  naProva: 'Uma descrição de época ou de país para você dar o nome do Estado, muitas vezes com um dado que sugere o nome errado.',
  antes: [
    'Um país com muitas leis é, por isso, um "Estado regulador"?',
    'Um governo pode ter concurso público e, ao mesmo tempo, ser uma ditadura?'
  ],
  ideia: 'Cada tipo de Estado responde de um jeito a duas perguntas: **quem manda** e **o que o Estado faz pelas pessoas**.',
  esquema: 'No Brasil, em linhas gerais\n  Oligárquico e patrimonial   (até 1930)\n    └─ Autoritário e burocrático (era Vargas; regime militar)\n         └─ Traços de bem-estar (direitos sociais; CF 1988)\n              └─ Regulador (anos 1990: privatizações e agências)\nAs fases se sobrepõem: traços antigos sobrevivem',
  termos: [
    ['Oligarquia', 'governo de poucos grupos poderosos.'],
    ['Patrimonialismo', 'tratar o que é público como propriedade de quem manda.'],
    ['Racional-legal', 'poder que se apoia em regras escritas e impessoais (Weber).'],
    ['Bem-estar (welfare state)', 'Estado que garante serviços e proteção social como direito.'],
    ['Agência reguladora', 'autarquia especial que faz regras e fiscaliza um setor.'],
    ['Publicização', 'passar serviços não exclusivos a entidades privadas sem fins lucrativos.']
  ],
  secoes: [
    {
      id: 'patrimonial',
      titulo: '1. Oligárquico e patrimonial',
      artigos: 'Brasil: Colônia à Primeira República',
      texto: 'O poder fica com **poucas famílias e elites locais**. Não há separação clara entre o bolso do governante e o cofre público.\nMarcas: cargo distribuído por **favor** ou parentesco, troca de apoio por benefício, **coronelismo** (chefe local que controla votos), nepotismo.\n**Oligárquico** fala de **quem manda** (poucos). **Patrimonial** fala de **como trata o público** (como seu). Andam juntos, mas não são sinônimos.\nO patrimonialismo não acabou por decreto: aparece hoje como prática, dentro de órgãos com concurso e norma.',
      pare: {
        p: 'Um prefeito usa a máquina da prefeitura para reformar a própria fazenda. Que traço aparece?',
        r: 'Patrimonial: o bem público é tratado como propriedade do governante.'
      }
    },
    {
      id: 'burocratico',
      titulo: '2. Autoritário e burocrático',
      artigos: 'Brasil: 1930 em diante; DASP (1938); 1964-1985',
      texto: 'São duas ideias coladas:\n- **Autoritário** é o **regime**: poder centralizado, pouca liberdade, sem controle pela sociedade.\n- **Burocrático** é a **forma de administrar**: regra escrita, hierarquia, carreira, mérito e impessoalidade (tratar todos do mesmo modo).\nNo Brasil, o marco é o **DASP** (Departamento Administrativo do Serviço Público), criado em **1938**, no governo Vargas, para padronizar compras, pessoal e orçamento. No regime militar, a administração cresceu e ganhou o **Decreto-Lei 200/1967**, que descentralizou para a administração indireta.\nBurocracia **não nasce autoritária**: democracias também são burocráticas. Os dois aparecem juntos numa fase da história.',
      pare: {
        p: 'Concurso, manual de procedimentos e imprensa censurada: que parte é "burocrático" e que parte é "autoritário"?',
        r: 'Concurso e manual são o burocrático (forma de administrar); a censura é o autoritário (regime).'
      }
    },
    {
      id: 'bem-estar',
      titulo: '3. O Estado do bem-estar',
      artigos: 'Europa do pós-guerra; Brasil, CF 1988',
      texto: 'O Estado **financia e, muitas vezes, presta diretamente** saúde, educação, previdência e assistência, como **direito**, pago por tributos. Também intervém na economia para sustentar o emprego (linha de Keynes).\nContraste com o **Estado liberal** clássico: este se limita a garantir ordem, contratos e propriedade.\nNo Brasil, a Constituição de 1988 ampliou os direitos sociais; muitos autores falam em bem-estar **incompleto**, porque o direito está escrito mas o serviço nem sempre chega.\nA partir dos anos 1970 e 1980, a **crise fiscal** (gasto maior que a capacidade de pagar) pôs esse modelo em xeque e abriu caminho para as reformas.',
      pare: {
        p: 'O governo mantém hospital gratuito para todos, com médicos servidores. Que Estado isso ilustra?',
        r: 'O do bem-estar: o próprio Estado financia e presta o serviço como direito.'
      }
    },
    {
      id: 'regulador',
      titulo: '4. O Estado regulador',
      artigos: 'PDRAE (1995); Lei 13.848/2019',
      texto: 'O Estado **produz menos** e **regula mais**: privatiza e concede serviços, e passa a fazer regras e fiscalizar por **agências** (energia, telecomunicações, saúde suplementar).\nA agência não tem subordinação hierárquica e seus dirigentes têm **mandato** (Lei 13.848/2019, art. 3º).\nRegular não é abandonar: o Estado continua responsável pela qualidade, pelo preço e pelo acesso.\nO **PDRAE** (Plano Diretor da Reforma do Aparelho do Estado, 1995) divide o Estado em quatro setores: **núcleo estratégico** (decide), **atividades exclusivas** (fiscalizar, arrecadar, policiar), **serviços não exclusivos** (ensino, saúde, pesquisa, que podem ir a organizações sociais) e **produção para o mercado** (empresas, candidatas à privatização).',
      pare: {
        p: 'A empresa privada leva energia às casas e uma autarquia fixa tarifas e multa falhas. Que Estado?',
        r: 'Regulador: o particular presta, o Estado faz a regra e fiscaliza.'
      }
    },
    {
      id: 'comparar',
      titulo: '5. Como separar na prova',
      artigos: 'quadro-resumo',
      texto: 'Leia o caso procurando **quem manda** e **quem presta o serviço**. Os outros detalhes costumam ser isca: "há muitas leis" não faz um Estado regulador.',
      quadro: {
        cab: ['Estado', 'Pista decisiva'],
        linhas: [
          ['Oligárquico e patrimonial', 'poucos mandam; público vira privado'],
          ['Autoritário e burocrático', 'poder concentrado; norma e carreira'],
          ['Do bem-estar', 'o Estado presta e garante direitos sociais'],
          ['Regulador', 'o particular presta; o Estado normatiza e fiscaliza']
        ]
      },
      pare: {
        p: 'Qual é a pergunta que separa o Estado do bem-estar do regulador?',
        r: 'Quem presta o serviço: no bem-estar, o próprio Estado; no regulador, em grande parte particulares fiscalizados.'
      }
    }
  ],
  vizinho: '**Modelos de administração** (patrimonialista, burocrático, gerencial) falam do **jeito de administrar**; **tipos de Estado** falam do **papel do Estado**. O gerencial costuma acompanhar o Estado regulador, mas não é a mesma coisa.',
  caso: {
    titulo: 'No IF: a linha do tempo numa aula de integração',
    passos: [
      'A CGP mostra uma portaria antiga em que o diretor é escolhido por indicação de um chefe político: **traço patrimonial**.',
      'Depois, um manual padroniza compras e exige concurso: **burocrático**. O fato de o país estar sem eleições naquele ano é o lado **autoritário**, e não vem do manual.',
      'Em seguida, a expansão de vagas gratuitas, pagas por impostos e dadas por servidores: **bem-estar** (o Estado presta).',
      'Por fim, o campus contrata internet de operadora privada, fiscalizada por agência: **regulador**.',
      'A armadilha: alguém diz que o IF é "regulador porque tem regimento". Ter norma é burocracia; regular é controlar um setor em que outros prestam.'
    ]
  },
  banca: [
    ['Regulador ↔ bem-estar', 'fiscalizar quem presta contra prestar diretamente.'],
    ['Burocrático ↔ patrimonial', 'regra impessoal contra favor pessoal.'],
    ['Autoritário ↔ burocrático', 'regime contra forma de administrar.'],
    ['Liberal ↔ bem-estar', '"garante só ordem e propriedade" é liberal.'],
    ['"Um tipo eliminou por completo o anterior"', 'falso: os traços convivem.']
  ],
  macete: '**Quem presta?** O Estado: bem-estar. O particular, vigiado pelo Estado: regulador.',
  checagem: [
    { tipo: 'escolha', p: 'Cargos públicos repartidos entre parentes de grandes proprietários indicam um Estado:', alts: ['oligárquico e patrimonial', 'do bem-estar', 'regulador', 'liberal e democrático'], porque: 'Poucos grupos mandam e usam o cargo como coisa própria.', secao: 'patrimonial' },
    { tipo: 'vf', p: 'O DASP, de 1938, é marco da implantação do modelo burocrático no Brasil.', certa: true, porque: 'Criado no governo Vargas para padronizar e profissionalizar a administração.', secao: 'burocratico' },
    { tipo: 'vf', p: 'No Estado regulador, o Poder Público deixa de ter responsabilidade sobre o serviço concedido.', certa: false, porque: 'Continua responsável: faz as regras e fiscaliza quem presta.', secao: 'regulador' },
    { tipo: 'completar', p: 'No PDRAE, ensino, saúde e pesquisa são serviços não ___ do Estado.', alts: ['exclusivos', 'essenciais', 'gratuitos', 'regulados'], porque: 'Podem ser prestados também por particulares e por organizações sociais.', secao: 'regulador' },
    { tipo: 'escolha', p: 'O modelo posto em xeque pela crise fiscal dos anos 1970 e 1980 foi o do:', alts: ['bem-estar', 'patrimonialismo colonial', 'regulador', 'coronelismo'], porque: 'O gasto com serviços e intervenção superou a capacidade de financiar.', secao: 'bem-estar' },
    { tipo: 'escolha', p: 'Poder centralizado, eleições suspensas e carreiras com normas detalhadas caracterizam o Estado:', alts: ['autoritário e burocrático', 'oligárquico e patrimonial', 'do bem-estar', 'regulador'], porque: 'Regime concentrado (autoritário) administrado por regras e carreiras (burocrático).', secao: 'comparar' }
  ],
  mapa: {
    'ges-estado-1': 'patrimonial',
    'ges-estado-2': 'burocratico',
    'ges-estado-3': 'regulador',
    'ges-estado-4': 'bem-estar',
    'ges-estado-n1': 'comparar',
    'ges-estado-n2': 'bem-estar',
    'ges-estado-n3': 'burocratico',
    'ges-estado-n4': 'comparar'
  },
  ligacoes: ['ges-nap', 'ges-institucional']
},
'ges-nap': {
  fichas: ['ges-nap'],
  titulo: 'Modelos de administração pública',
  edital: 'Específicas 402, itens 1 e 5: modelo racional-legal ao paradigma pós-burocrático; a nova administração pública',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 7,
  conferido: 'doutrina (Weber, Bresser-Pereira, PDRAE de 1995, Denhardt e Denhardt), escrita de memória em 2026-12-22',
  naProva: 'Um comportamento de chefe ou de setor para você dizer o modelo; a troca comum é controle antes × depois e cliente × cidadão.',
  antes: [
    'Burocracia, para quem a criou como teoria, era um defeito ou uma solução?',
    'O concurso público sumiu com a reforma gerencial?'
  ],
  ideia: 'Os modelos são respostas a problemas sucessivos: a **burocracia** combate o uso privado do poder, o **gerencialismo** combate a lentidão e o **Novo Serviço Público** devolve o cidadão à decisão.',
  esquema: 'Patrimonialista (o público é do chefe)\n └─► Burocrático (regra e mérito; controle ANTES)\n      └─► Gerencial (resultado e autonomia; controle DEPOIS)\n           └─► Novo Serviço Público (cidadão decide junto)\nPós-burocrático: tudo o que vem depois da burocracia rígida\nNa prática, os modelos convivem',
  termos: [
    ['A priori / a posteriori', 'controle antes do ato / controle depois, pelo resultado.'],
    ['Impessoalidade', 'tratar pela regra, sem olhar quem é a pessoa.'],
    ['Disfunção', 'efeito ruim e não desejado de algo que foi criado para o bem.'],
    ['Nova Gestão Pública (NPM)', 'nome internacional do gerencialismo: ferramentas da empresa no governo.'],
    ['Accountability', 'dever de prestar contas e responder pelo que fez.'],
    ['Contrato de gestão', 'acordo que dá autonomia em troca de metas.']
  ],
  secoes: [
    {
      id: 'patrimonialista',
      titulo: '1. Patrimonialista',
      artigos: 'Brasil: até os anos 1930 como modelo dominante',
      texto: 'O governante trata o Estado como **extensão da casa**. O público e o privado se confundem.\nSinais: **nepotismo** (empregar parentes), troca de favores, bens oficiais usados como próprios, cargos como prêmio.\nNão é um modelo que alguém defenda em manual: é o **problema** que a burocracia veio resolver. Continua aparecendo como prática.',
      pare: {
        p: 'Um coordenador só libera o carro oficial a quem é seu amigo. Que traço é esse?',
        r: 'Patrimonialista: o bem público é distribuído como se fosse dele, por relação pessoal.'
      }
    },
    {
      id: 'burocratico',
      titulo: '2. Burocrático (racional-legal)',
      artigos: 'Weber; DASP (1938)',
      texto: 'Para **Max Weber**, a burocracia é a forma **racional** de organizar: o poder vem da **lei**, e não da pessoa.\nMarcas: normas escritas, hierarquia, divisão de tarefas, carreira, seleção por mérito, impessoalidade e controle **prévio dos processos**.\nAs **disfunções** (Merton) são o que dá errado: apego à regra como fim, excesso de papel, demora, resistência a mudar.\nA troca preferida da banca: Weber **não** definiu burocracia como lentidão. Lentidão é disfunção.',
      pare: {
        p: 'O setor recusa um documento porque veio em folha de outro tamanho, sem que isso importe. É a burocracia de Weber ou uma disfunção?',
        r: 'Disfunção: a regra virou fim em si mesma e atrapalha o objetivo.'
      }
    },
    {
      id: 'gerencial',
      titulo: '3. Gerencial (nova gestão pública)',
      artigos: 'PDRAE (1995); EC 19/1998',
      texto: 'Surge com a crise fiscal. No Brasil, o marco é o **Plano Diretor** (PDRAE, 1995, ministro Bresser-Pereira) e a Emenda 19/1998, que pôs a **eficiência** no art. 37 da Constituição.\nMarcas: foco em **resultados**, **autonomia** ao gestor com cobrança posterior, descentralização, menos níveis de chefia, **cidadão-cliente**, contratos de gestão.\nEle **não joga fora** a burocracia: mantém concurso, carreira, mérito e impessoalidade, e flexibiliza o resto.\nO PDRAE separa as **atividades exclusivas** do Estado (fiscalizar, arrecadar, policiar) dos **serviços não exclusivos** (ensino, pesquisa, saúde), que podem ir a organizações **públicas não estatais**.',
      pare: {
        p: 'A pró-reitoria deixa o campus escolher como organizar o atendimento, mas cobra o tempo médio de espera a cada trimestre. Que modelo?',
        r: 'Gerencial: autonomia no meio e controle do resultado depois.'
      }
    },
    {
      id: 'novo-servico',
      titulo: '4. Novo Serviço Público e o "pós-burocrático"',
      artigos: 'Denhardt e Denhardt (2000, 2003)',
      texto: 'Critica tratar a pessoa como **cliente**: cidadão tem direitos, deveres e voz, e não só "compra" um serviço.\nIdeias: **servir, e não dirigir**; o interesse público é construído no diálogo; valorizar pessoas, e não só produtividade; prestar contas a várias frentes (lei, ética, comunidade).\n**Pós-burocrático** é o rótulo amplo para o que procura superar a rigidez: redes, equipes flexíveis, foco em valor para o público. Os autores divergem sobre o que cabe nele; a AOCP costuma usá-lo ligado a flexibilidade, resultados e participação.\nFala-se também em **governança pública** e **Estado em rede** como passos seguintes.',
      pare: {
        p: '"Pesquisa de satisfação" e "assembleia que decide prioridades": qual tem mais cara de Novo Serviço Público?',
        r: 'A assembleia: o cidadão participa da decisão. A pesquisa apenas ouve o cliente sobre um serviço pronto.'
      }
    },
    {
      id: 'comparar',
      titulo: '5. Lado a lado',
      artigos: 'quadro-resumo',
      texto: 'Quando duas alternativas parecerem certas, compare **quem é a pessoa atendida** e **quando vem o controle**.',
      quadro: {
        cab: ['Critério', 'Burocrático', 'Gerencial', 'Novo Serviço Público'],
        linhas: [
          ['Controla', 'processos, antes', 'resultados, depois', 'com várias frentes de prestação de contas'],
          ['Vê a pessoa como', 'administrado sujeito à norma', 'cliente', 'cidadão que coproduz'],
          ['Gestor', 'cumpre a regra', 'empreende e entrega', 'serve e medeia'],
          ['Valor central', 'legalidade e mérito', 'eficiência', 'interesse público e democracia']
        ]
      },
      pare: {
        p: 'Que dupla de palavras separa o controle burocrático do gerencial?',
        r: 'Processo e antes (burocrático) contra resultado e depois (gerencial).'
      }
    }
  ],
  vizinho: '**Tipos de Estado** tratam do papel do Estado (bem-estar, regulador). Aqui é o **modo de administrar**. **Gestão por resultados** é a ferramenta típica do modelo gerencial.',
  caso: {
    titulo: 'No IF: o mesmo pedido em quatro jeitos',
    passos: [
      'Um estudante pede o uso do auditório. **Patrimonialista:** consegue quem conhece o diretor.',
      '**Burocrático:** vale o regulamento, com formulário, ordem de chegada e três assinaturas. Impessoal, mas pode demorar.',
      'A disfunção aparece: o pedido volta porque a data foi escrita por extenso.',
      '**Gerencial:** o setor ganha autonomia para aprovar na hora e responde por meta de prazo.',
      '**Novo Serviço Público:** estudantes, servidores e vizinhos definem juntos as regras de uso do espaço.',
      'Armadilha: o gerencial não acabou com o regulamento. Legalidade continua valendo.'
    ]
  },
  banca: [
    ['A priori ↔ a posteriori', 'antes é burocrático; depois é gerencial.'],
    ['Cliente ↔ cidadão', 'cliente é gerencial; cidadão que decide é Novo Serviço Público.'],
    ['Burocracia ↔ disfunção', 'lentidão não é a definição de Weber.'],
    ['"O gerencial rompe totalmente com a burocracia"', 'falso: mantém mérito e concurso.'],
    ['DASP ↔ PDRAE', '1938 é reforma burocrática; 1995 é gerencial.']
  ],
  macete: '**Antes, depois, junto:** burocracia controla antes; gerencial cobra depois; Novo Serviço Público decide junto.',
  checagem: [
    { tipo: 'escolha', p: 'Norma escrita, carreira e seleção por mérito, segundo Weber, servem para:', alts: ['tornar a administração racional e impessoal', 'deixar o processo mais lento de propósito', 'dar liberdade total ao chefe', 'tratar o cidadão como cliente'], porque: 'O poder passa a vir da lei, e não da pessoa.', secao: 'burocratico' },
    { tipo: 'vf', p: 'A Emenda Constitucional 19/1998 incluiu a eficiência entre os princípios do art. 37.', certa: true, porque: 'É o reflexo constitucional da reforma gerencial.', secao: 'gerencial' },
    { tipo: 'vf', p: 'O Novo Serviço Público defende que o governo seja dirigido como uma empresa voltada ao cliente.', certa: false, porque: 'Essa é a lógica gerencial, que ele critica.', secao: 'novo-servico' },
    { tipo: 'completar', p: 'No modelo burocrático, o controle recai sobre os processos e é feito ___.', alts: ['a priori', 'a posteriori', 'por sorteio', 'pelo mercado'], porque: 'A regra é conferida antes de o ato acontecer.', secao: 'comparar' },
    { tipo: 'escolha', p: 'Nomear o sobrinho para chefiar o setor, sem critério, remete ao modelo:', alts: ['patrimonialista', 'burocrático', 'gerencial', 'Novo Serviço Público'], porque: 'Nepotismo mistura interesse de família com cargo público.', secao: 'patrimonialista' },
    { tipo: 'escolha', p: 'Trocar três autorizações prévias por metas anuais cobradas ao final é passo típico da administração:', alts: ['gerencial', 'patrimonialista', 'burocrática', 'oligárquica'], porque: 'Menos controle do meio e mais cobrança do resultado.', secao: 'gerencial' }
  ],
  mapa: {
    'ges-nap-1': 'gerencial',
    'ges-nap-2': 'patrimonialista',
    'ges-nap-3': 'gerencial',
    'ges-nap-4': 'burocratico',
    'ges-nap-n1': 'comparar',
    'ges-nap-n2': 'novo-servico',
    'ges-nap-n3': 'gerencial',
    'ges-nap-n4': 'comparar'
  },
  ligacoes: ['ges-estado', 'ges-resultados', 'ges-racionalizacao']
},
'ges-redes': {
  fichas: ['ges-redes'],
  titulo: 'Governança, governabilidade e redes de políticas',
  edital: 'Específicas 402, item 2: governança e interações multiatores em redes políticas; redes políticas',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 7,
  conferido: 'Decreto 9.203/2017, arts. 2º, 3º e 5º, em planalto.gov.br em 2026-12-22; redes de políticas pela doutrina, de memória',
  naProva: 'Governança trocada por governabilidade, a lista do Decreto 9.203 com uma peça de fora, ou um caso de parceria para nomear.',
  antes: [
    'Ter apoio político e saber executar são a mesma coisa?',
    'Numa parceria entre instituto e prefeitura, quem dá ordens?'
  ],
  ideia: 'Muitos problemas não cabem num órgão só: o governo age em **rede**, negociando com outros atores, e a **governança** é o modo de dirigir e controlar essa ação.',
  esquema: 'Governabilidade ── POSSO governar? (apoio e legitimidade)\nGovernança ─────── CONSIGO fazer bem? (capacidade de dirigir)\n  mecanismos: liderança + estratégia + controle\n  verbos:     avaliar ► direcionar ► monitorar\nRede: vários atores, interdependentes, sem chefe único',
  termos: [
    ['Ator', 'pessoa ou organização que interfere na política.'],
    ['Interdependência', 'um precisa de recurso, poder ou saber que está com o outro.'],
    ['Hierarquia', 'coordenação por ordem de superior a subordinado.'],
    ['Legitimidade', 'a aceitação de que aquele governo tem direito de decidir.'],
    ['Alta administração', 'o topo que responde pela governança (no IF, reitor e dirigentes máximos).'],
    ['Valor público', 'resultado útil que o serviço entrega à sociedade.']
  ],
  secoes: [
    {
      id: 'conceitos',
      titulo: '1. Governança × governabilidade',
      artigos: 'doutrina',
      texto: 'São parentes, mas respondem a perguntas diferentes. Um governo pode ter muito apoio e pouca capacidade de entregar, e o contrário também.\nHá um terceiro vizinho: **governo** é quem ocupa o poder; **governança** é o modo de dirigi-lo; **gestão** é a execução do dia a dia. A governança **avalia, direciona e monitora** a gestão.',
      quadro: {
        cab: ['', 'Governabilidade', 'Governança'],
        linhas: [
          ['Pergunta', 'há condições políticas?', 'há capacidade de fazer?'],
          ['Vem de', 'apoio do Legislativo, partidos, sociedade; legitimidade', 'liderança, estrutura, técnica, controle'],
          ['Falta aparece como', 'propostas barradas', 'projeto aprovado que não sai do papel']
        ]
      },
      pare: {
        p: 'A reforma do prédio tem verba e apoio de todos, mas ninguém consegue preparar o projeto e acompanhar a obra. Falta o quê?',
        r: 'Governança: há apoio (governabilidade), falta capacidade de conduzir e executar.'
      }
    },
    {
      id: 'decreto',
      titulo: '2. O Decreto 9.203/2017',
      artigos: 'arts. 2º, 3º, 5º e 6º',
      texto: 'Vale para a administração **federal** direta, autárquica e fundacional, o que inclui os Institutos Federais.\nSão três listas que a banca mistura:\n- **Mecanismos** (3): liderança, estratégia, controle (art. 5º).\n- **Princípios** (6): capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade, transparência (art. 3º).\n- **Componentes da liderança** (4): integridade, competência, responsabilidade e motivação (art. 5º, I).\nCabe à **alta administração** implementar a governança (art. 6º).',
      lei: [
        { ref: 'Art. 2º, I', texto: 'governança pública - conjunto de mecanismos de **liderança, estratégia e controle** postos em prática para **avaliar, direcionar e monitorar** a gestão, com vistas à condução de políticas públicas e à prestação de serviços de interesse da sociedade;' }
      ],
      pare: {
        p: '"Transparência" é mecanismo ou princípio da governança pública?',
        r: 'Princípio (art. 3º, VI). Os mecanismos são só liderança, estratégia e controle.'
      }
    },
    {
      id: 'redes',
      titulo: '3. Redes de políticas',
      artigos: 'doutrina (Rhodes, Börzel e outros)',
      texto: 'Rede é um conjunto de atores **públicos e privados**, relativamente **autônomos** e **interdependentes**, que se relacionam de forma estável para tratar de um problema comum.\nA coordenação é mais **horizontal**: negociação, confiança, acordo. Ninguém manda em todos, embora o peso de cada um possa ser desigual.\nSurgem porque o problema é complexo, o dinheiro e o saber estão espalhados e o Estado sozinho não resolve.',
      quadro: {
        cab: ['Forma de coordenar', 'Funciona por'],
        linhas: [
          ['Hierarquia', 'autoridade e ordem'],
          ['Mercado', 'preço e competição'],
          ['Rede', 'negociação e confiança']
        ]
      },
      pare: {
        p: 'O ministério publica uma ordem que as unidades têm de cumprir. É coordenação em rede?',
        r: 'Não. É hierarquia. Na rede, os participantes mantêm autonomia e combinam as ações.'
      }
    },
    {
      id: 'riscos',
      titulo: '4. Vantagens, riscos e como cuidar',
      artigos: 'doutrina',
      texto: '**Ganhos:** soma de recursos e conhecimento, soluções ajustadas ao local, mais participação.\n**Riscos:** decisão lenta, objetivos conflitantes, um ator forte **capturar** a rede (usá-la em benefício próprio) e, o mais cobrado, **responsabilidade diluída**: muitos participam e não se sabe de quem cobrar.\n**Cuidados:** instrumento por escrito, papel e entrega de cada parceiro, metas, instância comum de acompanhamento e prestação de contas. Entrar em rede **não** libera o órgão público de responder pelo dinheiro que usa.',
      pare: {
        p: 'Cinco entidades cuidam de um rio e, quando a água piora, cada uma aponta a outra. Que risco é esse e o que fazer?',
        r: 'Responsabilidade diluída. Definir quem responde por cada entrega e acompanhar em uma instância comum.'
      }
    }
  ],
  vizinho: '**Intermediação de interesses** (clientelismo, corporativismo, neocorporativismo) e o referencial do TCU estão nas fichas de governança do TCU. **Accountability** tem ficha própria.',
  caso: {
    titulo: 'No IF: o campus no comitê de arranjo produtivo',
    passos: [
      'O campus, a prefeitura, uma cooperativa de pescadores e uma empresa querem melhorar a cadeia do pescado. Nenhum resolve sozinho: há **interdependência**.',
      'Formam um comitê sem chefe comum: **rede**, coordenada por negociação.',
      'A câmara municipal apoia e a comunidade aceita: há **governabilidade**.',
      'Faltam cronograma e responsável por cada tarefa: falha de **governança**.',
      'O comitê define papéis, metas e reunião mensal de acompanhamento.',
      'A armadilha: o campus não pode dizer "a falha é da rede". Pelo que aplica, ele **presta contas**.'
    ]
  },
  banca: [
    ['Governança ↔ governabilidade', 'capacidade de fazer contra apoio para governar.'],
    ['Mecanismo ↔ princípio', 'mecanismos são 3; princípios são 6.'],
    ['Avaliar, direcionar, monitorar', 'troca por "executar" ou "punir" é falsa.'],
    ['Rede ↔ hierarquia', '"o órgão federal comanda os demais" não é rede.'],
    ['"Governança é sinônimo de governo"', 'falso.']
  ],
  macete: '**L-E-C para A-D-M:** Liderança, Estratégia e Controle para Avaliar, Direcionar e Monitorar.',
  checagem: [
    { tipo: 'escolha', p: 'São mecanismos da governança pública no Decreto 9.203:', alts: ['liderança, estratégia e controle', 'planejamento, organização e direção', 'integridade, transparência e confiabilidade', 'avaliação, direção e monitoramento'], porque: 'Art. 5º. Integridade e afins são princípios; avaliar, direcionar e monitorar são as ações.', secao: 'decreto' },
    { tipo: 'vf', p: 'Um governo sem maioria para aprovar seus projetos tem problema de governabilidade.', certa: true, porque: 'Falta apoio político, que é a condição para governar.', secao: 'conceitos' },
    { tipo: 'vf', p: 'Numa rede de políticas, os participantes perdem a autonomia e passam a obedecer ao órgão público.', certa: false, porque: 'Mantêm a autonomia; a coordenação é negociada.', secao: 'redes' },
    { tipo: 'completar', p: 'Quando muitos decidem e ninguém sabe de quem cobrar, há responsabilidade ___.', alts: ['diluída', 'solidária', 'objetiva', 'penal'], porque: 'É o risco clássico das redes, tratado com papéis e prestação de contas.', secao: 'riscos' },
    { tipo: 'escolha', p: 'A coordenação típica do mercado se dá por:', alts: ['preço e competição', 'ordem do superior', 'confiança mútua', 'voto em assembleia'], porque: 'Hierarquia usa autoridade; rede usa negociação; mercado usa preço.', secao: 'redes' },
    { tipo: 'vf', p: 'Melhoria regulatória está entre os princípios da governança pública no Decreto 9.203.', certa: true, porque: 'Art. 3º, IV.', secao: 'decreto' }
  ],
  mapa: {
    'ges-redes-1': 'redes',
    'ges-redes-2': 'redes',
    'ges-redes-3': 'riscos',
    'ges-redes-4': 'conceitos',
    'ges-redes-n1': 'riscos',
    'ges-redes-n2': 'riscos',
    'ges-redes-n3': 'decreto',
    'ges-redes-n4': 'decreto'
  },
  ligacoes: ['ges-governanca-tcu', 'ges-accountability', 'ges-participacao']
},
'ges-corrupcao': {
  fichas: ['ges-corrupcao'],
  titulo: 'Corrupção e qualidade das políticas públicas',
  edital: 'Específicas 402, item 1: corrupção e políticas públicas: fatores que influenciam a incidência de corrupção e fatores que promovem a qualidade das políticas públicas',
  cargos: ['402'],
  tipo: 'conceito',
  minutos: 6,
  conferido: 'Lei 12.846/2013, arts. 2º e 3º, e Decreto 11.529/2023, art. 3º, em planalto.gov.br em 2026-12-22; Klitgaard e demais doutrina, de memória',
  naProva: 'A fórmula de Klitgaard aplicada a um setor: qual fator está presente e qual medida o ataca.',
  antes: [
    'Se ninguém recebeu dinheiro, pode haver risco de corrupção num processo?',
    'Publicar os dados atrapalha ou ajuda o controle?'
  ],
  ideia: 'Corrupção é o **uso do poder público para ganho privado**; ela cresce onde alguém **decide sozinho, decide como quer e não presta contas**, e piora as políticas.',
  esquema: 'Klitgaard\n  C = M + D − A\n  C  corrupção\n  M  monopólio (só um decide)          aumenta\n  D  discricionariedade (margem livre) aumenta\n  A  accountability (responder por)    diminui\nAntídoto: dividir, definir critério, dar transparência e cobrar',
  termos: [
    ['Monopólio (da decisão)', 'uma só pessoa ou órgão controla o que o interessado precisa obter.'],
    ['Discricionariedade', 'margem de escolha de quem decide.'],
    ['Accountability', 'prestar contas, explicar e sofrer consequência.'],
    ['Controle social', 'o cidadão fiscalizando o governo.'],
    ['Transparência ativa', 'divulgar sem esperar alguém pedir.'],
    ['Integridade', 'agir segundo os valores e o interesse público, mesmo sem vigilância.']
  ],
  secoes: [
    {
      id: 'formula',
      titulo: '1. A fórmula de Klitgaard',
      artigos: 'Controlling Corruption (1988)',
      texto: 'Não é conta para calcular número: é um jeito de **diagnosticar**. Para cada letra há um remédio diferente.\nDiscricionariedade **não é** ilegal: toda gestão precisa de alguma margem. O perigo é margem larga, sem critério e sem controle.',
      quadro: {
        cab: ['Fator', 'Sinal no caso', 'Remédio'],
        linhas: [
          ['Monopólio', '"só a chefia X aprova"', 'colegiado, recurso, rodízio de funções'],
          ['Discricionariedade', '"não há critério escrito"', 'regra clara, checklist, padrão'],
          ['Pouca accountability', '"ninguém revisa nem publica"', 'revisão, publicação, sanção']
        ]
      },
      pare: {
        p: 'Há três pessoas na comissão e critérios escritos, mas nada é publicado nem auditado. Qual termo está fraco?',
        r: 'A accountability (responsabilização): falta quem veja, cobre e puna.'
      }
    },
    {
      id: 'fatores',
      titulo: '2. O que aumenta o risco',
      artigos: 'doutrina; triângulo da fraude (Cressey)',
      texto: 'Além da fórmula, pesam: **regras complexas ou ambíguas** (criam dificuldade para vender facilidade), burocracia excessiva, **fiscalização fraca**, **impunidade** (baixa chance de ser pego e punido), salários e carreiras sem mérito, indicações por favor e tolerância cultural.\nO **triângulo da fraude** resume o lado da pessoa: **pressão** (motivo), **oportunidade** (brecha de controle) e **racionalização** (a desculpa: "todo mundo faz"). A organização age principalmente sobre a **oportunidade**.\nMais norma **nem sempre** reduz corrupção: norma confusa pode aumentá-la.',
      pare: {
        p: '"O sistema não confere nada, ninguém vai notar." Qual vértice do triângulo?',
        r: 'Oportunidade: a falha de controle permite o desvio.'
      }
    },
    {
      id: 'qualidade',
      titulo: '3. Efeito e o que dá qualidade à política',
      artigos: 'doutrina',
      texto: 'A corrupção **desvia recursos**, encarece compras, **distorce prioridades** (escolhe-se a obra que rende propina), afasta bons fornecedores e corrói a confiança.\nPromovem qualidade:\n- **Transparência** ativa e passiva (responder a pedidos).\n- **Controle social** (conselhos, ouvidoria, denúncia).\n- **Controle interno e externo** independentes.\n- **Critérios objetivos**, evidências e avaliação.\n- **Seleção por mérito** e capacitação.\n- **Digitalização**, que deixa rastro e reduz o contato que se pode negociar.\nUm não substitui o outro: controle social **soma** com os órgãos formais.',
      pare: {
        p: 'O campus passa a protocolar pedidos num sistema com fila visível. Que dois efeitos sobre o risco?',
        r: 'Aumenta a accountability (há rastro e visibilidade) e reduz a margem para furar a fila.'
      }
    },
    {
      id: 'instrumentos',
      titulo: '4. Instrumentos no Brasil',
      artigos: 'Decreto 11.529/2023, art. 3º; Lei 12.846/2013, arts. 2º e 3º',
      texto: '**Programa de integridade** (Decreto 11.529/2023): conjunto de normas e mecanismos de **prevenção, detecção e remediação** de corrupção, fraude e desvios éticos. O **plano de integridade** organiza as medidas de um período e é aprovado pela autoridade máxima. A CGU é o órgão central.\n**Lei Anticorrupção** (12.846/2013): **pessoa jurídica** (empresa) responde **objetivamente**, isto é, sem precisar provar culpa, pelos atos lesivos praticados em seu interesse ou benefício. Isso **não exclui** a responsabilidade individual dos dirigentes e demais pessoas envolvidas, que depende de culpa.',
      pare: {
        p: 'Um empregado paga propina para a empresa vencer. Ela escapa se o dono não sabia?',
        r: 'Não: a responsabilidade da pessoa jurídica é objetiva, quando o ato a beneficia (art. 2º).'
      }
    }
  ],
  vizinho: '**Improbidade** (Lei 8.429) pune o agente público e quem concorre com ele, e exige dolo; tem fichas em Legislação. **Gestão de riscos** (IN MP/CGU 1/2016) identifica e trata o risco antes do fato.',
  caso: {
    titulo: 'No IF: a fila do laboratório para empresas',
    passos: [
      'Empresas pedem ensaios no laboratório do campus. Um único responsável define quem é atendido primeiro: **monopólio**.',
      'Não há ordem escrita nem prazo: **discricionariedade** alta.',
      'Ninguém vê a fila: **accountability** baixa. Nada foi provado, mas o **risco** é alto.',
      'Medidas: critérios publicados de prioridade, decisão de exceção por colegiado e fila no sistema, visível.',
      'A armadilha: "trocar o responsável" não muda as três causas. O novo terá o mesmo poder.'
    ]
  },
  banca: [
    ['Sinal trocado na fórmula', 'a accountability subtrai, não soma.'],
    ['Discricionariedade ↔ ilegalidade', 'margem de escolha é legal; o risco é não ter critério nem controle.'],
    ['"Transparência dificulta o controle"', 'falso: é condição para o controle.'],
    ['Controle social ↔ órgãos formais', '"um dispensa o outro" é falso.'],
    ['Objetiva ↔ subjetiva', 'a empresa responde sem culpa; o dirigente, na medida da culpa.']
  ],
  macete: '**Mais MD, menos A:** monopólio e discricionariedade somam; accountability tira.',
  checagem: [
    { tipo: 'escolha', p: 'Exigir que duas instâncias aprovem um pagamento ataca principalmente o:', alts: ['monopólio da decisão', 'controle social', 'orçamento', 'mérito na seleção'], porque: 'Ninguém decide sozinho; também aumenta a revisão.', secao: 'formula' },
    { tipo: 'vf', p: 'Quanto mais normas, mesmo confusas, menor o risco de corrupção.', certa: false, porque: 'Norma ambígua abre espaço para interpretação negociada.', secao: 'fatores' },
    { tipo: 'completar', p: 'Pressão, oportunidade e ___ formam o triângulo da fraude.', alts: ['racionalização', 'fiscalização', 'transparência', 'hierarquia'], porque: 'Racionalização é a justificativa que a pessoa dá a si mesma.', secao: 'fatores' },
    { tipo: 'vf', p: 'Divulgar despesas na internet sem que ninguém peça é transparência ativa.', certa: true, porque: 'Ativa é por iniciativa do órgão; passiva é resposta a pedido.', secao: 'qualidade' },
    { tipo: 'escolha', p: 'Pela Lei 12.846/2013, a empresa responde pelos atos lesivos:', alts: ['objetivamente, sem prova de culpa', 'só se o dirigente for condenado', 'apenas na esfera penal', 'somente quando houver dolo do sócio'], porque: 'Art. 2º: responsabilidade objetiva, administrativa e civil.', secao: 'instrumentos' },
    { tipo: 'escolha', p: 'A propina que leva à escolha de uma obra desnecessária mostra que a corrupção:', alts: ['distorce as prioridades', 'melhora a eficiência', 'só atrasa o processo', 'não afeta a política'], porque: 'O critério deixa de ser a necessidade pública.', secao: 'qualidade' }
  ],
  mapa: {
    'ges-corrupcao-1': 'formula',
    'ges-corrupcao-2': 'formula',
    'ges-corrupcao-3': 'qualidade',
    'ges-corrupcao-4': 'qualidade',
    'ges-corrupcao-n1': 'formula',
    'ges-corrupcao-n2': 'formula',
    'ges-corrupcao-n3': 'qualidade',
    'ges-corrupcao-n4': 'formula'
  },
  ligacoes: ['ges-riscos', 'ges-accountability', 'leg-improb-atos']
},
'ges-institucional': {
  fichas: ['ges-institucional'],
  titulo: 'OS, OSCIP, agências e consórcios públicos',
  edital: 'Específicas 402, item 34: mudanças institucionais: conselhos, organizações sociais, OSCIP, agência reguladora, agência executiva, consórcios públicos',
  cargos: ['402'],
  tipo: 'lei',
  minutos: 9,
  conferido: 'Leis 9.637/1998, 9.790/1999, 9.649/1998 (arts. 51 e 52), 9.986/2000, 11.107/2005, 13.848/2019 e Decreto 2.487/1998 em planalto.gov.br em 2026-12-22',
  naProva: 'O nome do instrumento (gestão × parceria), quem é público e quem é privado, e um requisito trocado. Se preferir, leia em 2 sessões: seções 1 a 3 e 4 a 6.',
  antes: [
    'Uma entidade privada qualificada pelo governo passa a ser órgão público?',
    'Quantos anos dura o mandato de um diretor de agência reguladora?'
  ],
  ideia: 'São formas de prestar e controlar serviços fora da administração tradicional: algumas são **títulos** dados a entidades, outras são **entidades novas**.',
  esquema: 'É privada, sem lucro, e ganha um título?\n  ├─ Organização social (OS) ─► contrato de gestão\n  └─ OSCIP ─► termo de parceria\nÉ pública?\n  ├─ Agência executiva: título de autarquia ou fundação\n  ├─ Agência reguladora: autarquia especial\n  └─ Consórcio público: entes juntos (pode ter direito privado)',
  termos: [
    ['Qualificação', 'um "título" que o poder público concede a quem cumpre requisitos.'],
    ['Terceiro setor', 'entidades privadas sem fins lucrativos, de interesse público.'],
    ['Ato discricionário / vinculado', 'o governo pode escolher se concede / é obrigado a conceder a quem cumpre os requisitos.'],
    ['Autarquia', 'entidade pública criada por lei, com personalidade própria (um IF é uma).'],
    ['Fomento', 'apoio do Estado a uma atividade: verba, bens, pessoal.'],
    ['Ente da Federação', 'União, Estados, Distrito Federal e Municípios.'],
    ['Mandato', 'prazo fixo no cargo, com proteção contra a saída a gosto de quem nomeou.']
  ],
  secoes: [
    {
      id: 'os',
      titulo: '1. Organização social',
      artigos: 'Lei 9.637/1998',
      texto: '**Quem pode:** pessoa jurídica de **direito privado, sem fins lucrativos**, voltada a **ensino, pesquisa científica, desenvolvimento tecnológico, proteção e preservação do meio ambiente, cultura e saúde** (art. 1º). A lista é fechada.\n**Como:** o Executivo **poderá** qualificar. Exige aprovação de conveniência pelo ministro da área (discricionário).\n**Estrutura:** precisa de conselho de administração **com representantes do Poder Público** e da comunidade (art. 2º).\n**Instrumento:** **contrato de gestão**, com programa de trabalho, metas, prazos e indicadores (arts. 5º a 7º).\n**Apoio possível:** dinheiro do orçamento; **bens públicos por permissão de uso, dispensada a licitação** (art. 12, § 3º); **cessão de servidor com ônus para a origem**, ou seja, o órgão continua pagando (art. 14).\n**Desqualificação:** se descumprir o contrato, após processo com ampla defesa; bens e valores voltam (art. 16).\nContinua **privada**: não entra na administração indireta.',
      pare: {
        p: 'Uma associação de esporte amador, sem fins lucrativos, quer ser organização social. O que trava?',
        r: 'A área: esporte não está na lista do art. 1º (ensino, pesquisa, tecnologia, meio ambiente, cultura e saúde).'
      }
    },
    {
      id: 'oscip',
      titulo: '2. OSCIP',
      artigos: 'Lei 9.790/1999',
      texto: '**Quem pode:** privada, sem fins lucrativos, **em funcionamento regular há no mínimo 3 anos** (art. 1º).\n**Como:** ato **vinculado**: cumpriu os requisitos, tem direito (art. 1º, § 2º). O pedido vai ao **Ministério da Justiça** (art. 5º).\n**Não podem ser OSCIP** (art. 2º), entre outros: sociedades comerciais, sindicatos, instituições religiosas, partidos, cooperativas, fundações públicas e **organizações sociais**.\n**Instrumento:** **termo de parceria**, precedido de consulta ao conselho de políticas públicas da área, onde houver (arts. 9º e 10).\nServidor público **pode** participar de conselho ou diretoria da OSCIP (art. 4º, parágrafo único).',
      lei: [
        { ref: 'Art. 1º, § 2º', texto: 'A outorga da qualificação prevista neste artigo é ato **vinculado** ao cumprimento dos requisitos instituídos por esta Lei.' }
      ],
      pare: {
        p: 'Um sindicato com 10 anos de atividade e finalidade educativa cumpre o requisito de tempo. Pode ser OSCIP?',
        r: 'Não: sindicato está na lista de vedados (art. 2º, II).'
      }
    },
    {
      id: 'os-oscip',
      titulo: '3. OS × OSCIP',
      artigos: 'quadro das Leis 9.637 e 9.790',
      texto: 'Decore por colunas. A banca troca uma célula de um lado para o outro. Fora dessas duas, a regra geral das parcerias com organizações da sociedade civil (termo de colaboração e de fomento, Lei 13.019/2014) é da ficha de terceiro setor.',
      quadro: {
        cab: ['Critério', 'OS', 'OSCIP'],
        linhas: [
          ['Instrumento', 'contrato de gestão', 'termo de parceria'],
          ['Concessão do título', 'discricionária', 'vinculada'],
          ['Tempo mínimo de existência', 'a lei não exige', '3 anos'],
          ['Poder Público no conselho', 'obrigatório', 'não é exigido']
        ]
      },
      pare: {
        p: 'O título foi negado porque "o governo não achou conveniente", apesar de tudo cumprido. Vale para qual das duas?',
        r: 'Pode valer para a OS (discricionária). Na OSCIP não, porque o ato é vinculado.'
      }
    },
    {
      id: 'executiva',
      titulo: '4. Agência executiva',
      artigos: 'Lei 9.649/1998, arts. 51 e 52; Decreto 2.487/1998',
      texto: 'Não é entidade nova: é um **título** dado a uma **autarquia ou fundação** que cumpre dois requisitos:\n- ter **plano estratégico** de reestruturação e desenvolvimento institucional em andamento;\n- ter **contrato de gestão** com o ministério supervisor.\nA qualificação é feita por ato do **Presidente da República** (por decreto). Ganha mais autonomia e assume metas. O contrato dura **no mínimo um ano**.\nPerdendo os requisitos, pode ser desqualificada, também por decreto.',
      pare: {
        p: 'Uma autarquia tem plano estratégico, mas não assinou contrato de gestão. Pode ser agência executiva?',
        r: 'Não: os dois requisitos são cumulativos (art. 51).'
      }
    },
    {
      id: 'reguladora',
      titulo: '5. Agência reguladora',
      artigos: 'Lei 13.848/2019, art. 3º; Lei 9.986/2000',
      texto: 'É **autarquia de natureza especial**, que faz regras e fiscaliza um setor (energia, telecomunicações, vigilância sanitária).\nA natureza especial significa: **ausência de tutela ou subordinação hierárquica**, autonomia funcional, decisória, administrativa e financeira, e **mandato com estabilidade** para os dirigentes.\nDirigentes: indicados pelo Presidente, **aprovados pelo Senado**, mandato de **5 anos, vedada a recondução** (há a ressalva de quem completa vaga).\nSó perdem o mandato por **renúncia**, **condenação judicial definitiva ou em processo disciplinar**, ou por violar as vedações legais (art. 9º).\n**Quarentena:** por **6 meses** depois de sair, não podem atuar no setor regulado, com remuneração compensatória (art. 8º).',
      lei: [
        { ref: 'Lei 13.848, art. 3º', texto: 'A natureza especial conferida à agência reguladora é caracterizada pela **ausência de tutela ou de subordinação hierárquica**, pela autonomia funcional, decisória, administrativa e financeira e pela investidura a termo de seus dirigentes e estabilidade durante os mandatos [...].' }
      ],
      pare: {
        p: 'O ministro discorda de uma resolução da agência e quer trocar o diretor-presidente. Pode?',
        r: 'Não: não há subordinação e o dirigente tem mandato; só o perde nas hipóteses da lei.'
      }
    },
    {
      id: 'consorcio',
      titulo: '6. Consórcio público e conselhos',
      artigos: 'Lei 11.107/2005',
      texto: '**Consórcio:** entes da Federação juntos para objetivos comuns. Pode ser **associação pública** (direito público) ou pessoa de **direito privado** (art. 1º, § 1º).\nPassos: **protocolo de intenções** → **ratificação por lei** de cada ente → **contrato de consórcio** (arts. 3º e 5º). O dinheiro entra por **contrato de rateio**, feito a cada exercício (art. 8º).\nO de direito público integra a administração indireta de **todos** os consorciados. Nos dois tipos, licitação, contratos, contas e admissão seguem o direito público, e o pessoal é regido pela **CLT** (art. 6º).\n**A União só participa** se também entrarem todos os Estados onde ficam os Municípios consorciados (art. 1º, § 2º).\n**Conselhos** são colegiados com governo e sociedade que propõem, fiscalizam ou deliberam sobre políticas; o detalhe está na ficha de participação.',
      pare: {
        p: 'A União quer entrar num consórcio só com Municípios de um Estado, sem o Estado. Pode?',
        r: 'Não: o Estado onde estão os Municípios também precisa participar (art. 1º, § 2º).'
      }
    }
  ],
  vizinho: '**Concessão e PPP** são contratos com empresas que visam lucro. OS, OSCIP e consórcio são cooperação. Desestatizar pela **publicização** (serviço vai para OS) não é **privatizar** (venda de empresa).',
  caso: {
    titulo: 'No IF: a reitoria recebe três propostas',
    passos: [
      'Um instituto privado de pesquisa, OS federal, quer usar um laboratório: os bens vão por **permissão de uso** prevista no **contrato de gestão**, firmado com o órgão supervisor.',
      'Uma OSCIP ambiental propõe cuidar de trilhas: o vínculo seria **termo de parceria**, com metas e comissão de avaliação.',
      'Três municípios da região querem gerir juntos o transporte dos alunos: **consórcio público**, com protocolo e leis de ratificação.',
      'Armadilha: o IF, que é autarquia, não vira "agência executiva" por vontade própria. Precisa de plano, contrato de gestão e decreto.',
      'Antes de assinar qualquer coisa, a equipe confere o **título** e o **instrumento** que combina com ele.'
    ]
  },
  banca: [
    ['Contrato de gestão ↔ termo de parceria', 'OS e agência executiva usam o primeiro; OSCIP, o segundo.'],
    ['Vinculado ↔ discricionário', 'OSCIP contra OS.'],
    ['Executiva ↔ reguladora', 'título por plano e contrato contra autarquia especial com mandato.'],
    ['"A OS integra a administração indireta"', 'falso: é privada.'],
    ['3 anos ↔ 5 anos', 'existência da OSCIP contra mandato na reguladora.'],
    ['"O consórcio é sempre de direito público"', 'falso: pode ser privado.']
  ],
  macete: '**OSCIP tem P de Parceria e P de "preencheu, pode" (vinculado).**',
  checagem: [
    { tipo: 'escolha', p: 'A qualificação como OSCIP é pedida ao Ministério:', alts: ['da Justiça', 'da Fazenda', 'do Planejamento', 'da Educação'], porque: 'Art. 5º da Lei 9.790/1999.', secao: 'oscip' },
    { tipo: 'vf', p: 'O servidor cedido a uma organização social deixa de ser pago pelo órgão de origem.', certa: false, porque: 'A cessão é com ônus para a origem: o órgão continua pagando.', secao: 'os' },
    { tipo: 'completar', p: 'Os dirigentes de agência reguladora têm mandato de ___ anos.', alts: ['5', '4', '3', '6'], porque: 'Cinco anos, vedada a recondução, salvo a ressalva legal (Lei 9.986, art. 6º).', secao: 'reguladora' },
    { tipo: 'escolha', p: 'Os recursos que os entes entregam ao consórcio passam por:', alts: ['contrato de rateio', 'contrato de gestão', 'termo de parceria', 'protocolo de intenções'], porque: 'Art. 8º da Lei 11.107. O protocolo é a etapa anterior à criação.', secao: 'consorcio' },
    { tipo: 'vf', p: 'A qualificação como agência executiva alcança autarquias e fundações.', certa: true, porque: 'Lei 9.649/1998, art. 51.', secao: 'executiva' },
    { tipo: 'escolha', p: 'Entidade privada sem fins lucrativos, com conselho em que há representantes do Poder Público e contrato de gestão, é:', alts: ['organização social', 'OSCIP', 'agência executiva', 'consórcio público'], porque: 'Conselho com o Poder Público e contrato de gestão são marcas da OS.', secao: 'os-oscip' }
  ],
  mapa: {
    'ges-institucional-1': 'oscip',
    'ges-institucional-2': 'executiva',
    'ges-institucional-3': 'consorcio',
    'ges-institucional-4': 'reguladora',
    'ges-institucional-n1': 'oscip',
    'ges-institucional-n2': 'consorcio',
    'ges-institucional-n3': 'os',
    'ges-institucional-n4': 'os-oscip'
  },
  ligacoes: ['ges-terceiro-setor', 'ges-participacao', 'ges-ppp', 'ges-estado']
},
};
if (typeof module !== 'undefined') module.exports = BIBLIA; else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
