// Bíblia: leituras de Engenharia de Produção (cargo 423), parte 2. Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Doutrina dos manuais (Corrêa, Ohno, Goldratt, Barnes, Iida, Hillier, Hirschfeld, Kardec) e NRs, escrita de memória em 2026-12-24.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'pro-pcp': {
      fichas: ['pro-lote', 'pro-mrp', 'pro-lean'],
      titulo: 'Materiais e PCP: lote econômico, MRP e produção enxuta',
      edital: 'Específicas 423, itens 5 e 11: logística e administração de materiais; planejamento e controle da produção.',
      cargos: ['423'],
      tipo: 'calculo',
      minutos: 10,
      conferido: 'doutrina (Corrêa, Gianesi e Caon; Dias; Ohno; Goldratt), escrita de memória em 2026-12-24',
      naProva: 'Esquecer o 2 ou a raiz do LEC; não somar o estoque de segurança; liberar a ordem sem antecipar o lead time; chamar kanban de sistema empurrado.',
      antes: [
        'Se manter estoque ficar mais caro, o lote econômico sobe ou desce?',
        'A demanda de rodas de uma fábrica de bicicletas precisa ser prevista?',
      ],
      ideia: 'Há duas filosofias para ter o material certo na hora certa: **calcular e empurrar** (LEC, MRP) ou **puxar e enxugar** (JIT, kanban). A prova cobra as contas da primeira e os conceitos da segunda.',
      termos: [
        ['LEC', 'lote econômico de compra: quantidade que minimiza a soma dos custos de pedir e de manter.'],
        ['Ponto de pedido', 'nível de estoque que dispara a nova compra.'],
        ['Demanda independente', 'vem do mercado e precisa ser prevista (o produto final).'],
        ['Demanda dependente', 'deriva da produção de outro item e pode ser calculada (o componente).'],
        ['Lista de materiais', 'a estrutura do produto: de que ele é feito e em que quantidade.'],
        ['Kanban', 'cartão que autoriza produzir ou movimentar quando o processo seguinte consome.'],
        ['Gargalo', 'recurso cuja capacidade é menor que a demanda; dita o ritmo do sistema.'],
      ],
      secoes: [
        {
          id: 'lec', titulo: '1. Lote econômico',
          texto: L(
            '**LEC = √(2 × D × S ÷ H)**. D = demanda anual; S = custo de cada pedido; H = custo de manter uma unidade por um ano.',
            'Exemplo: D = 4.000, S = R$ 50, H = R$ 4. LEC = √(400.000 ÷ 4) = √100.000 ≈ 316.',
            'No LEC, **custo anual de pedir = custo anual de manter**. É onde a curva do custo total tem o mínimo.',
            'Sentidos: D ou S maiores → lote maior. H maior → lote **menor** (manter fica caro, compra-se menos de cada vez).'),
          pare: { p: 'D = 2.000, S = 25, H = 1. Qual o LEC?', r: '√(2 × 2.000 × 25 ÷ 1) = √100.000 ≈ 316.' },
        },
        {
          id: 'reposicao', titulo: '2. Ponto de pedido e sistemas de revisão',
          texto: L(
            '**Ponto de pedido = consumo por período × tempo de reposição + estoque de segurança.** Ex.: 20 por dia × 5 dias + 40 = 140.',
            'O **estoque de segurança** protege contra variação da demanda e atraso do fornecedor.',
            '**Revisão contínua**: quantidade fixa, momento variável (pede-se quando chega ao ponto de pedido). **Revisão periódica**: momento fixo, quantidade variável (completa-se até o máximo).',
            'A curva ABC (poucos itens A concentram a maior parte do valor) diz onde controlar com mais rigor.'),
          pare: { p: 'Consumo 30/dia, reposição 4 dias, segurança 50. Ponto de pedido?', r: '30 × 4 + 50 = 170.' },
        },
        {
          id: 'mrp', titulo: '3. Hierarquia do PCP e cálculo do MRP',
          texto: L(
            'Do longo ao curto prazo: **planejamento agregado** (famílias) → **plano mestre** (produto final por período) → **MRP** (componentes) → **programação e sequenciamento** → controle.',
            'O MRP usa três entradas: plano mestre, **lista de materiais** e estoques.',
            '**Necessidade líquida = bruta − estoque disponível − recebimentos programados.** A ordem é liberada **antes**, pelo tempo de obtenção.',
            'Ex.: 100 bicicletas na semana 5, 2 rodas cada, 30 rodas em estoque, lead time 1 semana. Bruta 200, líquida 170, liberar na semana 4.',
            'O **MRP II** amplia o cálculo para capacidade e outros recursos.'),
          pare: { p: 'O produto final tem demanda dependente?', r: 'Não. É independente, vem do mercado. Os componentes é que são dependentes.' },
        },
        {
          id: 'enxuta', titulo: '4. Produção enxuta',
          texto: L(
            'O sistema Toyota ataca **desperdícios**. Os sete de Ohno: superprodução (o pior, pois gera os outros), espera, transporte, processamento desnecessário, estoque, movimentação e defeitos.',
            '**Just in time**: o necessário, na quantidade e hora certas. O **kanban puxa**: só se produz quando o cliente interno consome.',
            '**Jidoka**: a máquina para diante da anormalidade. **Poka-yoke**: dispositivo à prova de erro. **SMED**: troca rápida, convertendo setup interno (máquina parada) em externo (máquina rodando). **Heijunka**: nivelar volume e mix. **5S**: organização do local.'),
          pare: { p: 'Preparar a ferramenta enquanto a máquina ainda roda o lote anterior é qual técnica?', r: 'SMED: setup interno convertido em externo.' },
        },
        {
          id: 'restricoes', titulo: '5. Teoria das restrições',
          texto: L(
            'Goldratt: o **gargalo** define a saída do sistema. Uma hora perdida nele é perdida no sistema todo; uma hora ganha fora dele é ilusão (vira estoque).',
            '**Tambor-pulmão-corda**: o gargalo dá o ritmo (tambor), um estoque protege o gargalo (pulmão) e a liberação de material acompanha esse ritmo (corda).',
            'Cinco passos: identificar a restrição, explorá-la, subordinar o resto a ela, elevá-la e recomeçar.'),
          pare: { p: 'Vale a pena pôr todas as máquinas a 100% de utilização?', r: 'Não. Os não gargalos produziriam além do que o gargalo absorve, acumulando estoque.' },
        },
      ],
      vizinho: '**Kanban** é sinal de puxar produção; **kaizen** é melhoria contínua em pequenos passos. E o **MRP** calcula componentes, enquanto o **LEC** dimensiona lotes de itens com demanda própria.',
      caso: {
        titulo: 'Uma fábrica de bicicletas organiza materiais',
        passos: [
          'Parafusos de demanda estável: LEC de 316 unidades e ponto de pedido de 140.',
          'Rodas dependem das bicicletas: o MRP calcula 170 rodas, liberadas na semana 4.',
          'Armadilha: liberar na semana 5, a da montagem; as rodas chegariam atrasadas.',
          'Entre a pintura e a montagem, um kanban puxa só o que foi consumido.',
          'A troca de cor da pintura caiu de 2 h para 20 min com SMED.',
          'A solda é o gargalo: ganhar tempo no corte não aumenta a saída.',
          'Um pulmão de quadros protege a solda, que dá o ritmo da fábrica.',
        ],
      },
      banca: [
        ['H maior no LEC', 'lote menor.'],
        ['Ponto de pedido', 'soma o estoque de segurança.'],
        ['Independente ↔ dependente', 'prevê-se × calcula-se.'],
        ['Kanban', 'puxa, não empurra.'],
        ['Pior desperdício', 'superprodução.'],
        ['Hora no não gargalo', 'não aumenta a saída.'],
      ],
      macete: 'No MRP, **desconte e antecipe**: tire o que já tem e volte o lead time no calendário.',
      checagem: [
        { tipo: 'escolha', p: 'Se o custo de pedir dobra, o LEC:', alts: ['aumenta', 'diminui', 'não muda', 'zera'], porque: 'S está no numerador da raiz.', secao: 'lec' },
        { tipo: 'completar', p: 'Na revisão periódica, o intervalo é fixo e a ______ pedida varia.', alts: ['quantidade', 'data', 'frequência', 'qualidade'], porque: 'Completa-se até o nível máximo, conforme o consumo.', secao: 'reposicao' },
        { tipo: 'vf', p: 'O MRP é indicado para itens de demanda dependente.', certa: true, porque: 'Calcula componentes a partir do plano mestre.', secao: 'mrp' },
        { tipo: 'escolha', p: 'O dispositivo que impede montar uma peça invertida é:', alts: ['poka-yoke', 'kanban', 'heijunka', 'SMED'], porque: 'Poka-yoke é à prova de erro.', secao: 'enxuta' },
        { tipo: 'vf', p: 'Pela teoria das restrições, melhorar qualquer recurso aumenta a produção.', certa: false, porque: 'Só melhorar o gargalo aumenta a saída.', secao: 'restricoes' },
        { tipo: 'escolha', p: 'Bruta 300, estoque 50, recebimento programado 100. Necessidade líquida:', alts: ['150', '250', '200', '450'], porque: '300 − 50 − 100 = 150.', secao: 'mrp' },
      ],
      mapa: {
        'pro-lote-1': 'lec', 'pro-lote-2': 'lec', 'pro-lote-3': 'reposicao', 'pro-lote-4': 'lec',
        'pro-mrp-1': 'mrp', 'pro-mrp-2': 'mrp', 'pro-mrp-3': 'mrp', 'pro-mrp-4': 'mrp',
        'pro-lean-1': 'enxuta', 'pro-lean-2': 'enxuta', 'pro-lean-3': 'restricoes', 'pro-lean-4': 'enxuta',
      },
      ligacoes: ['adm-estoque', 'pro-capacidade'],
    },

    'pro-trabalho': {
      fichas: ['pro-tempos', 'pro-ergonomia', 'pro-seguranca'],
      titulo: 'Trabalho: tempos e métodos, ergonomia e segurança',
      edital: 'Específicas 423, itens 6 e 15: engenharia do trabalho; ergonomia e segurança do trabalho.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 9,
      conferido: 'doutrina (Barnes; Iida) e NRs vigentes (NR-17 pela Portaria MTP 423/2021), escritas de memória em 2026-12-24',
      naProva: 'Dividir pelo ritmo em vez de multiplicar; atribuir os therbligs a Taylor; trocar os domínios da ergonomia; inverter NR-15 e NR-16; pôr o EPI como primeira medida.',
      antes: [
        'Se o operador cronometrado é mais rápido que o normal, o tempo normal fica maior ou menor que o observado?',
        'Luva resolve o risco de esmagamento numa prensa?',
      ],
      ideia: 'O trabalho é estudado para ser **produtivo e seguro ao mesmo tempo**: medir o tempo certo, adaptar o posto à pessoa e controlar o risco na fonte.',
      termos: [
        ['Tempo normal', 'tempo observado corrigido pelo ritmo do operador.'],
        ['Tempo padrão', 'tempo normal mais as tolerâncias (pessoais, fadiga, esperas).'],
        ['Therbligs', 'movimentos elementares classificados pelo casal Gilbreth.'],
        ['Ergonomia', 'adaptar o trabalho às características do ser humano.'],
        ['AEP e AET', 'avaliação ergonômica preliminar (regra) e análise ergonômica do trabalho (casos previstos), na NR-17.'],
        ['Hierarquia de controles', 'eliminar, substituir, engenharia, administrativas e, por último, EPI.'],
      ],
      secoes: [
        {
          id: 'tempos', titulo: '1. Cronoanálise: do observado ao padrão',
          texto: L(
            '**TN = TO × ritmo.** Se o operador trabalha a 110%, o tempo dele é curto demais para um operador médio; multiplica-se por 1,10 e o tempo **aumenta**.',
            '**TP = TN × fator de tolerância.** A tolerância cobre necessidades pessoais, fadiga e esperas inevitáveis.',
            'Exemplo: TO = 2,0 min, ritmo 110%, tolerância 1,15. TN = 2,2; TP = 2,53 min.',
            'O ritmo é **avaliado pelo analista**, não medido pelo cronômetro. O número de ciclos depende da variação dos tempos e da confiança desejada.',
            'Taylor estudou tempos; o casal **Gilbreth** estudou movimentos e criou os therbligs. Barnes reuniu os princípios de economia de movimentos (corpo, local, ferramentas).'),
          pare: { p: 'TO = 4 min, ritmo 90%, tolerância 1,10. Tempo padrão?', r: 'TN = 4 × 0,9 = 3,6; TP = 3,6 × 1,1 = 3,96 min.' },
        },
        {
          id: 'ergonomia', titulo: '2. Ergonomia: três domínios e a NR-17',
          quadro: {
            cab: ['Domínio (IEA)', 'Trata de', 'Exemplo'],
            linhas: [
              ['**Física**', 'corpo: postura, esforço, repetição', 'bancada baixa, levantamento de cargas'],
              ['**Cognitiva**', 'mente: atenção, memória, decisão', 'painel confuso, sobrecarga de informação'],
              ['**Organizacional**', 'regras do trabalho: turnos, ritmo, metas', 'metas por minuto, pausas rígidas'],
            ],
          },
          texto: L(
            'A NR-17 busca adaptar as condições de trabalho às características psicofisiológicas dos trabalhadores. A regra geral é a **AEP** (avaliação ergonômica preliminar); a **AET** (análise aprofundada) é exigida em casos previstos, como quando a AEP indicar.',
            'A norma trata de levantamento e transporte de cargas, mobiliário, equipamentos, condições ambientais e organização do trabalho.'),
          pare: { p: 'Operadores reclamam de escala noturna sem rodízio. Que domínio?', r: 'Organizacional: é regra de organização do trabalho.' },
        },
        {
          id: 'nrs', titulo: '3. Normas Regulamentadoras mais cobradas',
          quadro: {
            cab: ['NR', 'Assunto'],
            linhas: [
              ['**1**', 'disposições gerais e gerenciamento de riscos (GRO e PGR)'],
              ['**4**', 'SESMT'],
              ['**5**', 'CIPA, hoje também de prevenção do assédio'],
              ['**6**', 'EPI, gratuito, com certificado de aprovação (CA)'],
              ['**12**', 'máquinas e equipamentos'],
              ['**15** / **16**', 'insalubridade / periculosidade'],
              ['**35**', 'trabalho em altura, acima de 2 m'],
            ],
          },
          texto: L(
            '**Insalubre** prejudica a saúde com a exposição (ruído, agentes químicos): NR-15. **Perigoso** expõe a risco acentuado (inflamáveis, explosivos, eletricidade): NR-16.',
            'Acidente de trabalho (Lei 8.213, art. 19): ocorre pelo exercício do trabalho a serviço da empresa e provoca lesão ou perturbação funcional.'),
          pare: { p: 'Qual NR trata de periculosidade?', r: 'A NR-16. A 15 é insalubridade.' },
        },
        {
          id: 'controles', titulo: '4. Hierarquia de controles',
          texto: L(
            'Do mais eficaz ao menos eficaz: **eliminar** o perigo → **substituir** → **controles de engenharia** (proteção coletiva: barreiras, enclausuramento, comando bimanual) → **medidas administrativas** (procedimento, treinamento, sinalização, rodízio) → **EPI**.',
            'O EPI é a **última barreira**: depende de o trabalhador usar e de o equipamento estar certo. Pagar adicional também não controla o risco; só o compensa.'),
          pare: { p: 'Cartaz de "cuidado" é controle de engenharia?', r: 'Não. Sinalização é medida administrativa.' },
        },
      ],
      vizinho: '**Tempo padrão** é o tempo de uma tarefa; **takt time** é o ritmo que a demanda exige. Comparar os dois mostra se a linha dá conta.',
      caso: {
        titulo: 'Uma linha de embalagem é reorganizada',
        passos: [
          'O analista cronometra 2,0 min por caixa, com o operador a 110%: TN = 2,2.',
          'Com tolerância de 15%, o tempo padrão fica em 2,53 min.',
          'Armadilha: dividir pelo ritmo (2,0 ÷ 1,1); o operador rápido tem o tempo corrigido para cima.',
          'A AEP aponta bancada baixa (física) e metas por minuto (organizacional).',
          'Uma seladora tem risco de prensar a mão: instala-se proteção fixa com intertravamento.',
          'Só depois vêm treinamento, sinalização e luvas.',
          'A CIPA acompanha os riscos e também a prevenção do assédio.',
        ],
      },
      banca: [
        ['Ritmo acima de 100%', 'tempo normal maior que o observado.'],
        ['Therbligs', 'Gilbreth, não Taylor.'],
        ['Cognitiva ↔ organizacional', 'mente × regras do trabalho.'],
        ['NR-15 ↔ NR-16', 'insalubridade × periculosidade.'],
        ['EPI', 'última medida da hierarquia.'],
        ['Trabalho em altura', 'acima de 2 m.'],
      ],
      macete: 'Hierarquia: **"Elimine, Substitua, Engenheire, Administre, Equipe"**: o EPI fica no fim da frase.',
      checagem: [
        { tipo: 'escolha', p: 'TO = 3 min, ritmo 100%, tolerância 1,2. O tempo padrão é:', alts: ['3,6 min', '3,0 min', '2,5 min', '4,2 min'], porque: 'TN = 3; TP = 3 × 1,2 = 3,6.', secao: 'tempos' },
        { tipo: 'vf', p: 'A ergonomia busca adaptar o trabalhador à máquina existente.', certa: false, porque: 'Adapta o trabalho ao ser humano.', secao: 'ergonomia' },
        { tipo: 'completar', p: 'A NR que trata da CIPA é a NR-______.', alts: ['5', '4', '6', '12'], porque: 'NR-5.', secao: 'nrs' },
        { tipo: 'escolha', p: 'Enclausurar uma máquina ruidosa é medida:', alts: ['de engenharia', 'administrativa', 'de EPI', 'de eliminação'], porque: 'Age na fonte com proteção coletiva, sem eliminar a máquina.', secao: 'controles' },
        { tipo: 'vf', p: 'Os therbligs foram criados pelo casal Gilbreth.', certa: true, porque: 'O nome é Gilbreth ao contrário.', secao: 'tempos' },
        { tipo: 'escolha', p: 'Carga mental e tomada de decisão são temas da ergonomia:', alts: ['cognitiva', 'física', 'organizacional', 'antropométrica'], porque: 'Processos mentais pertencem à cognitiva.', secao: 'ergonomia' },
      ],
      mapa: {
        'pro-tempos-1': 'tempos', 'pro-tempos-2': 'tempos', 'pro-tempos-3': 'tempos', 'pro-tempos-4': 'tempos',
        'pro-ergonomia-1': 'ergonomia', 'pro-ergonomia-2': 'ergonomia', 'pro-ergonomia-3': 'ergonomia', 'pro-ergonomia-4': 'ergonomia',
        'pro-seguranca-1': 'nrs', 'pro-seguranca-2': 'controles', 'pro-seguranca-3': 'nrs', 'pro-seguranca-4': 'controles',
      },
      ligacoes: ['ges-racionalizacao', 'pro-capacidade'],
    },

    'pro-po': {
      fichas: ['pro-pl', 'pro-filas', 'pro-cpm'],
      titulo: 'Pesquisa operacional: programação linear, filas e caminho crítico',
      edital: 'Específicas 423, itens 8 e 14: pesquisa operacional; gestão de projetos industriais.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 10,
      conferido: 'doutrina (Hillier e Lieberman; Lachtermacher; PMBOK), escrita de memória em 2026-12-24',
      naProva: 'Trocar inviável por ilimitado; ler preço sombra como preço de mercado; dividir μ por λ; usar média simples no PERT; achar que caminho crítico é o mais curto.',
      antes: [
        'A solução ótima de um problema linear pode ficar no meio da região viável?',
        'Se chegam 8 clientes por hora e o caixa atende 10, quanto tempo cada um passa no sistema?',
      ],
      ideia: 'Pesquisa operacional é **modelar para decidir**: escrever o problema em equações (PL), prever esperas (filas) e achar o que não pode atrasar (CPM).',
      termos: [
        ['Função objetivo', 'o que se quer maximizar ou minimizar.'],
        ['Região viável', 'conjunto de pontos que atendem a todas as restrições.'],
        ['Preço sombra', 'quanto o objetivo melhora com uma unidade a mais de um recurso.'],
        ['λ e μ', 'taxa de chegada e taxa de atendimento.'],
        ['Lei de Little', 'L = λ × W: número médio = taxa de chegada × tempo médio.'],
        ['Folga', 'quanto uma atividade pode atrasar sem atrasar o projeto.'],
      ],
      secoes: [
        {
          id: 'pl', titulo: '1. Programação linear: montar e resolver',
          texto: L(
            'Três partes: **variáveis de decisão** (x mesas, y cadeiras), **função objetivo** (máx 30x + 20y) e **restrições** (2x + y ≤ 100 horas; x, y ≥ 0).',
            'Recurso disponível vira restrição de **≤**; exigência mínima vira **≥**.',
            'Se há ótimo, há um em **vértice** da região viável: o método gráfico testa os vértices; o simplex anda de vértice em vértice.',
            'Casos especiais: **inviável** (nenhum ponto atende a tudo), **ilimitado** (o objetivo melhora sem fim), **múltiplas soluções** (objetivo paralelo a uma aresta).'),
          pare: { p: 'Nenhum ponto satisfaz todas as restrições. O problema é ilimitado?', r: 'Não, é inviável. Ilimitado tem região viável, mas o objetivo cresce sem fim.' },
        },
        {
          id: 'sensibilidade', titulo: '2. Análise de sensibilidade e preço sombra',
          texto: L(
            '**Preço sombra** é o valor marginal de um recurso dentro do modelo: quanto o lucro sobe com uma hora a mais de marcenaria.',
            'Recurso **com folga** (sobrando) tem preço sombra **zero**: mais dele não ajuda.',
            'O preço sombra vale só dentro de um intervalo; além dele, a solução ótima muda de vértice.',
            'Ele **não é** o preço de mercado do recurso. Compara-se um com o outro para decidir se vale comprar mais.'),
          pare: { p: 'Se sobram 20 kg de matéria-prima na solução ótima, quanto vale o preço sombra dela?', r: 'Zero: o recurso não está limitando.' },
        },
        {
          id: 'filas', titulo: '3. Filas M/M/1 e Lei de Little',
          texto: L(
            '**ρ = λ ÷ μ** (utilização). Precisa ser menor que 1; se não, a fila cresce sem limite.',
            '**L = λ ÷ (μ − λ)** (clientes no sistema). **W = 1 ÷ (μ − λ)** (tempo no sistema). **Wq = W − 1/μ** (tempo na fila).',
            'Exemplo: λ = 8/h, μ = 10/h. ρ = 80%; L = 4; W = 0,5 h = 30 min; tempo de atendimento 6 min; fila 24 min.',
            '**Lei de Little: L = λ × W.** Vale para quase qualquer sistema estável. 20 clientes/h × 0,3 h = 6 clientes.',
            'Perto de 100% de utilização, a fila explode: por isso se deixa folga.'),
          pare: { p: 'λ = 6/h, μ = 8/h. Tempo médio no sistema?', r: 'W = 1 ÷ (8 − 6) = 0,5 h = 30 min.' },
        },
        {
          id: 'cpm', titulo: '4. Caminho crítico e PERT',
          texto: L(
            'O **caminho crítico** é o mais **longo** da rede e define o prazo mínimo. Suas atividades têm **folga zero**.',
            '**Folga = início mais tarde − início mais cedo** (ou término mais tarde − término mais cedo). Atividade com folga pode atrasar até esse limite.',
            'Pode haver mais de um caminho crítico. Comprimir atividade fora dele não encurta o projeto.',
            '**PERT:** te = (otimista + 4 × mais provável + pessimista) ÷ 6. Ex.: (4 + 24 + 14) ÷ 6 = 7 dias.'),
          pare: { p: 'O = 2, M = 5, P = 14. Tempo esperado?', r: '(2 + 20 + 14) ÷ 6 = 6 dias.' },
        },
      ],
      vizinho: '**Inviável** e **ilimitado** são os dois "defeitos" da PL. E o **CPM** usa uma duração por atividade, enquanto o **PERT** usa três estimativas.',
      caso: {
        titulo: 'Uma marcenaria planeja produção e entrega',
        passos: [
          'Modelo: máx 30x + 20y, com 2x + y ≤ 100 (marcenaria) e x + y ≤ 80 (pintura).',
          'Os vértices são testados; o ótimo fica no encontro das duas restrições: x = 20, y = 60, lucro R$ 1.800.',
          'O preço sombra da marcenaria é R$ 10; se a hora extra custa menos que isso, compensa.',
          'Armadilha: tratar R$ 10 como o preço da hora no mercado.',
          'No balcão, chegam 8 clientes por hora e o atendente faz 10: cada um passa 30 min.',
          'Para a entrega de uma obra, a rede mostra o caminho crítico de 40 dias.',
          'Uma atividade com folga de 4 dias pode esperar a chegada de material sem atrasar a obra.',
        ],
      },
      banca: [
        ['Inviável ↔ ilimitado', 'sem ponto viável × objetivo infinito.'],
        ['Preço sombra', 'valor marginal no modelo; zero se há folga.'],
        ['ρ', 'λ ÷ μ, nunca μ ÷ λ.'],
        ['W ↔ Wq', 'sistema × só a fila.'],
        ['Caminho crítico', 'o mais longo, folga zero.'],
        ['PERT', 'peso 4 no mais provável.'],
      ],
      macete: 'Em fila, **μ − λ manda**: quanto menor a sobra do atendente, maior a espera.',
      checagem: [
        { tipo: 'vf', p: 'Um recurso que sobra na solução ótima tem preço sombra positivo.', certa: false, porque: 'Com folga, o preço sombra é zero.', secao: 'sensibilidade' },
        { tipo: 'escolha', p: 'λ = 9/h e μ = 12/h. A utilização é:', alts: ['75%', '133%', '25%', '3%'], porque: '9 ÷ 12 = 0,75.', secao: 'filas' },
        { tipo: 'completar', p: 'Pela Lei de Little, L = λ × ______.', alts: ['W', 'μ', 'ρ', 'Lq'], porque: 'Número médio = taxa de chegada × tempo médio.', secao: 'filas' },
        { tipo: 'escolha', p: 'O = 3, M = 6, P = 9. Pelo PERT, te =', alts: ['6', '7', '5', '9'], porque: '(3 + 24 + 9) ÷ 6 = 6.', secao: 'cpm' },
        { tipo: 'vf', p: 'Se existe solução ótima, ao menos uma está num vértice da região viável.', certa: true, porque: 'É o teorema que fundamenta o simplex.', secao: 'pl' },
        { tipo: 'escolha', p: 'Atrasar uma atividade do caminho crítico em 2 dias:', alts: ['atrasa o projeto em 2 dias', 'não afeta o prazo', 'reduz a folga das demais a zero', 'encurta o projeto'], porque: 'Folga zero: o atraso passa direto ao prazo.', secao: 'cpm' },
      ],
      mapa: {
        'pro-pl-1': 'pl', 'pro-pl-2': 'pl', 'pro-pl-3': 'sensibilidade', 'pro-pl-4': 'pl',
        'pro-filas-1': 'filas', 'pro-filas-2': 'filas', 'pro-filas-3': 'filas', 'pro-filas-4': 'filas',
        'pro-cpm-1': 'cpm', 'pro-cpm-2': 'cpm', 'pro-cpm-3': 'cpm', 'pro-cpm-4': 'cpm',
      },
      ligacoes: ['ges-projetos', 'adm-cronograma'],
    },

    'pro-economica': {
      fichas: ['pro-vpl', 'pro-amortizacao'],
      titulo: 'Engenharia econômica: VPL, TIR, payback e amortização',
      edital: 'Específicas 423, item 9: Engenharia Econômica.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 9,
      conferido: 'doutrina (Hirschfeld; Casarotto e Kopittke; Puccini), escrita de memória em 2026-12-24',
      naProva: 'Subtrair fluxos sem descontar; trocar TIR por TMA; achar que payback considera o pós-recuperação; confundir SAC com Price; usar taxa nominal como efetiva.',
      antes: [
        'R$ 1.210 daqui a dois anos valem quanto hoje, a 10% ao ano?',
        'No SAC, a prestação é fixa?',
      ],
      ideia: 'Dinheiro hoje vale mais que dinheiro amanhã. Toda a engenharia econômica é **levar valores para a mesma data** antes de comparar.',
      termos: [
        ['TMA', 'taxa mínima de atratividade: o retorno mínimo que a empresa exige.'],
        ['VPL', 'soma dos fluxos trazidos a valor presente pela TMA, menos o investimento.'],
        ['TIR', 'taxa que zera o VPL.'],
        ['Payback', 'tempo para recuperar o investimento.'],
        ['SAC', 'amortização constante; prestação decrescente.'],
        ['Price', 'prestação constante; amortização crescente.'],
      ],
      secoes: [
        {
          id: 'juros', titulo: '1. Juros compostos e taxas equivalentes',
          texto: L(
            '**F = P × (1 + i)ⁿ** leva ao futuro; **P = F ÷ (1 + i)ⁿ** traz ao presente.',
            'Taxas equivalentes: **(1 + i_anual) = (1 + i_mensal)¹²**. 1% ao mês equivale a cerca de 12,68% ao ano, não 12%.',
            'Taxa **nominal** (12% ao ano capitalizados mensalmente) não é efetiva: divide-se pela quantidade de períodos (1% ao mês) e capitaliza-se.'),
          pare: { p: '2% ao mês equivalem a 24% ao ano?', r: 'Não. 1,02¹² − 1 ≈ 26,8% ao ano.' },
        },
        {
          id: 'vpl', titulo: '2. VPL e TIR',
          texto: L(
            '**VPL = Σ fluxos ÷ (1 + TMA)ᵗ − investimento.** VPL > 0: aceita; < 0: rejeita; = 0: indiferente, rende exatamente a TMA.',
            'Exemplo: investe 1.000, recebe 1.210 em 2 anos, TMA 10%. VP = 1.210 ÷ 1,21 = 1.000; VPL = 0; TIR = 10%.',
            '**TIR > TMA** → aceita. Quanto maior a taxa de desconto, menor o VPL.',
            'Projetos **mutuamente excludentes** podem dar escolhas diferentes por VPL e por TIR. Nesse conflito, vale o **VPL**.'),
          pare: { p: 'TIR de 14% e TMA de 12%. Aceita?', r: 'Sim: o projeto rende mais que o mínimo exigido, e o VPL a 12% é positivo.' },
        },
        {
          id: 'payback', titulo: '3. Payback simples e descontado',
          texto: L(
            '**Payback simples** soma os fluxos nominais até recuperar o investimento. Defeitos: ignora o valor do dinheiro no tempo e **ignora os fluxos depois** da recuperação.',
            'O **payback descontado** traz os fluxos a valor presente antes de somar; por isso é **maior** (mais longo) que o simples.',
            'Payback mede **risco e liquidez**, não rentabilidade.'),
          pare: { p: 'Investe 900, recebe 300 por ano. Payback simples?', r: '3 anos.' },
        },
        {
          id: 'amortizacao', titulo: '4. SAC, Price e americano',
          quadro: {
            cab: ['Sistema', 'Amortização', 'Juros', 'Prestação'],
            linhas: [
              ['**SAC**', 'constante', 'decrescentes', 'decrescente'],
              ['**Price**', 'crescente', 'decrescentes', 'constante'],
              ['**Americano**', 'tudo no fim', 'constantes', 'só juros, e o principal no fim'],
            ],
          },
          texto: L(
            'SAC: R$ 12.000 em 12 meses a 1%. Amortização = 1.000; juros da 1ª = 120; 1ª prestação = 1.120; a 2ª = 1.000 + 110 = 1.110.',
            'Com mesma taxa e prazo, o SAC paga **menos juros no total** que o Price, porque o saldo cai mais rápido.'),
          pare: { p: 'Em qual sistema a prestação é constante?', r: 'No Price (francês).' },
        },
      ],
      vizinho: '**TIR** é uma característica do projeto; **TMA** é uma exigência de quem investe. A decisão sai da comparação entre as duas.',
      caso: {
        titulo: 'Uma fábrica avalia trocar um compressor',
        passos: [
          'O compressor novo custa R$ 1.000 e economiza R$ 1.210 em dois anos.',
          'Com TMA de 10%, o valor presente da economia é 1.000: VPL zero, TIR de 10%.',
          'Armadilha: dizer que o ganho é de R$ 210, subtraindo sem descontar.',
          'Um segundo modelo tem TIR maior, mas VPL menor; como são excludentes, decide-se pelo VPL.',
          'O payback simples é curto, mas não enxerga a economia depois da recuperação.',
          'O financiamento pelo SAC tem 1ª prestação de 1.120, caindo 10 por mês.',
          'O banco anuncia 12% ao ano capitalizados mensalmente: a efetiva é 12,68%.',
        ],
      },
      banca: [
        ['TIR ↔ TMA', 'do projeto × exigida pelo investidor.'],
        ['VPL ↔ TIR', 'em conflito, vale o VPL.'],
        ['Payback', 'ignora o pós-recuperação.'],
        ['SAC ↔ Price', 'amortização constante × prestação constante.'],
        ['Nominal ↔ efetiva', 'a efetiva é maior com capitalização mais frequente.'],
      ],
      macete: 'Antes de comparar, **traga tudo para hoje**: descontar é a primeira conta de qualquer questão.',
      checagem: [
        { tipo: 'vf', p: 'VPL negativo indica que o projeto rende menos que a TMA.', certa: true, porque: 'Não paga a taxa mínima exigida.', secao: 'vpl' },
        { tipo: 'escolha', p: 'A taxa que zera o VPL é a:', alts: ['TIR', 'TMA', 'taxa nominal', 'taxa de inflação'], porque: 'É a definição de TIR.', secao: 'vpl' },
        { tipo: 'completar', p: 'No sistema Price, a ______ é constante.', alts: ['prestação', 'amortização', 'taxa de juros efetiva paga em cada parcela', 'parcela de juros'], porque: 'Prestação fixa; amortização cresce e juros caem.', secao: 'amortizacao' },
        { tipo: 'escolha', p: 'O payback descontado, em relação ao simples, é:', alts: ['maior ou igual', 'sempre menor', 'sempre igual', 'sempre zero'], porque: 'Descontando, cada entrada vale menos e demora mais para recuperar.', secao: 'payback' },
        { tipo: 'vf', p: '1% ao mês equivale exatamente a 12% ao ano em juros compostos.', certa: false, porque: 'Equivale a cerca de 12,68% ao ano.', secao: 'juros' },
        { tipo: 'escolha', p: 'Financiamento SAC de R$ 6.000 em 6 meses a 2%: a 1ª prestação é:', alts: ['R$ 1.120', 'R$ 1.000', 'R$ 1.020', 'R$ 1.100'], porque: 'Amortização 1.000 + juros de 2% sobre 6.000 (120).', secao: 'amortizacao' },
      ],
      mapa: {
        'pro-vpl-1': 'vpl', 'pro-vpl-2': 'vpl', 'pro-vpl-3': 'payback', 'pro-vpl-4': 'vpl',
        'pro-amortizacao-1': 'amortizacao', 'pro-amortizacao-2': 'amortizacao', 'pro-amortizacao-3': 'juros', 'pro-amortizacao-4': 'amortizacao',
      },
      ligacoes: ['ges-financas'],
    },

    'pro-manutencao': {
      fichas: ['pro-manutencao'],
      titulo: 'Gestão da manutenção: tipos, TPM e indicadores',
      edital: 'Específicas 423, item 10: Gestão da Manutenção.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'doutrina (Kardec e Nascif; Nakajima), escrita de memória em 2026-12-24',
      naProva: 'Trocar preventiva por preditiva; achar que TPM afasta o operador; usar totais no MTBF; calcular disponibilidade como 1 − MTTR.',
      antes: [
        'Trocar o óleo a cada 5.000 horas, com ou sem desgaste, é manutenção preditiva?',
        'Reparos mais demorados aumentam ou reduzem a disponibilidade?',
      ],
      ideia: 'A manutenção evolui de **consertar o que quebrou** para **impedir que quebre**, medindo a condição do equipamento e envolvendo quem o opera.',
      termos: [
        ['Corretiva', 'feita depois da falha; pode ser planejada (operar até falhar) ou não.'],
        ['Preventiva', 'feita em intervalos fixos de tempo ou uso.'],
        ['Preditiva', 'feita conforme a condição medida (vibração, temperatura, óleo).'],
        ['Detectiva', 'procura falhas ocultas em sistemas de proteção.'],
        ['MTBF', 'tempo médio entre falhas.'],
        ['MTTR', 'tempo médio para reparar.'],
      ],
      secoes: [
        {
          id: 'tipos', titulo: '1. Tipos de manutenção',
          quadro: {
            cab: ['Tipo', 'Quando intervém', 'Exemplo'],
            linhas: [
              ['**Corretiva não planejada**', 'depois da quebra, sem aviso', 'motor queimou no meio do turno'],
              ['**Corretiva planejada**', 'depois da falha, por decisão', 'lâmpada trocada quando queima'],
              ['**Preventiva**', 'calendário ou uso', 'troca de óleo a cada 5.000 h'],
              ['**Preditiva**', 'condição medida', 'análise de vibração indica rolamento gasto'],
              ['**Detectiva**', 'teste de sistemas ocultos', 'testar o alarme de incêndio'],
            ],
          },
          texto: L(
            'A **engenharia de manutenção** analisa falhas recorrentes e muda o projeto ou o método para que não voltem.',
            'A **MCC** (manutenção centrada em confiabilidade) escolhe a estratégia de cada item pela função e pelas consequências da falha.'),
          pare: { p: 'Termografia que mostra um painel elétrico esquentando é que tipo?', r: 'Preditiva: decide pela condição medida.' },
        },
        {
          id: 'tpm', titulo: '2. TPM: manutenção produtiva total',
          texto: L(
            'Nasceu no Japão (Nakajima) e mira **zero quebra, zero defeito, zero acidente**.',
            'Seu pilar mais conhecido é a **manutenção autônoma**: o operador limpa, inspeciona, lubrifica e aperta. "Eu opero, eu cuido."',
            'Outros pilares: manutenção planejada, melhorias específicas, educação e treinamento, controle inicial (de equipamentos novos), manutenção da qualidade, TPM administrativo e segurança, saúde e meio ambiente.',
            'O indicador típico do TPM é o **OEE** (disponibilidade × desempenho × qualidade).'),
          pare: { p: 'No TPM, o operador deve chamar a manutenção até para limpar a máquina?', r: 'Não. Limpeza e inspeção básicas são do operador, na manutenção autônoma.' },
        },
        {
          id: 'indicadores', titulo: '3. MTBF, MTTR e disponibilidade',
          texto: L(
            '**MTBF = tempo de operação ÷ número de falhas.** **MTTR = tempo total de reparo ÷ número de falhas.**',
            '**Disponibilidade = MTBF ÷ (MTBF + MTTR).**',
            'Exemplo: 900 h de operação, 3 falhas, 30 h de reparo. MTBF = 300 h; MTTR = 10 h; D = 300 ÷ 310 ≈ 96,8%.',
            'Para aumentar a disponibilidade: **mais MTBF** (falhar menos) ou **menos MTTR** (consertar mais rápido, com peças e procedimentos à mão).',
            'Atenção às unidades: MTBF e MTTR são **médias por falha**, não totais do mês. Usar 900 h e 30 h direto dá o mesmo quociente na disponibilidade, mas os indicadores em si ficam errados, e a banca cobra os valores médios.'),
          pare: { p: 'MTBF 190 h e MTTR 10 h. Disponibilidade?', r: '190 ÷ 200 = 95%.' },
        },
      ],
      vizinho: '**Disponibilidade** é um dos três fatores do **OEE**; o OEE ainda desconta perdas de velocidade e peças defeituosas.',
      caso: {
        titulo: 'Uma prensa para demais',
        passos: [
          'No mês, a prensa operou 900 h e falhou 3 vezes, com 30 h de reparo.',
          'MTBF = 300 h, MTTR = 10 h, disponibilidade de 96,8%.',
          'Armadilha: calcular 1 − 10% = 90%; a fórmula é MTBF ÷ (MTBF + MTTR).',
          'A análise de vibração passa a acompanhar os rolamentos: preditiva.',
          'Os operadores assumem limpeza e lubrificação diárias: manutenção autônoma.',
          'Um kit de peças junto à máquina reduz o MTTR.',
          'O alarme de sobrecarga é testado todo mês: manutenção detectiva.',
        ],
      },
      banca: [
        ['Preventiva ↔ preditiva', 'calendário × condição.'],
        ['Detectiva', 'falhas ocultas em proteções.'],
        ['TPM', 'envolve o operador; meta de zero quebra.'],
        ['MTTR maior', 'disponibilidade menor.'],
        ['Disponibilidade', 'MTBF ÷ (MTBF + MTTR).'],
      ],
      macete: '**Pre-VEN-tiva** olha o calendário (VENcimento); **pre-DI-tiva** olha o DIagnóstico da condição.',
      checagem: [
        { tipo: 'escolha', p: 'Trocar rolamentos a cada 2.000 h, independentemente do estado, é manutenção:', alts: ['preventiva', 'preditiva', 'detectiva', 'corretiva'], porque: 'Intervalo fixo, sem medir condição.', secao: 'tipos' },
        { tipo: 'vf', p: 'No TPM, o operador realiza tarefas básicas de manutenção.', certa: true, porque: 'É a manutenção autônoma.', secao: 'tpm' },
        { tipo: 'escolha', p: '400 h de operação, 4 falhas. O MTBF é:', alts: ['100 h', '400 h', '4 h', '1.600 h'], porque: '400 ÷ 4 = 100.', secao: 'indicadores' },
        { tipo: 'completar', p: 'Testar periodicamente um sistema de proteção que só atua em emergência é manutenção ______.', alts: ['detectiva', 'preditiva', 'corretiva', 'autônoma'], porque: 'Busca falhas ocultas.', secao: 'tipos' },
        { tipo: 'vf', p: 'Reduzir o MTTR reduz a disponibilidade.', certa: false, porque: 'Reparo mais rápido aumenta a disponibilidade.', secao: 'indicadores' },
        { tipo: 'escolha', p: 'O TPM foi desenvolvido principalmente:', alts: ['no Japão', 'nos Estados Unidos', 'na Alemanha', 'no Brasil'], porque: 'Com Nakajima, no Japão.', secao: 'tpm' },
      ],
      mapa: { 'pro-manutencao-1': 'tipos', 'pro-manutencao-2': 'indicadores', 'pro-manutencao-3': 'tpm', 'pro-manutencao-4': 'indicadores' },
      ligacoes: ['pro-capacidade'],
    },
    //FIM
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
