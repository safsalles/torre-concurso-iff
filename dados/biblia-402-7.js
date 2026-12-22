// Bíblia: entradas de leitura por assunto (projetos, processos, qualidade, empreendedorismo e inovação; 402 e 305).
// Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Lei conferida no planalto.gov.br em 22/12/2026; doutrina escrita de memória, pelo consenso dos manuais.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'ges-projetos': {
      fichas: ['ges-projetos', 'adm-projetos'],
      titulo: 'Gestão de projetos: ciclo de vida, papéis e controle',
      edital: 'Específicas 402, item 17: Gestão de Projetos. Específicas 305, item 7: Planejamento e acompanhamento de projetos: etapas de elaboração e execução de projetos; definição de atividades, prazos e recursos.',
      cargos: ['402', '305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Guia PMBOK, do PMI), escrita de memória em 2026-12-22',
      naProva: 'Projeto × rotina; em que fase está a ação; quem faz o quê; programa × portfólio; o que fazer com pedido de mudança.',
      antes: [
        'A matrícula que o campus faz todo semestre é um projeto?',
        'O chefe pede uma entrega a mais no meio do trabalho. O que se faz antes de atender?',
      ],
      ideia: 'Projeto é um **esforço temporário** (tem começo e fim) para criar um resultado **único**. Gerir é planejar, fazer, comparar com o plano e só mudar com avaliação.',
      esquema: L(
        'Iniciação ► Planejamento ► Execução ► Encerramento',
        '                 ▲              │',
        '                 └── Monitoramento e controle',
        '                     (acompanha o projeto inteiro)',
        'Agrupamentos: projeto ⊂ programa ⊂ portfólio'),
      termos: [
        ['Escopo', 'tudo o que o projeto precisa entregar, e só isso.'],
        ['Termo de abertura', 'o documento que autoriza o projeto a existir e nomeia o gerente.'],
        ['EAP', 'estrutura analítica do projeto: o escopo quebrado em pedaços menores, em árvore.'],
        ['Linha de base', 'a versão aprovada do plano (escopo, prazo, custo), usada como régua.'],
        ['Parte interessada (stakeholder)', 'quem afeta o projeto ou é afetado por ele, a favor ou contra.'],
        ['Risco', 'evento incerto que, se ocorrer, ajuda ou atrapalha.'],
      ],
      secoes: [
        {
          id: 'conceito', titulo: '1. Projeto, operação, programa e portfólio',
          texto: L(
            'A pergunta que separa: **acaba** e entrega algo que **não existia**? Então é projeto. Se **se repete** para manter o órgão funcionando, é operação (rotina).',
            'Temporário não quer dizer curto: um projeto pode durar anos. E o resultado dele pode durar para sempre.',
            'Obra, curso novo, implantação de sistema: projetos. Folha, protocolo, limpeza: operações.'),
          quadro: {
            cab: ['Nome', 'O que junta', 'Para quê'],
            linhas: [
              ['**Projeto**', 'atividades', 'um resultado único'],
              ['**Programa**', 'projetos **relacionados**, geridos em conjunto', 'benefícios que isolados não dariam'],
              ['**Portfólio**', 'projetos, programas e operações, mesmo sem relação entre si', 'atender à estratégia do órgão'],
            ],
          },
          pare: {
            p: 'A reitoria reúne numa só lista todas as obras, cursos novos e sistemas do instituto para decidir o que recebe dinheiro primeiro. Que nome tem essa lista?',
            r: 'Portfólio: junta iniciativas variadas e serve para priorizar pela estratégia.',
          },
        },
        {
          id: 'fases', titulo: '2. Os cinco grupos de processos',
          texto: L(
            'O PMBOK (guia do PMI) organiza o trabalho em cinco grupos de processos. A banca descreve uma ação e pede o grupo. A 7ª edição passou a falar em princípios e domínios, mas as provas ainda costumam cobrar os cinco grupos.',
            'O **encerramento** é formal e vale também para projeto cancelado. **Lições aprendidas** podem ser anotadas o projeto inteiro e são consolidadas no fim.'),
          quadro: {
            cab: ['Grupo', 'Pergunta', 'Ação típica'],
            linhas: [
              ['Iniciação', 'Vamos fazer?', 'assinar o termo de abertura, identificar interessados'],
              ['Planejamento', 'Como?', 'montar EAP, cronograma, orçamento, plano de riscos'],
              ['Execução', 'Fazendo', 'realizar o trabalho e coordenar a equipe'],
              ['Monitoramento e controle', 'Está como o previsto?', 'medir, comparar, tratar mudanças'],
              ['Encerramento', 'Acabou?', 'obter o aceite e registrar lições'],
            ],
          },
          pare: {
            p: 'No meio da instalação de um laboratório, o gerente confere quantas bancadas já deveriam estar montadas. Em que grupo está essa ação?',
            r: 'Monitoramento e controle: compara o andamento com o plano, enquanto a execução acontece.',
          },
        },
        {
          id: 'papeis', titulo: '3. Quem faz o quê',
          texto: L(
            'O **patrocinador** é da alta gestão: dá recursos, defende o projeto e remove obstáculos. O **gerente do projeto** conduz o dia a dia e responde pelos objetivos. O **gerente funcional** chefia um setor permanente e empresta gente.',
            'A matriz **RACI** cruza atividades e pessoas: quem **executa** (R), quem **responde** pelo resultado (A), quem é **consultado** (C) e quem é só **informado** (I). Regra: um único A por atividade.',
            'Na estrutura **matricial** (setor e projeto ao mesmo tempo), ela é **fraca** quando manda mais o gerente funcional e **forte** quando manda mais o gerente do projeto.'),
          pare: {
            p: 'Na matriz de uma atividade aparecem duas pessoas marcadas como A. Qual é o problema?',
            r: 'A responsabilidade final fica dividida e ninguém responde. Só pode haver um A; pode haver vários R.',
          },
        },
        {
          id: 'mudancas', titulo: '4. Restrição tripla e controle de mudanças',
          texto: L(
            '**Escopo, tempo e custo** são a restrição tripla clássica: mexer em um pressiona os outros. Autores mais novos acrescentam qualidade, risco e recursos.',
            'Pedido de mudança segue um caminho: **registrar**, **avaliar o impacto**, **decidir** (quem tem autoridade) e, se aprovado, atualizar o plano. Nem aceitar na hora, nem recusar por princípio.',
            'A linha de base só muda por esse caminho. Atraso não a altera sozinho: ela existe justamente para mostrar o desvio.'),
          quadro: {
            cab: ['Nome em inglês', 'O que é'],
            linhas: [
              ['**Scope creep**', 'o escopo cresce sem controle, sem rever prazo e custo'],
              ['**Gold plating**', 'a equipe entrega a mais por conta própria, para "enfeitar"'],
              ['**Fast tracking**', 'fazer em paralelo o que era em sequência (mais risco)'],
              ['**Crashing**', 'pôr mais recursos para encurtar (mais custo)'],
            ],
          },
          pare: {
            p: 'Um técnico, sem ninguém pedir, instala um painel extra no sistema porque achou que ficaria melhor. Scope creep ou gold plating?',
            r: 'Gold plating: a iniciativa de acrescentar veio da própria equipe, sem pedido nem aprovação.',
          },
        },
        {
          id: 'riscos', titulo: '5. Riscos e forma de conduzir',
          texto: L(
            'Riscos são levantados no planejamento e **acompanhados até o fim**. Podem ser ameaças (negativos) ou oportunidades (positivos).',
            'Para ameaças: **evitar** (mudar o plano para o risco sumir), **transferir** (passar a outro, como num seguro), **mitigar** (reduzir chance ou efeito), **aceitar** e **escalar** (levar a quem tem alçada, isto é, poder de decidir).',
            'Na condução **preditiva** (cascata), o escopo é detalhado antes. Na **ágil**, a entrega sai em partes curtas, e o detalhe é ajustado a cada ciclo.'),
          pare: {
            p: 'A equipe teme que o único servidor que conhece o sistema entre de licença e passa a treinar um segundo. Que resposta é essa?',
            r: 'Mitigar: a licença ainda pode ocorrer, mas o efeito dela fica menor.',
          },
        },
      ],
      vizinho: '**Gestão por processos** cuida do trabalho que se repete; o cronograma e o caminho crítico têm leitura própria, em "Prazos e caminho crítico".',
      caso: {
        titulo: 'Sala de atendimento unificado no campus',
        passos: [
          'A direção assina o termo de abertura e nomeia a gerente: iniciação. A diretora-geral é a patrocinadora.',
          'A equipe monta a EAP (obra, móveis, sistema, treinamento), o cronograma e o orçamento: planejamento.',
          'Obra e compra dos móveis começam: execução.',
          'A gerente compara semanalmente o gasto e o prazo com a linha de base: monitoramento e controle.',
          'Armadilha: a biblioteca pede para incluir um balcão próprio, "é pouca coisa". A gerente registra e estima prazo e custo antes de levar à decisão.',
          'Com a sala aceita pela direção, a equipe anota o que aprendeu: encerramento.',
          'O atendimento diário na sala, daí em diante, é operação, e já não faz parte do projeto.',
        ],
      },
      banca: [
        ['Projeto ↔ operação', 'único e temporário × repetitivo e contínuo.'],
        ['Programa ↔ portfólio', 'projetos relacionados × tudo o que serve à estratégia.'],
        ['Iniciação ↔ planejamento', 'autorizar × detalhar como fazer.'],
        ['Fast tracking ↔ crashing', 'paralelismo × mais recursos.'],
        ['"Monitorar é a última fase"', 'falso: ocorre ao longo de todo o projeto.'],
        ['"Escopo nunca muda"', 'falso: muda, desde que pelo controle de mudanças.'],
      ],
      macete: 'Pediram mudança? **Registrar, medir o impacto, decidir**. A alternativa que "atende logo" ou "recusa de cara" costuma ser a errada.',
      checagem: [
        { tipo: 'escolha', p: 'Qual destas atividades de um instituto é um projeto?', alts: ['Implantar o primeiro curso de pós-graduação do campus', 'Emitir históricos escolares pedidos pelos estudantes', 'Processar a folha de pagamento de cada mês', 'Fazer a ronda diária de vigilância nos prédios'], porque: 'Implantar um curso novo tem fim e gera algo que não existia. As outras se repetem.', secao: 'conceito' },
        { tipo: 'vf', p: 'Um projeto cancelado antes de entregar o produto dispensa o encerramento formal.', certa: false, porque: 'O encerramento vale também para o cancelado: registra o que foi feito, o motivo e as lições.', secao: 'fases' },
        { tipo: 'completar', p: 'Na matriz RACI, cada atividade deve ter um único responsável marcado com a letra ______.', alts: ['A', 'R', 'C', 'I'], porque: 'A é quem responde pelo resultado. R executa e pode ser mais de um; C é consultado; I é informado.', secao: 'papeis' },
        { tipo: 'escolha', p: 'Para ganhar duas semanas, a equipe começa a comprar os móveis enquanto o desenho da sala ainda é finalizado. Isso é:', alts: ['fast tracking', 'crashing', 'gold plating', 'scope creep'], porque: 'Atividades que seriam em sequência passaram a correr em paralelo, sem mais recursos.', secao: 'mudancas' },
        { tipo: 'vf', p: 'Aceitar um risco significa deixar de acompanhá-lo até o fim do projeto.', certa: false, porque: 'Aceitar é não agir para mudá-lo, mas ele continua registrado e acompanhado.', secao: 'riscos' },
        { tipo: 'vf', p: 'Moradores contrários a uma obra do campus, vizinhos dela, são partes interessadas do projeto.', certa: true, porque: 'Parte interessada é quem afeta o projeto ou é afetado por ele, mesmo sendo contra.', secao: 'papeis' },
      ],
      mapa: {
        'ges-projetos-1': 'mudancas', 'ges-projetos-2': 'papeis', 'ges-projetos-3': 'mudancas', 'ges-projetos-4': 'conceito',
        'ges-projetos-n1': 'mudancas', 'ges-projetos-n2': 'mudancas', 'ges-projetos-n3': 'conceito', 'ges-projetos-n4': 'riscos',
        'adm-projetos-1': 'conceito', 'adm-projetos-2': 'fases', 'adm-projetos-3': 'fases', 'adm-projetos-4': 'fases',
        'adm-projetos-n1': 'conceito', 'adm-projetos-n2': 'mudancas', 'adm-projetos-n3': 'conceito', 'adm-projetos-n4': 'fases',
      },
      ligacoes: ['adm-cronograma', 'ges-processos', 'ges-riscos'],
    },
    'adm-cronograma': {
      fichas: ['adm-cronograma'],
      titulo: 'Prazos, Gantt e caminho crítico',
      edital: 'Específicas 305, item 7: definição de atividades, prazos e recursos; acompanhamento de resultados.',
      cargos: ['305'],
      tipo: 'calculo',
      minutos: 8,
      conferido: 'doutrina (Guia PMBOK; métodos CPM e PERT), escrita de memória em 2026-12-22; contas refeitas à mão',
      naProva: 'Somar caminhos em paralelo, achar a folga e dizer quanto o projeto atrasa; reconhecer Gantt e EAP.',
      antes: [
        'Se duas tarefas correm ao mesmo tempo, o prazo é a soma das duas?',
        'Uma tarefa atrasou quatro dias. O projeto atrasa quatro dias?',
      ],
      ideia: 'O prazo de um projeto é o do **caminho mais longo** de tarefas que dependem umas das outras. Quem está fora dele tem **folga**: pode atrasar um pouco sem mudar o fim.',
      esquema: L(
        'Escopo ► EAP (entregas) ► atividades',
        '  └─ dependências (o que vem antes do quê)',
        '       └─ durações ► caminhos',
        '             ├─ o maior = caminho crítico = prazo',
        '             └─ os outros têm folga',
        'Gantt: mostra tudo em barras no calendário'),
      termos: [
        ['Atividade', 'uma tarefa com duração, como "pintar a sala".'],
        ['Dependência', 'regra de ordem: só pinto depois de lixar.'],
        ['Caminho', 'uma fila de tarefas ligadas, do começo ao fim do projeto.'],
        ['Folga', 'quanto uma tarefa pode atrasar sem empurrar o fim.'],
        ['Marco', 'um ponto de controle, sem duração: "obra entregue".'],
        ['Cronograma', 'as atividades colocadas no calendário, com início e fim.'],
      ],
      secoes: [
        {
          id: 'montar', titulo: '1. Da entrega à lista de atividades',
          texto: L(
            'Primeiro se define **o que** entregar. A **EAP** (estrutura analítica do projeto) quebra o escopo em entregas menores, em árvore, até o **pacote de trabalho** (o menor bloco que se estima e acompanha).',
            'Depois se listam as **atividades** de cada pacote, a ordem entre elas e a duração.',
            'A dependência mais comum é **término-início**: B só começa quando A termina. Tarefas sem dependência entre si podem correr **em paralelo**.',
            'Quando a duração é incerta, o método **PERT** usa três palpites: otimista (O), mais provável (M) e pessimista (P). Duração esperada = **(O + 4M + P) ÷ 6**.',
            'Exemplo: O = 4, M = 7, P = 16. Então (4 + 28 + 16) ÷ 6 = **8 dias**.'),
          pare: {
            p: 'Uma comissão desenha em árvore: "semana pedagógica" se divide em palestras, oficinas e divulgação. Que ferramenta é essa?',
            r: 'EAP: divide o escopo em entregas. Ainda não mostra datas nem ordem.',
          },
        },
        {
          id: 'gantt', titulo: '2. Gantt, rede e marco',
          texto: L(
            'Três desenhos aparecem juntos nas alternativas. A pergunta que separa: a figura mostra **tempo**, **ordem** ou **divisão do trabalho**?',
            'No Gantt, cada atividade é uma barra cujo comprimento é a duração. Pondo ao lado a barra do que de fato ocorreu, vê-se o atraso.',
            'O **marco** aparece como um ponto (em geral um losango): não consome tempo nem recurso.'),
          quadro: {
            cab: ['Ferramenta', 'Mostra', 'Não serve para'],
            linhas: [
              ['**EAP**', 'o que será entregue, em partes', 'datas'],
              ['**Diagrama de rede**', 'dependências e caminhos', 'ver o calendário de relance'],
              ['**Gantt**', 'barras no tempo, previsto × realizado', 'mostrar causas de problema'],
            ],
          },
          pare: {
            p: 'A coordenação quer mostrar, numa folha, em que semanas cada tarefa da reforma vai acontecer. Qual usar?',
            r: 'Gantt: barras sobre o calendário.',
          },
        },
        {
          id: 'conta', titulo: '3. A conta do caminho crítico, resolvida',
          texto: L(
            'Montar um laboratório (durações em dias):',
            '- A, especificar equipamentos: 4',
            '- B, comprar (depois de A): 12',
            '- C, reformar a sala (depois de A): 9',
            '- D, refazer a elétrica (depois de C): 5',
            '- E, instalar (depois de B **e** D): 3',
            '- F, treinar a equipe (depois de E): 2',
            '**Passo 1, listar os caminhos.** Há dois: A-B-E-F e A-C-D-E-F.',
            '**Passo 2, somar.** A-B-E-F = 4+12+3+2 = **21**. A-C-D-E-F = 4+9+5+3+2 = **23**.',
            '**Passo 3, o maior vence.** Caminho crítico: A-C-D-E-F. Prazo: **23 dias**.',
            '**Passo 4, folga.** 23 − 21 = **2 dias**, e quem pode usá-la é B, só B.',
            'Repare: B é a tarefa mais longa de todas e **não** está no caminho crítico. O que vale é a soma da fila.',
            'Erros que viram alternativa: somar tudo (35, ignora o paralelismo) e pegar o caminho menor (21, a sala não fica pronta).'),
          pare: {
            p: 'No mesmo laboratório, a compra (B) levasse 16 dias em vez de 12. Qual seria o prazo e o caminho crítico?',
            r: 'A-B-E-F = 4+16+3+2 = 25 dias, maior que 23. Passa a ser o crítico, e C e D ganham 2 dias de folga.',
          },
        },
        {
          id: 'atraso', titulo: '4. Atraso: compare com a folga',
          texto: L(
            '**Atraso do projeto = atraso da tarefa − folga** (se der zero ou negativo, o fim não muda). No caminho crítico a folga é zero, então cada dia atrasado empurra o fim em um dia, se nada for feito.',
            'No laboratório: B atrasa 5 dias. Folga de B: 2. O projeto atrasa 5 − 2 = **3 dias**, e A-B-E-F passa a ser o crítico.',
            'A folga de um caminho é **compartilhada**: se duas tarefas da mesma fila fora do crítico atrasam, somam-se os atrasos antes de descontar a folga.'),
          pare: {
            p: 'A reforma (C) atrasa 3 dias e a compra (B) atrasa 4. Com quantos dias o projeto termina?',
            r: 'Caminho da reforma: 23+3 = 26. Caminho da compra: 21+4 = 25. Termina em 26 dias.',
          },
        },
        {
          id: 'encurtar', titulo: '5. Como encurtar o prazo',
          texto: L(
            'Só adianta encurtar o que está no **caminho crítico**. Reduzir tarefa com folga aumenta a folga e não muda o fim.',
            'E o ganho tem teto: quando o crítico fica menor que outro caminho, o outro passa a mandar.',
            'No laboratório: a reforma (C) cai de 9 para 6 dias. A-C-D-E-F vira 20, mas A-B-E-F continua 21. O prazo cai de 23 para **21**: cortaram-se 3, ganharam-se 2.',
            'Duas técnicas: **paralelismo** (fast tracking: sobrepor tarefas) e **mais recursos** (crashing: hora extra, mais gente).'),
          pare: {
            p: 'Alguém propõe pagar mais para receber os equipamentos (B) em 8 dias, sem mexer no resto. Quanto o projeto ganha?',
            r: 'Nada: B não está no crítico. O prazo segue 23, e a folga de B sobe de 2 para 6.',
          },
        },
      ],
      vizinho: 'O gráfico de **Gantt** é do tempo; os de **Pareto** e **Ishikawa** são da qualidade (prioridade e causas). A banca costuma misturá-los nas alternativas.',
      caso: {
        titulo: 'Formatura com duas frentes',
        passos: [
          'Frente do local: reservar o auditório (2 dias) e depois montar o palco (3 dias).',
          'Frente dos diplomas: conferir a lista (4), depois imprimir (5), depois colher assinaturas (3).',
          'As duas começam juntas e a cerimônia só ocorre com ambas prontas.',
          'Somas: local = 5 dias; diplomas = 12 dias. O crítico é o dos diplomas.',
          'Folga do local: 12 − 5 = 7 dias.',
          'Armadilha: a montagem do palco atrasa 6 dias e alguém anuncia adiamento. Não precisa: 6 cabe na folga de 7.',
          'Já 1 dia de atraso na assinatura adia a cerimônia em 1 dia.',
        ],
      },
      banca: [
        ['Caminho mais longo ↔ mais curto', 'o crítico é o mais longo, e define a duração mínima.'],
        ['Crítico ↔ mais caro ou mais difícil', '"crítico" é de prazo, não de custo.'],
        ['Soma de tudo ↔ maior caminho', 'paralelas não se somam.'],
        ['EAP ↔ organograma', 'divide o trabalho, não mostra chefias.'],
        ['"Atraso sempre muda o fim"', 'só o que passar da folga.'],
      ],
      macete: '**Some cada fila, fique com a maior.** Atrasou? Desconte a folga: só o que sobrar chega ao fim.',
      checagem: [
        { tipo: 'escolha', p: 'Caminhos paralelos: um com tarefas de 3 e 7 dias, outro com tarefas de 6 e 6 dias. O prazo mínimo é:', alts: ['12 dias', '10 dias', '22 dias', '13 dias'], porque: 'Somas 10 e 12: vale a maior. 22 soma tudo e 13 junta tarefas de filas diferentes.', secao: 'conta' },
        { tipo: 'completar', p: 'Um caminho de 15 dias corre ao lado do crítico, de 19. Sua folga é de ______ dias.', alts: ['4', '0', '15', '19'], porque: 'Folga = duração do crítico − duração do caminho: 19 − 15 = 4.', secao: 'conta' },
        { tipo: 'escolha', p: 'Uma tarefa com folga de 5 dias atrasa 8. Sem outra mudança, o projeto atrasa:', alts: ['3 dias', '8 dias', '5 dias', '13 dias'], porque: 'Só o excedente chega ao fim: 8 − 5 = 3.', secao: 'atraso' },
        { tipo: 'vf', p: 'Acrescentar pessoas a uma tarefa que tem folga sempre antecipa o fim do projeto.', certa: false, porque: 'Fora do caminho crítico, encurtar só aumenta a folga. O fim não muda.', secao: 'encurtar' },
        { tipo: 'vf', p: 'O marco "edital publicado" tem duração zero no cronograma.', certa: true, porque: 'Marco é ponto de controle: registra que algo aconteceu, sem consumir tempo.', secao: 'gantt' },
        { tipo: 'escolha', p: 'Pelo método PERT, com otimista 2, mais provável 5 e pessimista 14, a duração esperada é:', alts: ['6 dias', '7 dias', '5 dias', '21 dias'], porque: '(2 + 4×5 + 14) ÷ 6 = 36 ÷ 6 = 6. 7 é a média simples; 21, a soma.', secao: 'montar' },
      ],
      mapa: {
        'adm-cronograma-1': 'gantt', 'adm-cronograma-2': 'conta', 'adm-cronograma-3': 'atraso', 'adm-cronograma-4': 'conta',
        'adm-cronograma-n1': 'atraso', 'adm-cronograma-n2': 'conta', 'adm-cronograma-n3': 'gantt', 'adm-cronograma-n4': 'atraso',
      },
      ligacoes: ['adm-projetos', 'ges-projetos'],
    },
    'ges-processos': {
      fichas: ['ges-processos', 'adm-processos'],
      titulo: 'Gestão por processos e mapeamento',
      edital: 'Específicas 402, item 11: Gestão de Processos/Gestão por processos. Mapeamento de Processo. Específicas 305, item 8: mapeamento e padronização de rotinas; identificação de problemas e oportunidades de aperfeiçoamento.',
      cargos: ['402', '305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (BPM CBOK, da ABPMP; Hammer e Champy), escrita de memória em 2026-12-22',
      naProva: 'Classificar o processo (finalístico, apoio, gerencial), ler o fluxograma, ordenar AS IS e TO BE e achar o gargalo.',
      antes: [
        'Se cada setor cumpre seu prazo, o pedido do estudante sai rápido?',
        'Comprar material é atividade-fim de uma escola?',
      ],
      ideia: 'Processo é uma sequência de atividades que **transforma entradas em um resultado para alguém**. Gerir por processos é olhar esse caminho inteiro, mesmo quando atravessa vários setores.',
      esquema: L(
        'Fornecedor ► Entrada ► [ atividade ► decisão ► atividade ] ► Saída ► Cliente',
        '',
        'Mapear o atual (AS IS) ► analisar ► desenhar o futuro (TO BE)',
        '        ► implantar ► medir ► melhorar de novo'),
      termos: [
        ['Ponta a ponta', 'do pedido até a entrega, passando por todos os setores.'],
        ['Dono do processo', 'quem responde pelo resultado do caminho inteiro.'],
        ['Handoff', 'a passagem de bastão entre pessoas ou setores; é onde o pedido costuma parar.'],
        ['Gargalo', 'a etapa de menor capacidade, que limita as demais.'],
        ['Modelagem', 'desenhar o processo para entender ou mudar.'],
        ['BPMN', 'conjunto padronizado de símbolos para desenhar processos.'],
      ],
      secoes: [
        {
          id: 'conceito', titulo: '1. Processo e visão por processos',
          texto: L(
            'Processo **se repete** e gera resultados semelhantes a cada vez; projeto acaba e gera algo único.',
            'Do maior para o menor: **macroprocesso ► processo ► subprocesso ► atividade ► tarefa**.',
            'A gestão **funcional** olha cada departamento por si. A gestão **por processos** acompanha o fluxo entre eles. Os departamentos continuam existindo.',
            'Daí a figura do **dono do processo** e a atenção às passagens: um setor pode ser rápido e o total ser lento.'),
          pare: {
            p: 'Um pedido de diárias fica 1 dia em cada um de quatro setores, mas leva 20 dias para sair. Onde procurar o problema?',
            r: 'Nas passagens entre setores, onde o pedido espera. Por isso se mede o tempo total.',
          },
        },
        {
          id: 'tipos', titulo: '2. Três tipos de processo',
          texto: L(
            'Pergunte: quem **recebe** o resultado? Se é o público que justifica a instituição, é finalístico. Se é a própria casa, é apoio. Se serve para dirigir, é gerencial.',
            'Importante não é o mesmo que finalístico: sem compras a aula para, mas comprar continua sendo apoio.'),
          quadro: {
            cab: ['Tipo (outro nome)', 'O que faz', 'No Instituto Federal'],
            linhas: [
              ['**Finalístico** (primário)', 'entrega valor ao público, cumpre a missão', 'ensino, pesquisa, extensão'],
              ['**Apoio** (suporte)', 'dá condições aos outros', 'compras, folha, manutenção, TI'],
              ['**Gerencial**', 'planeja, mede e controla', 'planejamento, acompanhamento de metas'],
            ],
          },
          pare: {
            p: 'A limpeza das salas de aula e a definição das metas anuais do campus são de que tipos?',
            r: 'Limpeza: apoio. Definição de metas: gerencial.',
          },
        },
        {
          id: 'mapa', titulo: '3. Mapear: AS IS, TO BE e os desenhos',
          texto: L(
            '**AS IS** é o processo **como é hoje**; **TO BE**, **como deve ficar**. Primeiro se entende o atual: redesenhar no escuro repete erros.',
            'O **SIPOC** resume em uma página: fornecedores, entradas, processo, saídas e clientes (as iniciais em inglês formam o nome).',
            'O **fluxograma** detalha a sequência. Não confunda com o **organograma**, que mostra cargos, setores e quem chefia quem.'),
          quadro: {
            cab: ['Símbolo do fluxograma', 'Significa'],
            linhas: [
              ['Oval', 'início ou fim'],
              ['Retângulo', 'atividade'],
              ['Losango', 'decisão (pergunta com caminhos)'],
              ['Seta', 'sentido do fluxo'],
            ],
          },
          pare: {
            p: 'No desenho do pedido de férias aparece "A chefia concorda?", com uma saída "sim" e outra "não". Qual é o símbolo?',
            r: 'Losango: é um ponto de decisão.',
          },
        },
        {
          id: 'melhoria', titulo: '4. Analisar e melhorar',
          texto: L(
            'Procure etapas que **não agregam valor** (conferência repetida, assinatura só de praxe), esperas, retrabalho e o **gargalo**.',
            'Em etapas em fila, a de **menor capacidade** define quanto o processo entrega. Reforçar as outras só aumenta a pilha na frente dela.',
            '**Automatizar** vem depois de corrigir: informatizar um fluxo ruim só acelera o erro.'),
          quadro: {
            cab: ['', 'Melhoria contínua', 'Reengenharia'],
            linhas: [
              ['Mudança', 'gradual, aos poucos', 'radical, redesenha do zero'],
              ['Risco', 'menor', 'maior'],
              ['Nome ligado', 'kaizen, PDCA', 'Hammer e Champy'],
            ],
          },
          pare: {
            p: 'Três etapas em fila fazem 25, 8 e 15 documentos por hora. Quanto o processo entrega e onde investir?',
            r: '8 por hora. Investir na segunda etapa, o gargalo.',
          },
        },
        {
          id: 'padrao', titulo: '5. Padronizar e medir',
          texto: L(
            '**Padronizar** é fixar o melhor modo conhecido de fazer, para dar o mesmo resultado **seja quem for o executor**. Costuma virar um **POP** (procedimento operacional padrão) ou um manual.',
            'O padrão não é eterno: surgiu método melhor, revisa-se. Também não dispensa treinar.',
            '**Indicadores** de tempo, custo e qualidade, medidos antes e depois, mostram se a mudança melhorou de fato.'),
          pare: {
            p: 'O registro de estágio sai diferente conforme o servidor que atende. O que fazer primeiro: punir ou padronizar?',
            r: 'Padronizar: combinar um único passo a passo, escrito, e treinar a equipe nele.',
          },
        },
      ],
      vizinho: '**Ishikawa, Pareto, 5W2H e PDCA** ajudam a melhorar o processo e têm leitura em "Ferramentas de melhoria".',
      caso: {
        titulo: 'Aproveitamento de disciplinas demora um semestre',
        passos: [
          'A coordenação nomeia um responsável pelo fluxo inteiro.',
          'A equipe resume o SIPOC: o estudante fornece o pedido e as ementas; a saída é a resposta.',
          'Desenha o AS IS: protocolo, registro, coordenação, docente, coordenação, registro.',
          'Mede: 4 dias de trabalho em 90 dias corridos. O resto é espera.',
          'Armadilha: propõem comprar um sistema já. Informatizado assim, o pedido continuaria indo e voltando.',
          'Desenha o TO BE: o pedido vai direto ao docente, com prazo, e uma só passagem pela coordenação.',
          'Escreve o padrão, treina e passa a medir o tempo total.',
        ],
      },
      banca: [
        ['Fluxograma ↔ organograma', 'sequência de atividades × hierarquia.'],
        ['AS IS ↔ TO BE', 'hoje × futuro, nessa ordem.'],
        ['Apoio ↔ gerencial', 'dá recurso e serviço × dirige e mede.'],
        ['Reengenharia ↔ melhoria contínua', 'ruptura × passos pequenos.'],
        ['"Gestão por processos extingue setores"', 'falso: ela os atravessa.'],
      ],
      macete: 'Finalístico é o que você citaria para dizer **para que a instituição existe**. O resto é apoio ou gestão.',
      checagem: [
        { tipo: 'escolha', p: 'A manutenção dos computadores de um campus é processo:', alts: ['de apoio', 'finalístico', 'gerencial', 'primário'], porque: 'Dá condições para o ensino acontecer, mas não é o que o público vem buscar.', secao: 'tipos' },
        { tipo: 'vf', p: 'O TO BE retrata o processo do modo como ele é executado hoje.', certa: false, porque: 'O retrato atual é o AS IS. TO BE é a situação desejada.', secao: 'mapa' },
        { tipo: 'completar', p: 'No fluxograma, a atividade é representada por um ______.', alts: ['retângulo', 'losango', 'oval', 'círculo cortado'], porque: 'Retângulo é tarefa; losango é decisão; oval marca início e fim.', secao: 'mapa' },
        { tipo: 'escolha', p: 'Etapas em fila com capacidades de 60, 45 e 20 pedidos por dia. Passando a primeira para 90, o processo entrega por dia:', alts: ['20 pedidos', '45 pedidos', '90 pedidos', '155 pedidos'], porque: 'A etapa de 20 é o gargalo e continua mandando. Capacidades em fila não se somam.', secao: 'melhoria' },
        { tipo: 'vf', p: 'Melhorar o fluxo de ponta a ponta exige extinguir os departamentos.', certa: false, porque: 'Os departamentos permanecem; o que muda é haver um dono e a atenção às passagens.', secao: 'conceito' },
        { tipo: 'escolha', p: 'A principal razão para padronizar uma rotina é:', alts: ['ter o mesmo resultado com qualquer executor', 'impedir que o método seja revisto depois', 'dispensar o treinamento de novos servidores', 'aumentar as assinaturas de controle'], porque: 'O padrão reduz a variação. Ele pode ser revisto e continua pedindo treinamento.', secao: 'padrao' },
      ],
      mapa: {
        'ges-processos-1': 'tipos', 'ges-processos-2': 'tipos', 'ges-processos-3': 'conceito', 'ges-processos-4': 'melhoria',
        'ges-processos-n1': 'melhoria', 'ges-processos-n2': 'conceito', 'ges-processos-n3': 'conceito', 'ges-processos-n4': 'mapa',
        'adm-processos-1': 'mapa', 'adm-processos-2': 'mapa', 'adm-processos-3': 'padrao', 'adm-processos-4': 'mapa',
        'adm-processos-n1': 'melhoria', 'adm-processos-n2': 'melhoria', 'adm-processos-n3': 'tipos', 'adm-processos-n4': 'mapa',
      },
      ligacoes: ['adm-qualidade', 'ges-projetos', 'ges-racionalizacao'],
    },
    'adm-qualidade': {
      fichas: ['adm-qualidade'],
      titulo: 'Ferramentas de melhoria: PDCA, Ishikawa, Pareto, 5W2H',
      edital: 'Específicas 305, item 8: identificação de problemas e oportunidades de aperfeiçoamento; qualidade no atendimento, eficiência.',
      cargos: ['305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina de gestão da qualidade, escrita de memória em 2026-12-22',
      naProva: 'Escolher a ferramenta certa para o caso, dizer em que etapa do PDCA está a ação e somar percentuais de Pareto.',
      antes: [
        'Para saber qual problema atacar primeiro e para saber por que ele acontece, usa-se a mesma ferramenta?',
        'Depois de testar uma melhoria e ver que deu certo, o trabalho acabou?',
      ],
      ideia: 'Melhorar é um ciclo: **achar o problema que mais pesa, descobrir as causas, agir com plano, conferir e fixar**. Cada ferramenta responde a uma pergunta diferente.',
      esquema: L(
        'Contar os casos        ► folha de verificação',
        'Qual pesa mais?        ► Pareto',
        'Por que acontece?      ► brainstorming + Ishikawa',
        'O que fazer e quem?    ► 5W2H',
        'Rodar a melhoria       ► PDCA: P ► D ► C ► A ► P ...'),
      termos: [
        ['Causa', 'o que provoca o problema.'],
        ['Efeito', 'o problema que se vê (fila, erro, atraso).'],
        ['Meta', 'o resultado que se quer, com número e prazo.'],
        ['Frequência', 'quantas vezes aconteceu.'],
        ['Padronizar', 'fixar o novo jeito como regra da rotina.'],
        ['Indicador', 'o número que se acompanha, como dias para responder.'],
      ],
      secoes: [
        {
          id: 'pdca', titulo: '1. PDCA: o ciclo que não termina',
          texto: L(
            'Quatro etapas, do inglês Plan, Do, Check, Act. A pista está no tempo do verbo do caso: ainda vai fazer, está fazendo, está comparando ou já está decidindo o que fica.',
            'Depois do Act, **recomeça** no Plan, a partir do novo patamar.'),
          quadro: {
            cab: ['Etapa', 'Faz', 'Pista no caso'],
            linhas: [
              ['**P**lan (planejar)', 'identifica o problema, fixa meta e método', '"definiu que..."'],
              ['**D**o (executar)', 'treina e aplica, muitas vezes em piloto', '"passou a usar..."'],
              ['**C**heck (verificar)', 'compara o obtido com a meta', '"mediu e comparou..."'],
              ['**A**ct (agir)', 'padroniza o que deu certo ou corrige', '"tornou regra..."'],
            ],
          },
          pare: {
            p: 'A biblioteca testou o agendamento por formulário, viu que a fila caiu e o incluiu no manual do setor. Em que etapa está a inclusão no manual?',
            r: 'Act: o que funcionou vira padrão.',
          },
        },
        {
          id: 'causas', titulo: '2. Achar causas: brainstorming e Ishikawa',
          texto: L(
            '**Brainstorming** é a chuva de ideias: primeiro todos falam, sem crítica; só depois se filtra.',
            'O **diagrama de Ishikawa** (causa e efeito, ou espinha de peixe) põe o problema na "cabeça" e organiza as causas possíveis em ramos. Os ramos clássicos são os **6M**: método, máquina, mão de obra, material, medida e meio ambiente. Em serviços, adaptam-se os nomes.',
            'Ele **organiza hipóteses**: não diz quantas vezes cada causa ocorreu nem qual é a maior. Para isso, é preciso contar.'),
          pare: {
            p: 'A equipe quer listar, por categoria, tudo o que pode estar atrasando a entrega de carteirinhas. Que ferramenta?',
            r: 'Ishikawa: agrupa as causas possíveis de um efeito.',
          },
        },
        {
          id: 'pareto', titulo: '3. Pareto: priorizar, com conta',
          texto: L(
            '**Pareto** é um gráfico de barras em ordem **decrescente**, com a linha do percentual acumulado. A ideia (regra 80/20, aproximada): poucas causas respondem pela maior parte do problema.',
            'Exemplo: 80 chamados à informática. Senha 36, impressora 24, rede 12, outros 8.',
            '1. Ordene da maior para a menor (já está).',
            '2. Calcule cada parte: 36 ÷ 80 = 45%; 24 ÷ 80 = 30%.',
            '3. Acumule: 45%, 75%, 90%, 100%.',
            'Atacando senha e impressora, alcança-se **75%** dos chamados.',
            'Erros comuns: somar quantidades e chamar de percentual (36 + 24 = 60%, mas o total é 80, não 100) e esquecer de ordenar.'),
          pare: {
            p: 'Num total de 50 falhas, as duas maiores causas têm 20 e 15. Quanto elas somam em percentual?',
            r: '35 ÷ 50 = 70%.',
          },
        },
        {
          id: 'plano', titulo: '4. 5W2H: o plano de ação',
          texto: L(
            'Sete perguntas, cinco começadas com W e duas com H em inglês. Serve para ninguém sair da reunião sem saber o combinado.',
            'A questão típica apresenta um plano e pede a pergunta que ficou **sem resposta**: confira uma a uma.'),
          quadro: {
            cab: ['Pergunta', 'Em português'],
            linhas: [
              ['What / Why', 'o quê / por quê'],
              ['Where / When', 'onde / quando'],
              ['Who', 'quem'],
              ['How / How much', 'como / quanto custa'],
            ],
          },
          pare: {
            p: '"Trocar as lâmpadas do bloco B, com a equipe de manutenção, em março, por R$ 900, para reduzir consumo, usando o estoque e a escada do setor." Falta alguma pergunta?',
            r: 'Não: há o quê, quem, quando, quanto, por quê, como e onde.',
          },
        },
        {
          id: 'outras', titulo: '5. As outras que aparecem nas alternativas',
          texto: L(
            'Reconheça cada uma por uma linha:'),
          quadro: {
            cab: ['Ferramenta', 'Para quê'],
            linhas: [
              ['Folha de verificação', 'coletar e contar ocorrências de forma padronizada'],
              ['Histograma', 'ver como os valores medidos se distribuem em faixas'],
              ['Gráfico de controle', 'ver se o processo varia dentro de limites ao longo do tempo'],
              ['Diagrama de dispersão', 'ver se duas variáveis andam juntas'],
              ['Fluxograma', 'mostrar a sequência das etapas'],
              ['Benchmarking', 'comparar com quem faz melhor, para aprender'],
            ],
          },
          pare: {
            p: 'Um servidor marca um risco numa tabela a cada ligação sobre matrícula, separando por assunto. Que ferramenta é?',
            r: 'Folha de verificação: coleta e contagem padronizadas. Depois os dados podem virar um Pareto.',
          },
        },
      ],
      vizinho: 'O desenho do processo (AS IS, TO BE, símbolos do fluxograma, gargalo) está em "Gestão por processos e mapeamento".',
      caso: {
        titulo: 'Filas no protocolo na semana de matrícula',
        passos: [
          'Uma semana de folha de verificação conta os motivos de retorno ao balcão.',
          'O Pareto mostra que "documento faltando" é o maior.',
          'A equipe faz brainstorming e organiza as causas num Ishikawa: aviso confuso, lista desatualizada.',
          'Armadilha: alguém quer escolher a causa mais votada como se estivesse provada. Antes, confira nos casos registrados.',
          '5W2H: reescrever a lista, a secretaria, até junho, sem custo.',
          'PDCA: testar em um curso, comparar os retornos com a meta e, se der certo, padronizar.',
        ],
      },
      banca: [
        ['Ishikawa ↔ Pareto', 'quais podem ser as causas × quais pesam mais.'],
        ['Check ↔ Act', 'comparar com a meta × decidir e padronizar.'],
        ['Plan ↔ Do', 'fixar meta e método × aplicar.'],
        ['"PDCA tem fim"', 'falso: é ciclo.'],
        ['Benchmarking ↔ brainstorming', 'comparar com referências × gerar ideias.'],
      ],
      macete: '**Pareto pesa, Ishikawa pergunta por quê, 5W2H manda fazer.**',
      checagem: [
        { tipo: 'escolha', p: 'Para saber quais poucos tipos de erro concentram a maioria das devoluções, usa-se:', alts: ['diagrama de Pareto', 'diagrama de Ishikawa', 'fluxograma', 'plano 5W2H'], porque: 'Pareto ordena por frequência e mostra o acumulado.', secao: 'pareto' },
        { tipo: 'vf', p: 'O diagrama de Ishikawa informa quantas vezes cada causa ocorreu no período.', certa: false, porque: 'Ele organiza causas possíveis. Quem conta é a folha de verificação; quem ordena é o Pareto.', secao: 'causas' },
        { tipo: 'completar', p: 'Comparar o tempo de atendimento obtido com a meta fixada é a etapa ______ do PDCA.', alts: ['Check', 'Plan', 'Do', 'Act'], porque: 'Verificar é confrontar o resultado com o planejado.', secao: 'pdca' },
        { tipo: 'escolha', p: 'Em 40 reclamações, as duas maiores causas têm 18 e 10. Juntas, elas respondem por:', alts: ['70%', '28%', '45%', '25%'], porque: '28 ÷ 40 = 70%. 28% é a soma em casos; 45% e 25% são cada causa sozinha.', secao: 'pareto' },
        { tipo: 'vf', p: 'No brainstorming, cada ideia deve ser julgada assim que é dita.', certa: false, porque: 'A crítica vem depois; no primeiro momento, o objetivo é quantidade de ideias.', secao: 'causas' },
        { tipo: 'escolha', p: 'Um plano diz o que será feito, onde, quando, como, por quê e quanto custa. Falta responder:', alts: ['Who (quem)', 'Why (por quê)', 'When (quando)', 'How much (quanto)'], porque: 'Dos sete itens, só o responsável não foi indicado.', secao: 'plano' },
      ],
      mapa: {
        'adm-qualidade-1': 'pareto', 'adm-qualidade-2': 'pdca', 'adm-qualidade-3': 'plano', 'adm-qualidade-4': 'pdca',
        'adm-qualidade-n1': 'outras', 'adm-qualidade-n2': 'plano', 'adm-qualidade-n3': 'pdca', 'adm-qualidade-n4': 'pareto',
      },
      ligacoes: ['adm-processos', 'ges-qualidade-ambiente'],
    },
    'ges-qualidade-ambiente': {
      fichas: ['ges-qualidade-ambiente'],
      titulo: 'Qualidade total, gestão ambiental e tipos de inovação',
      edital: 'Específicas 402, item 23: Sustentabilidade; Gestão Ambiental; Gestão da Qualidade; Gestão da Inovação.',
      cargos: ['402'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'Lei 12.305/2010, Lei 6.938/1981 e CF art. 225 no planalto.gov.br em 2026-12-22; autores da qualidade e Manual de Oslo escritos de memória',
      naProva: 'A ordem dos resíduos com um degrau trocado; autor da qualidade trocado; tipo de inovação num caso curto.',
      antes: [
        'Reciclar é a primeira coisa que a lei manda fazer com o lixo?',
        'Uma ideia genial que ninguém usa é uma inovação?',
      ],
      ideia: 'Três temas num item: fazer **bem feito e melhorar sempre** (qualidade), **gerar menos dano** (ambiente) e **pôr o novo em uso** (inovação).',
      esquema: L(
        'Qualidade: inspeção ► controle ► garantia ► qualidade total',
        'Resíduos:  não gerar ► reduzir ► reutilizar ► reciclar',
        '           ► tratar ► dispor o rejeito',
        'Inovação:  incremental (melhora) | radical (muito nova)',
        '           | disruptiva (começa simples e desbanca)'),
      termos: [
        ['Resíduo sólido', 'o que se descarta e ainda pode ter destino útil.'],
        ['Rejeito', 'o que sobra quando não há mais como aproveitar ou tratar.'],
        ['Logística reversa', 'o caminho de volta do produto usado até o setor empresarial.'],
        ['Impacto ambiental', 'mudança no meio ambiente causada por uma atividade.'],
        ['Licenciamento', 'autorização ambiental para instalar ou operar algo que pode poluir.'],
        ['Qualidade total', 'qualidade como tarefa de todos, em todas as etapas.'],
      ],
      secoes: [
        {
          id: 'qualidade', titulo: '1. Qualidade total e seus autores',
          texto: L(
            'A visão antiga **inspeciona no fim** e separa o defeituoso. A qualidade total (TQM) **previne**: melhoria contínua, foco em quem usa o serviço, participação de todos e decisão com base em dados.',
            'O método de base é o **PDCA**: planejar, executar, verificar e agir, em ciclo.',
            'A **ISO 9001** é a norma que certifica o sistema de gestão da qualidade; certifica o sistema, não cada produto.'),
          quadro: {
            cab: ['Autor', 'Marca que cai'],
            linhas: [
              ['**Deming**', 'PDCA e os 14 pontos'],
              ['**Juran**', 'trilogia: planejar, controlar e melhorar a qualidade'],
              ['**Crosby**', 'zero defeito, fazer certo da primeira vez'],
              ['**Ishikawa**', 'diagrama de causa e efeito, círculos de qualidade'],
              ['**Feigenbaum**', 'controle total da qualidade'],
            ],
          },
          pare: {
            p: 'Um setor decide conferir os certificados só na saída e refazer os errados. Isso é qualidade total?',
            r: 'Não. É inspeção no fim. A qualidade total ataca a causa para o erro não nascer.',
          },
        },
        {
          id: 'residuos', titulo: '2. Resíduos: a ordem de prioridade',
          texto: L(
            'A Política Nacional de Resíduos Sólidos (Lei 12.305/2010) fixa uma **escada**: só se desce quando o degrau de cima não resolve. Aterro é para **rejeito**, no fim.',
            '**Logística reversa** é obrigatória para fabricantes, importadores, distribuidores e comerciantes de, entre outros, agrotóxicos, pilhas e baterias, pneus, óleos lubrificantes, certas lâmpadas e eletroeletrônicos (art. 33).',
            'Entre os princípios: **poluidor-pagador** (quem polui arca com o custo), **protetor-recebedor** (quem protege pode ser recompensado) e **responsabilidade compartilhada** pelo ciclo de vida (art. 6º).'),
          lei: [{ ref: 'Art. 9º', texto: '... a seguinte ordem de prioridade: **não geração**, redução, reutilização, reciclagem, tratamento dos resíduos sólidos e disposição final ambientalmente adequada dos **rejeitos**.' }],
          pare: {
            p: 'Um campus quer comprar coletores para reciclar os copos descartáveis. O que a ordem da lei sugere antes?',
            r: 'Não gerar: adotar canecas e reduzir os copos. Reciclar é o quarto degrau (art. 9º).',
          },
        },
        {
          id: 'ambiente', titulo: '3. Constituição e Política do Meio Ambiente',
          texto: L(
            'O art. 225 da Constituição dá a todos o direito ao meio ambiente equilibrado e impõe o dever de defendê-lo ao **Poder Público e à coletividade**.',
            'Cabe ao Poder Público exigir **estudo prévio** de impacto para obra ou atividade que possa causar **significativa** degradação, com publicidade (§ 1º, IV).',
            'A Lei 6.938/1981 lista os **instrumentos** da Política Nacional do Meio Ambiente (art. 9º). Entre eles: padrões de qualidade, zoneamento ambiental, avaliação de impactos, licenciamento e revisão de atividades poluidoras, e áreas especialmente protegidas.'),
          lei: [{ ref: 'CF, art. 225, § 1º, IV', texto: 'exigir, na forma da lei, para instalação de obra ou atividade potencialmente causadora de **significativa** degradação do meio ambiente, estudo **prévio** de impacto ambiental, a que se dará **publicidade**;' }],
          pare: {
            p: 'A obra já está pronta e alguém propõe fazer agora o estudo de impacto exigido pela Constituição. Serve?',
            r: 'Não cumpre a regra: o estudo é prévio à instalação e deve ser público.',
          },
        },
        {
          id: 'inovacao', titulo: '4. Inovação: o que conta e os tipos',
          texto: L(
            'Pelo **Manual de Oslo** (guia da OCDE, 4ª edição), inovação é produto ou processo **novo ou melhorado**, bem diferente do anterior e **posto em uso** (ou à disposição dos usuários). Basta ser novo para a organização.',
            'Ideia guardada é, no máximo, invenção.'),
          quadro: {
            cab: ['Tipo', 'Traço', 'Autor ligado'],
            linhas: [
              ['**Incremental**', 'melhora o que já existe', ''],
              ['**Radical**', 'muda muito a tecnologia ou o serviço', ''],
              ['**Disruptiva**', 'começa simples e barata, em nicho, e toma o mercado', 'Christensen'],
              ['**Aberta**', 'usa ideias de dentro e de fora', 'Chesbrough'],
            ],
          },
          pare: {
            p: 'A secretaria acrescentou ao sistema antigo um aviso automático por e-mail. Que tipo de inovação?',
            r: 'Incremental: aperfeiçoa o que já existia.',
          },
        },
      ],
      vizinho: 'O **marco legal** da inovação (Lei 10.973/2004: ICT, NIT, incubadora) tem leitura própria. PDCA, Pareto e 5W2H estão em "Ferramentas de melhoria".',
      caso: {
        titulo: 'Plano de sustentabilidade de um campus',
        passos: [
          'A comissão envolve ensino, compras e limpeza: a qualidade é de todos.',
          'Mede o que se descarta: papel, copos, lâmpadas, equipamentos velhos.',
          'Primeiro corta a geração: processo sem papel e fim do copo descartável.',
          'Depois reutiliza móveis entre setores e separa o reciclável.',
          'Armadilha: alguém manda as lâmpadas fluorescentes ao lixo comum "porque são poucas". Elas entram na logística reversa.',
          'Mede de novo em seis meses e ajusta o plano.',
        ],
      },
      banca: [
        ['Redução ↔ reciclagem', 'reduzir vem antes.'],
        ['Resíduo ↔ rejeito', 'ainda aproveitável × sem outra saída.'],
        ['Deming ↔ Juran ↔ Crosby', 'PDCA × trilogia × zero defeito.'],
        ['Invenção ↔ inovação', 'criar × pôr em uso.'],
        ['"Qualidade é do setor de inspeção"', 'falso na qualidade total.'],
      ],
      macete: 'Escada dos resíduos: **não, menos, de novo, transforma, trata, enterra**.',
      checagem: [
        { tipo: 'escolha', p: 'Na ordem de prioridade da Lei 12.305, logo depois da redução vem:', alts: ['reutilização', 'reciclagem', 'tratamento', 'não geração'], porque: 'Não geração, redução, reutilização, reciclagem, tratamento, disposição final.', secao: 'residuos' },
        { tipo: 'vf', p: 'O estudo de impacto exigido pelo art. 225 é sigiloso até a conclusão da obra.', certa: false, porque: 'É prévio, e a ele se dá publicidade.', secao: 'ambiente' },
        { tipo: 'completar', p: 'Quem defende o "zero defeito" é ______.', alts: ['Crosby', 'Juran', 'Deming', 'Feigenbaum'], porque: 'Juran é a trilogia, Deming o PDCA, Feigenbaum o controle total.', secao: 'qualidade' },
        { tipo: 'escolha', p: 'É instrumento da Política Nacional do Meio Ambiente:', alts: ['o zoneamento ambiental', 'o orçamento participativo', 'o plano de cargos ambientais', 'o relatório de gestão fiscal'], porque: 'O zoneamento está no art. 9º da Lei 6.938; os demais não.', secao: 'ambiente' },
        { tipo: 'vf', p: 'Para o Manual de Oslo, só há inovação se a novidade for inédita no mundo.', certa: false, porque: 'Pode ser nova apenas para a organização, desde que difira bastante e esteja em uso.', secao: 'inovacao' },
        { tipo: 'vf', p: 'Comerciantes de pilhas têm obrigação ligada à logística reversa.', certa: true, porque: 'O art. 33 alcança fabricantes, importadores, distribuidores e comerciantes.', secao: 'residuos' },
      ],
      mapa: {
        'ges-qualidade-ambiente-1': 'qualidade', 'ges-qualidade-ambiente-2': 'residuos', 'ges-qualidade-ambiente-3': 'inovacao', 'ges-qualidade-ambiente-4': 'qualidade',
        'ges-qualidade-ambiente-n1': 'ambiente', 'ges-qualidade-ambiente-n2': 'qualidade', 'ges-qualidade-ambiente-n3': 'qualidade', 'ges-qualidade-ambiente-n4': 'inovacao',
      },
      ligacoes: ['ges-inovacao', 'adm-qualidade'],
    },
    'ges-empreendedorismo': {
      fichas: ['ges-empreendedorismo'],
      titulo: 'Empreendedorismo e intraempreendedorismo',
      edital: 'Específicas 402, item 24: Empreendedorismo.',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Schumpeter, McClelland, Pinchot, Osterwalder e Pigneur, Ries, Dornelas), escrita de memória em 2026-12-22',
      naProva: 'Ligar autor a ideia, reconhecer o tipo de empreendedorismo num caso e separar plano de negócios de Canvas.',
      antes: [
        'Um servidor público pode ser empreendedor sem abrir empresa?',
        'Empreender é arriscar tudo sem fazer contas?',
      ],
      ideia: 'Empreender é **perceber uma oportunidade e agir para transformá-la em valor**, assumindo riscos calculados. Pode ocorrer numa empresa nova, numa causa social ou dentro de um órgão.',
      esquema: L(
        'Oportunidade ou problema',
        '   └─ ideia ► testar (protótipo) ► modelo (Canvas)',
        '                  └─ plano de negócios ► executar ► ajustar',
        'Onde: empresa própria | dentro da organização | causa social'),
      termos: [
        ['Risco calculado', 'arriscar depois de estimar o que se pode perder.'],
        ['Modelo de negócio', 'o jeito como a iniciativa cria, entrega e sustenta valor.'],
        ['Proposta de valor', 'o problema do cliente que se resolve e por que escolheriam você.'],
        ['Protótipo ou MVP', 'versão simples (produto mínimo viável) para testar a ideia.'],
        ['Viabilidade', 'se a ideia se sustenta no mercado, na operação e no dinheiro.'],
        ['Intraempreendedor', 'quem empreende dentro da organização onde trabalha.'],
      ],
      secoes: [
        {
          id: 'autores', titulo: '1. Três autores que a banca cita',
          texto: L(
            '**Schumpeter** (economista): o empreendedor introduz **combinações novas** que derrubam as antigas, a **destruição criativa**. As combinações: novo bem, novo método de produção, novo mercado, nova fonte de matéria-prima e nova forma de organizar um setor.',
            '**McClelland** (psicólogo): três necessidades movem as pessoas, **realização**, afiliação e poder. O empreendedor se destaca pela de realização: metas desafiadoras e retorno sobre o que fez.',
            '**Pinchot**: popularizou o **intraempreendedorismo**.',
            'Cuidado: destruição criativa não é crise nem falência em si. É o **novo substituindo o velho**.'),
          pare: {
            p: 'O streaming de música fez as lojas de discos encolherem. Que conceito de Schumpeter isso ilustra?',
            r: 'Destruição criativa: a inovação cria um mercado e desfaz o anterior.',
          },
        },
        {
          id: 'tipos', titulo: '2. Tipos de empreendedorismo',
          texto: L(
            'No caso, procure **por que** e **onde** a pessoa empreende.',
            'O social pode vender e ter receita; o que o define é o objetivo: a sobra serve à causa.'),
          quadro: {
            cab: ['Tipo', 'Pista'],
            linhas: [
              ['**Por necessidade**', 'não achou outra fonte de renda'],
              ['**Por oportunidade**', 'viu uma demanda e escolheu aproveitar'],
              ['**Social**', 'o fim é resolver problema da comunidade'],
              ['**Corporativo (intra)**', 'inova dentro da organização'],
              ['**Público**', 'intraempreender no setor público, para gerar valor à sociedade'],
            ],
          },
          pare: {
            p: 'Um técnico-administrativo, ainda empregado, abre uma loja porque notou que faltava assistência para instrumentos de laboratório na cidade. Necessidade ou oportunidade?',
            r: 'Oportunidade: ele tem renda e age porque enxergou uma demanda.',
          },
        },
        {
          id: 'intra', titulo: '3. Intraempreendedorismo no órgão público',
          texto: L(
            'O servidor não visa lucro, mas pode empreender: identifica um problema, testa uma solução, convence colegas e chefia, mede o resultado.',
            'A organização ajuda quando dá autonomia, tolera erro de teste e reconhece a ideia. Atrapalha quando pune toda tentativa.',
            'Limite: no setor público vale a **legalidade**. Inovar não é ignorar a norma; é agir no espaço que ela permite ou propor que mude.',
            'Não confunda com **reengenharia** (redesenho radical de processos decidido pela organização) nem com **terceirização** (passar a atividade a outra empresa).'),
          pare: {
            p: 'Uma bibliotecária cria, com aval da chefia, um empréstimo de notebooks que não existia. Ela abriu negócio?',
            r: 'Não. É intraempreendedorismo: inovação por iniciativa própria dentro da instituição.',
          },
        },
        {
          id: 'canvas', titulo: '4. Plano de negócios × Canvas × MVP',
          texto: L(
            'Os três ajudam a planejar, em profundidades diferentes.',
            'Os **nove blocos** do Canvas, em quatro grupos: clientes (segmentos, relacionamento, canais); oferta (proposta de valor); infraestrutura (parcerias, atividades, recursos); dinheiro (receitas e custos).',
            'O **MVP** (Ries, startup enxuta) é o menor produto que permite aprender com clientes reais antes de gastar muito.'),
          quadro: {
            cab: ['', 'Plano de negócios', 'Canvas', 'MVP'],
            linhas: [
              ['É', 'documento detalhado', 'quadro de uma página', 'versão simples do produto'],
              ['Serve para', 'analisar mercado, operação e finanças', 'visualizar o modelo', 'testar hipóteses'],
              ['Autor', 'vários', 'Osterwalder e Pigneur', 'Ries'],
            ],
          },
          pare: {
            p: 'Estudantes querem saber se alguém pagaria por marmitas saudáveis e vendem 20 numa semana antes de montar cozinha. O que fizeram?',
            r: 'Um MVP: teste barato da ideia com clientes de verdade.',
          },
        },
      ],
      vizinho: 'O **marco legal da inovação** (Lei 10.973) trata do empreendedorismo com incubadoras e parques. Ver a leitura sobre a lei.',
      caso: {
        titulo: 'Horta que virou projeto de renda',
        passos: [
          'Uma docente nota que mulheres de um bairro vizinho produzem hortaliças e perdem parte por falta de venda.',
          'Com as estudantes, vende cestas por um mês para alguns servidores: é o MVP.',
          'Desenha o Canvas: quem compra, o que valoriza, como entregar, quanto custa.',
          'Escreve o plano de negócios para buscar apoio, com mercado, operação e finanças.',
          'Armadilha: alguém diz que, como há venda, não pode ser social. Pode: a renda das famílias é o objetivo.',
          'Dentro do instituto, a iniciativa da docente é intraempreendedora; para o bairro, é empreendimento social.',
        ],
      },
      banca: [
        ['Schumpeter ↔ McClelland', 'destruição criativa × necessidade de realização.'],
        ['Necessidade ↔ oportunidade', 'falta de opção × escolha.'],
        ['Plano de negócios ↔ Canvas', 'documento extenso × nove blocos numa página.'],
        ['"Empreender exige lucro"', 'falso: há social e público.'],
        ['"Aceita qualquer risco"', 'falso: risco calculado.'],
      ],
      macete: 'Dentro do emprego = **intra**; pela causa = **social**; sem alternativa = **necessidade**.',
      checagem: [
        { tipo: 'escolha', p: 'Buscar metas desafiadoras e querer retorno sobre o próprio desempenho revela, em McClelland, necessidade de:', alts: ['realização', 'afiliação', 'poder', 'segurança'], porque: 'Realização é a marca do empreendedor; afiliação é pertencer, poder é influenciar.', secao: 'autores' },
        { tipo: 'vf', p: 'O empreendedorismo social não pode vender produtos nem ter receita.', certa: false, porque: 'Pode. O que o caracteriza é a finalidade social.', secao: 'tipos' },
        { tipo: 'completar', p: 'O Business Model Canvas organiza o modelo de negócio em ______ blocos.', alts: ['nove', 'quatro', 'cinco', 'sete'], porque: 'São nove: clientes, oferta, infraestrutura e finanças.', secao: 'canvas' },
        { tipo: 'vf', p: 'No setor público, o intraempreendedor pode deixar de cumprir uma norma se o resultado for bom.', certa: false, porque: 'A legalidade continua valendo. Ele inova dentro da norma ou propõe mudá-la.', secao: 'intra' },
        { tipo: 'escolha', p: 'Perdeu o emprego e, sem outra saída, passou a vender lanches. É empreendedorismo:', alts: ['por necessidade', 'por oportunidade', 'social', 'corporativo'], porque: 'A pista é a falta de alternativa de renda.', secao: 'tipos' },
        { tipo: 'escolha', p: 'Para testar com pouco gasto se há quem use um novo aplicativo, o indicado é:', alts: ['lançar um produto mínimo viável', 'redigir o plano financeiro de cinco anos', 'terceirizar o desenvolvimento completo', 'registrar a marca antes de qualquer teste'], porque: 'O MVP gera aprendizado com usuários reais antes do investimento grande.', secao: 'canvas' },
      ],
      mapa: {
        'ges-empreendedorismo-1': 'autores', 'ges-empreendedorismo-2': 'intra', 'ges-empreendedorismo-3': 'canvas', 'ges-empreendedorismo-4': 'tipos',
        'ges-empreendedorismo-n1': 'autores', 'ges-empreendedorismo-n2': 'tipos', 'ges-empreendedorismo-n3': 'canvas', 'ges-empreendedorismo-n4': 'autores',
      },
      ligacoes: ['ges-inovacao', 'ges-qualidade-ambiente'],
    },
    'ges-inovacao': {
      fichas: ['ges-inovacao'],
      titulo: 'Marco legal de ciência, tecnologia e inovação',
      edital: 'Específicas 402, item 28: Inovação. Lei nº 13.243, de 11 de janeiro de 2016, e suas alterações.',
      cargos: ['402'],
      tipo: 'lei-extensa',
      minutos: 11,
      conferido: 'Lei 10.973/2004 (com a Lei 13.243/2016) no planalto.gov.br em 2026-12-22',
      naProva: 'Definições do art. 2º trocadas entre si; os percentuais do criador; o que a ICT "pode" e o que "deve"; a exclusividade.',
      antes: [
        'Uma empresa pode usar o laboratório de um Instituto Federal para pesquisar?',
        'Quem inventa algo na instituição recebe parte do dinheiro que ela ganhar com o invento?',
      ],
      ideia: 'A Lei 10.973/2004, muito alterada pela 13.243/2016, **aproxima quem pesquisa de quem produz**: permite que instituições públicas façam parceria, dividam estrutura, licenciem invenções e remunerem quem criou.',
      esquema: L(
        'Governo e agência de fomento ── dinheiro e incentivo ──┐',
        '                                                        ▼',
        'ICT (pesquisa) ◄── parceria, serviço, licença ──► Empresa',
        '   ├─ política de inovação + NIT',
        '   └─ criador (ganha de 5% a 1/3)',
        'Ambientes: incubadora | parque | polo'),
      termos: [
        ['ICT', 'Instituição Científica, Tecnológica e de Inovação: tem a pesquisa ou o desenvolvimento na missão.'],
        ['NIT', 'Núcleo de Inovação Tecnológica: o setor que cuida da política de inovação da ICT.'],
        ['Criação', 'o invento ou obra técnica: patente, desenho industrial, programa de computador, cultivar etc.'],
        ['Licenciar', 'autorizar outro a usar ou explorar a criação, sem vendê-la.'],
        ['Transferência de tecnologia', 'passar a quem vai usar o conhecimento sobre como fazer.'],
        ['Fomento', 'apoio em dinheiro a pesquisa e inovação.'],
      ],
      secoes: [
        {
          id: 'principios', titulo: '1. Para que a lei existe', artigos: 'arts. 1º, 5º e 27',
          texto: L(
            'A lei busca capacitação e **autonomia tecnológica** e o desenvolvimento do sistema produtivo nacional e regional (art. 1º).',
            'Entre os **princípios** (art. 1º, parágrafo único): ciência e tecnologia como estratégicas para o desenvolvimento, **redução das desigualdades regionais**, **descentralização** em cada esfera de governo, cooperação entre setor público e privado, **simplificação** de procedimentos com **controle por resultados** e uso do **poder de compra do Estado** para fomentar a inovação.',
            'Entre as **diretrizes** (art. 27): prioridade às regiões menos desenvolvidas e à Amazônia, tratamento favorecido às microempresas e empresas de pequeno porte e difusão de **tecnologias sociais**.',
            'O poder público pode até ser **sócio minoritário** de empresa para desenvolver produto ou processo inovador; a propriedade intelectual dos resultados é da empresa (art. 5º).'),
          pare: {
            p: 'Um edital estadual quer financiar só empresas da capital, "onde há mais estrutura". Que princípio e que diretriz da lei apontam em outra direção?',
            r: 'A redução das desigualdades regionais (art. 1º) e a prioridade às regiões menos desenvolvidas (art. 27, I).',
          },
        },
        {
          id: 'definicoes', titulo: '2. Quem é quem', artigos: 'art. 2º',
          texto: L(
            'O estudante de Instituto Federal está dentro de uma **ICT**. A ICT pode ser órgão ou entidade **pública**, direta ou indireta, **ou** pessoa jurídica **privada sem fins lucrativos**, brasileira, com pesquisa ou desenvolvimento na missão.',
            '**Inovação:** novidade ou aperfeiçoamento no ambiente produtivo e social que resulte em novos produtos, serviços ou processos, ou que agregue funcionalidades a algo existente com ganho efetivo.',
            '**Criação** inclui programa de computador. **Criador** é sempre **pessoa física**.'),
          quadro: {
            cab: ['Figura', 'O que é'],
            linhas: [
              ['Extensão tecnológica', 'atividade que ajuda a desenvolver, aperfeiçoar e difundir soluções tecnológicas para a sociedade e o mercado'],
              ['Agência de fomento', 'órgão ou instituição, **pública ou privada**, que financia'],
              ['Fundação de apoio', 'fundação que apoia projetos das ICTs'],
              ['NIT', 'estrutura de uma ou mais ICTs que **gere a política de inovação**'],
              ['Pesquisador público', 'ocupante de cargo efetivo, militar ou empregado público que pesquisa por atribuição'],
              ['Inventor independente', 'pessoa física **sem** cargo efetivo, militar ou emprego público'],
            ],
          },
          pare: {
            p: 'Um aposentado, sem cargo nem emprego público, inventa um dosador em casa. Como a lei o chama?',
            r: 'Inventor independente (art. 2º, IX).',
          },
        },
        {
          id: 'ambientes', titulo: '3. Incubadora, parque, polo e estímulos', artigos: 'arts. 2º, 3º-B e 19',
          texto: L(
            'Os três ambientes são o trio que a banca embaralha.',
            'A União, os Estados, o DF, os Municípios, as agências e as ICTs **podem** apoiar esses ambientes; o poder público pode ceder o uso de imóveis, mediante **contrapartida obrigatória**, financeira ou não (art. 3º-B).',
            'Para empresas, há instrumentos como **subvenção** (dinheiro sem devolução, com contrapartida), financiamento, participação societária, **bônus tecnológico**, encomenda tecnológica, incentivos fiscais, bolsas e o poder de compra do Estado (art. 19).'),
          quadro: {
            cab: ['Ambiente', 'Traço que o identifica'],
            linhas: [
              ['**Incubadora**', 'apoio **logístico, gerencial e tecnológico** para criar e desenvolver empresas'],
              ['**Parque tecnológico**', 'complexo **planejado** que reúne empresas e ICTs'],
              ['**Polo tecnológico**', 'ambiente em certo espaço geográfico, com predomínio de **micro, pequenas e médias** empresas, ligadas a ICT'],
            ],
          },
          pare: {
            p: 'Uma região concentra muitas pequenas empresas de cerâmica que trabalham com os laboratórios de um instituto. É parque ou polo?',
            r: 'Polo: presença dominante de micro, pequenas e médias empresas num espaço geográfico, com vínculo com ICT.',
          },
        },
        {
          id: 'estrutura', titulo: '4. O que a ICT pública oferece', artigos: 'arts. 4º, 8º e 9º',
          texto: L(
            'Tudo aqui é contrato ou convênio. No art. 4º há **contrapartida** (financeira ou não) e **prazo determinado**, e a atividade própria da ICT não pode ser prejudicada.',
            '**Art. 4º:** compartilhar laboratórios com ICT ou empresas para incubação; permitir o uso deles, nas próprias dependências, por ICT, empresas **ou pessoas físicas**; e permitir o uso do **capital intelectual**.',
            '**Art. 8º:** prestar serviços técnicos especializados. O servidor envolvido pode receber **adicional variável**, que **não se incorpora** à remuneração.',
            '**Art. 9º:** **acordo de parceria** para pesquisa conjunta. Servidor, empregado e **aluno de curso técnico**, graduação ou pós podem receber **bolsa de estímulo à inovação**. A propriedade intelectual e a divisão de resultados são definidas no instrumento.'),
          lei: [{ ref: 'Art. 9º, § 3º', texto: '... podendo a ICT ceder ao parceiro privado a **totalidade** dos direitos de propriedade intelectual mediante **compensação** financeira ou não financeira, desde que economicamente mensurável.' }],
          pare: {
            p: 'Uma empresa quer usar, por seis meses, o laboratório de solos do campus nos fins de semana, pagando em equipamentos. A lei permite?',
            r: 'Sim: contrapartida não financeira vale, há prazo determinado e não atrapalha a atividade-fim (art. 4º).',
          },
        },
        {
          id: 'licenca', titulo: '5. Licenciar, ceder e proteger', artigos: 'arts. 6º, 11 e 12',
          texto: L(
            'A ICT pública **pode** transferir tecnologia e licenciar o que criou, sozinha ou em parceria.',
            'Empresa com exclusividade que **não comercializa** no prazo do contrato **perde** o direito (§ 3º). Criação de **relevante interesse público** reconhecido pelo Executivo: só **sem** exclusividade (§ 5º).',
            'A ICT pode **ceder** seus direitos: ao **criador**, de graça; a terceiro, mediante remuneração (art. 11).',
            'Ninguém envolvido pode divulgar a criação sem **autorização** da ICT: publicar antes pode prejudicar a patente (art. 12).'),
          quadro: {
            cab: ['Exclusividade', 'Precisa de oferta pública?'],
            linhas: [
              ['Criação só da ICT, com exclusividade', 'Sim: extrato da oferta no site oficial (§ 1º)'],
              ['Desenvolvida **junto com a empresa**', 'Não: define-se a remuneração no contrato (§ 1º-A)'],
              ['Sem exclusividade', 'Não: contrato direto (§ 2º)'],
            ],
          },
          pare: {
            p: 'Um pesquisador quer apresentar num congresso o mecanismo que criou no instituto, ainda sem pedido de patente. Pode, por conta própria?',
            r: 'Não. Precisa de autorização expressa da ICT antes de divulgar (art. 12).',
          },
        },
        {
          id: 'gestao', titulo: '6. Política de inovação, NIT e ganhos do criador', artigos: 'arts. 13 a 16',
          texto: L(
            'A ICT de direito público **deve** instituir política de inovação (art. 15-A) e **dispor de NIT**, próprio ou em associação com outras (art. 16).',
            'O NIT, entre outras coisas, zela pela política, opina e promove a proteção das criações, avalia pedidos de inventor independente e negocia a transferência de tecnologia.',
            'O pesquisador pode pedir **licença sem remuneração** para abrir empresa de inovação, fora do estágio probatório: até **3 anos**, renovável por igual período (art. 15).',
            'Já o pesquisador em **dedicação exclusiva** pode exercer atividade remunerada de pesquisa e inovação em outra ICT ou em empresa, se convier ao órgão de origem e sem abandonar o ensino ou a pesquisa de lá (art. 14-A).'),
          lei: [{ ref: 'Art. 13', texto: 'É assegurada ao criador participação mínima de **5% (cinco por cento)** e máxima de **1/3 (um terço)** nos ganhos econômicos, auferidos pela ICT, resultantes de contratos de transferência de tecnologia e de licenciamento...' }],
          pare: {
            p: 'A política de um instituto fixa em 50% a parte do inventor nos royalties. É válida?',
            r: 'Não: o intervalo legal é de 5% a um terço (art. 13).',
          },
        },
        {
          id: 'encomenda', titulo: '7. Encomenda tecnológica e inventor independente', artigos: 'arts. 20 e 22',
          texto: L(
            'Quando o problema ainda **não tem solução pronta**, a administração pode **contratar diretamente** ICT, entidade privada sem fins lucrativos ou empresa para pesquisar e desenvolver, com **risco tecnológico** (pode não dar certo).',
            'O pagamento é **proporcional aos trabalhos executados**. Sem o resultado esperado, o contratante, depois de auditoria, pode **prorrogar** ou encerrar com relatório. A lei não manda devolver o que foi pago pelo trabalho feito.',
            'Depois, o produto pode ser comprado com **dispensa de licitação**, inclusive do próprio desenvolvedor (§ 4º).',
            'O **inventor independente** com pedido de patente depositado pode pedir que uma ICT pública **adote** sua criação. O NIT avalia e responde em até **6 meses**; há divisão de ganhos (art. 22).'),
          pare: {
            p: 'Um órgão quer um sensor que ainda não existe. Pode escolher uma empresa e pagar mesmo que a pesquisa falhe?',
            r: 'Sim, pela encomenda tecnológica: contratação direta, paga pelos trabalhos executados (art. 20).',
          },
        },
      ],
      vizinho: 'A Constituição trata de ciência, tecnologia e inovação nos arts. 218 a 219-B. A Lei 14.133 rege as compras comuns; os tipos de inovação (radical, disruptiva) são doutrina.',
      caso: {
        titulo: 'Secador de sementes do campus',
        passos: [
          'Um docente cria, no laboratório, um secador e avisa o NIT antes de publicar.',
          'O NIT opina pela proteção e o pedido de patente é feito.',
          'Uma empresa que não participou quer exclusividade: sai antes o extrato da oferta no site.',
          'Armadilha: alguém diz que instituição pública só licencia por licitação. A lei dá rito próprio.',
          'Contrato assinado, o docente repassa o conhecimento necessário.',
          'Chegam royalties: o criador recebe entre 5% e um terço dos ganhos, deduzidas as despesas de proteção.',
          'Se a empresa não comercializar no prazo, perde a exclusividade.',
        ],
      },
      banca: [
        ['Parque ↔ polo ↔ incubadora', 'complexo planejado × região de pequenas empresas × apoio para nascer empresa.'],
        ['NIT ↔ fundação de apoio ↔ agência', 'gere a política × apoia projetos × financia.'],
        ['5% a 1/3', 'trocam por 5% a 20% ou 10% a 50%.'],
        ['"Exclusividade sempre exige oferta"', 'falso: há a exceção do desenvolvimento conjunto.'],
        ['"Só a administração pública é ICT"', 'falso: privada sem fins lucrativos também.'],
        ['"Deve" ↔ "pode"', 'política e NIT: deve. Parceria e licença: pode.'],
      ],
      macete: 'Criador: **do cinco ao terço**. Exclusividade: **oferta no site, salvo se a empresa criou junto**.',
      checagem: [
        { tipo: 'escolha', p: 'O complexo planejado de desenvolvimento empresarial e tecnológico que une empresas e ICTs é o:', alts: ['parque tecnológico', 'polo tecnológico', 'núcleo de inovação', 'bônus tecnológico'], porque: 'A palavra-chave é "complexo planejado". O polo é marcado pelo predomínio de micro, pequenas e médias empresas.', secao: 'ambientes' },
        { tipo: 'vf', p: 'Uma associação privada sem fins lucrativos, brasileira, com pesquisa na missão, pode ser ICT.', certa: true, porque: 'A definição inclui órgãos públicos e pessoas jurídicas privadas sem fins lucrativos.', secao: 'definicoes' },
        { tipo: 'completar', p: 'O pesquisador público pode ter licença sem remuneração para abrir empresa por até ______ anos, renovável por igual período.', alts: ['3', '2', '4', '5'], porque: 'São até 3 anos consecutivos, fora do estágio probatório (art. 15).', secao: 'gestao' },
        { tipo: 'escolha', p: 'Uma ICT arrecadou royalties e já fez as deduções legais, restando R$ 60.000 de ganho. A parte máxima do criador é:', alts: ['R$ 20.000', 'R$ 30.000', 'R$ 3.000', 'R$ 12.000'], porque: 'O teto é um terço: 60.000 ÷ 3 = 20.000. R$ 3.000 é o piso de 5%.', secao: 'gestao' },
        { tipo: 'vf', p: 'O adicional pago ao servidor por serviço técnico prestado pela ICT incorpora-se à aposentadoria.', certa: false, porque: 'É variável e a lei veda a incorporação a vencimentos, remuneração ou proventos.', secao: 'estrutura' },
        { tipo: 'vf', p: 'A tecnologia de relevante interesse público, assim reconhecida pelo Executivo, pode ser licenciada com exclusividade.', certa: false, porque: 'Nesse caso, somente a título não exclusivo (art. 6º, § 5º).', secao: 'licenca' },
      ],
      mapa: {
        'ges-inovacao-1': 'definicoes', 'ges-inovacao-2': 'ambientes', 'ges-inovacao-3': 'definicoes', 'ges-inovacao-4': 'definicoes',
        'ges-inovacao-n1': 'gestao', 'ges-inovacao-n2': 'licenca', 'ges-inovacao-n3': 'definicoes', 'ges-inovacao-n4': 'encomenda',
      },
      ligacoes: ['ges-qualidade-ambiente', 'ges-empreendedorismo'],
    },
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
