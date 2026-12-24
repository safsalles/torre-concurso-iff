// Bíblia: leituras de Engenharia de Produção (cargo 423), parte 1. Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Doutrina dos manuais clássicos (Slack, Montgomery, Corrêa, Hirschfeld, Hillier), escrita de memória em 2026-12-24.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'pro-operacoes': {
      fichas: ['pro-processos', 'pro-capacidade', 'pro-arranjo', 'pro-localizacao'],
      titulo: 'Operações: processos, capacidade, arranjo físico e localização',
      edital: 'Específicas 423, itens 1, 12, 13 e 18: operações, capacidade, arranjo físico e instalações.',
      cargos: ['423'],
      tipo: 'calculo',
      minutos: 10,
      conferido: 'doutrina (Slack, Chambers e Johnston; Peinado e Graeml; Muther), escrita de memória em 2026-12-24',
      naProva: 'Casar tipo de processo com arranjo; trocar utilização por eficiência; arredondar postos para baixo; esquecer de ponderar o centro de gravidade.',
      antes: [
        'Uma refinaria e uma ferramentaria usam o mesmo tipo de processo?',
        'Se a linha produziu 120 e a capacidade efetiva é 160, a eficiência é 75% ou 60%?',
      ],
      ideia: 'Toda operação é decidida por **volume e variedade**: eles indicam o tipo de processo, o arranjo físico e o jeito de medir a capacidade.',
      esquema: L(
        'Volume baixo, variedade alta  ──►  projeto · jobbing  ──►  posicional · funcional',
        'Volume médio                  ──►  lotes              ──►  funcional · celular',
        'Volume alto, variedade baixa  ──►  massa · contínuo   ──►  por produto (linha)'),
      termos: [
        ['Processo', 'a forma como os recursos são organizados para transformar entradas em saídas.'],
        ['4 Vs', 'volume, variedade, variação da demanda e visibilidade: as quatro dimensões que diferenciam operações.'],
        ['Capacidade de projeto', 'o máximo teórico que a operação produz.'],
        ['Capacidade efetiva', 'o que se espera produzir descontadas as perdas planejadas, como setup e manutenção.'],
        ['Takt time', 'o ritmo exigido pela demanda: tempo disponível dividido pela quantidade pedida.'],
        ['Gargalo', 'o recurso de menor capacidade, que limita a saída de todo o processo.'],
        ['Centro de gravidade', 'método de localização que pondera as coordenadas pelos volumes.'],
      ],
      secoes: [
        {
          id: 'processos', titulo: '1. Tipos de processo e os 4 Vs',
          texto: L(
            'Slack ordena os processos numa escala: quanto **maior o volume, menor a variedade**.',
            'Os 4 Vs explicam o custo: volume alto barateia (dilui o fixo, permite especializar); variedade, variação da demanda e visibilidade alta encarecem (exigem flexibilidade e gente preparada).',
            'Os cinco objetivos de desempenho são qualidade (fazer certo), rapidez (fazer rápido), confiabilidade (cumprir o prazo prometido), flexibilidade (mudar) e custo (fazer barato).'),
          quadro: {
            cab: ['Manufatura', 'Exemplo', 'Serviço equivalente'],
            linhas: [
              ['**Projeto**', 'navio, ponte', 'serviço profissional (consultoria)'],
              ['**Jobbing**', 'ferramentaria, gráfica sob encomenda', 'serviço profissional'],
              ['**Lotes**', 'roupas por coleção, peças em batelada', 'loja de serviço (banco, restaurante)'],
              ['**Massa**', 'carros, eletrodomésticos', 'serviço de massa (call center)'],
              ['**Contínuo**', 'refinaria, papel, energia', 'serviço de massa'],
            ],
          },
          pare: { p: 'Confiabilidade é produzir barato?', r: 'Não. Confiabilidade é cumprir o prazo combinado. Produzir barato é o objetivo custo.' },
        },
        {
          id: 'capacidade', titulo: '2. Medir capacidade: utilização, eficiência e OEE',
          texto: L(
            'São três números diferentes: **projeto** (máximo teórico) ≥ **efetiva** (com perdas planejadas) ≥ **real** (o que saiu).',
            '**Utilização = real ÷ projeto.** **Eficiência = real ÷ efetiva.** A banca troca os dois.',
            'Exemplo: projeto 200, efetiva 160, real 120. Utilização = 60%; eficiência = 75%.',
            'O **OEE** multiplica disponibilidade × desempenho × qualidade. Uma máquina disponível 90% do tempo, a 90% da velocidade e com 90% de peças boas tem OEE ≈ 73%.',
            'Estratégias: **nivelar** (produção constante, estoque absorve a variação), **acompanhar** a demanda (hora extra, contratação, terceirização) ou **gerenciar a demanda** (preço, promoção).'),
          pare: { p: 'Efetiva 80, real 60, projeto 100. Qual a eficiência?', r: '60 ÷ 80 = 75%. A utilização seria 60 ÷ 100 = 60%.' },
        },
        {
          id: 'balanceamento', titulo: '3. Takt time e balanceamento de linha',
          texto: L(
            '**Takt = tempo disponível ÷ demanda.** Com 480 min e 240 unidades, takt = 2 min: a cada 2 minutos deve sair uma peça.',
            '**Número mínimo de postos = soma dos tempos ÷ takt**, sempre **arredondado para cima**. Tarefas somando 7 min ÷ 2 = 3,5 → 4 postos.',
            '**Eficiência do balanceamento = soma dos tempos ÷ (postos × ciclo).** No exemplo: 7 ÷ (4 × 2) = 87,5%. O resto é ociosidade.',
            'O posto mais carregado é o gargalo e dita o ciclo real da linha.'),
          pare: { p: 'Soma dos tempos 9 min, takt 2 min. Quantos postos, no mínimo?', r: '9 ÷ 2 = 4,5 → 5 postos. Nunca se arredonda para baixo.' },
        },
        {
          id: 'arranjo', titulo: '4. Arranjo físico e movimentação',
          texto: L(
            'O arranjo segue o processo. Se o produto é grande demais para andar, os recursos vão até ele.'),
          quadro: {
            cab: ['Arranjo', 'Como é', 'Quando usar'],
            linhas: [
              ['**Posicional**', 'produto parado, recursos se deslocam', 'navio, avião, obra'],
              ['**Funcional**', 'recursos iguais agrupados', 'alta variedade: oficina, hospital'],
              ['**Celular**', 'células para famílias de peças', 'tecnologia de grupo, variedade média'],
              ['**Por produto**', 'recursos na sequência do produto', 'alto volume, baixa variedade'],
            ],
          },
          pare: { p: 'No SLP de Muther, o que significam A e X?', r: 'A: proximidade absolutamente necessária. X: proximidade indesejável. No meio ficam E, I, O e U.' },
        },
        {
          id: 'localizacao', titulo: '5. Localização e sistemas de informação',
          texto: L(
            '**Centro de gravidade:** x = Σ(x × volume) ÷ Σ volume, e o mesmo para y. Sem ponderar pelo volume, o cálculo está errado.',
            'Exemplo: A (0,0) com 100 t, B (10,0) com 300 t, C (0,10) com 100 t. x = 3.000 ÷ 500 = 6; y = 1.000 ÷ 500 = 2.',
            '**Fatores ponderados:** dá-se peso a cada critério e nota a cada local; vence a maior soma.',
            'Sistemas de informação: **SPT** registra transações do dia a dia; **SIG** resume em relatórios para gerentes; **SAD** simula cenários para decisões pouco estruturadas; **ERP** integra todas as áreas numa base de dados única.'),
          pare: { p: 'Qual sistema registra cada venda no caixa?', r: 'O SPT (processamento de transações). O SIG usa esses dados para relatórios.' },
        },
      ],
      vizinho: 'O **arranjo físico** decide onde ficam os recursos dentro da fábrica; a **localização** decide onde fica a fábrica. E **capacidade** não é **demanda**: a primeira é o que se consegue fazer, a segunda é o que o mercado pede.',
      caso: {
        titulo: 'Uma fábrica de bicicletas organiza a montagem',
        passos: [
          'Volume alto de poucos modelos: processo de massa, arranjo por produto.',
          'Turno de 480 min e demanda de 240 bicicletas: takt de 2 min.',
          'As tarefas somam 7 min: mínimo de 3,5, logo 4 postos.',
          'Armadilha: alguém propõe 3 postos para economizar; a linha não acompanharia a demanda.',
          'No mês, projeto 200 por dia, efetiva 160, real 120: utilização 60%, eficiência 75%.',
          'Para o novo depósito, o centro de gravidade pondera as cidades pelas toneladas.',
          'O ERP integra vendas, compras e produção, e o SAD simula a abertura de um segundo turno.',
        ],
      },
      banca: [
        ['Utilização ↔ eficiência', 'real ÷ projeto × real ÷ efetiva.'],
        ['Jobbing ↔ projeto', 'recursos divididos entre pedidos × dedicados a um produto único.'],
        ['Massa ↔ contínuo', 'itens discretos × fluxo ininterrupto.'],
        ['Arredondar postos', 'sempre para cima.'],
        ['Funcional ↔ por produto', 'variedade alta × volume alto.'],
        ['SPT ↔ SIG', 'registra transações × gera relatórios.'],
      ],
      macete: 'Pergunte primeiro **"quanto e quão variado?"**: a resposta escolhe processo, arranjo e capacidade.',
      checagem: [
        { tipo: 'escolha', p: 'Hospital com setores de raio X, laboratório e cirurgia separados usa arranjo:', alts: ['funcional', 'por produto', 'posicional', 'celular'], porque: 'Recursos semelhantes agrupados, e cada paciente faz seu roteiro.', secao: 'arranjo' },
        { tipo: 'completar', p: 'Eficiência é a produção real dividida pela capacidade ______.', alts: ['efetiva', 'de projeto', 'nominal da demanda', 'do gargalo'], porque: 'Eficiência compara com a efetiva; a utilização é que compara com a de projeto.', secao: 'capacidade' },
        { tipo: 'vf', p: 'Com 10 min de tarefas e takt de 3 min, bastam 3 postos.', certa: false, porque: '10 ÷ 3 = 3,33, arredondado para cima: 4 postos.', secao: 'balanceamento' },
        { tipo: 'escolha', p: 'A refinaria de petróleo é exemplo de processo:', alts: ['contínuo', 'de massa', 'por lotes', 'jobbing'], porque: 'Volume altíssimo, variedade mínima e fluxo que não para.', secao: 'processos' },
        { tipo: 'vf', p: 'O centro de gravidade dá peso maior aos pontos com mais volume movimentado.', certa: true, porque: 'As coordenadas são ponderadas pelos volumes.', secao: 'localizacao' },
        { tipo: 'escolha', p: 'Alta visibilidade da operação tende a:', alts: ['aumentar o custo', 'reduzir o custo', 'eliminar a variação da demanda', 'reduzir a variedade'], porque: 'Com o cliente vendo e participando, a operação precisa de mais preparo e tolera menos espera.', secao: 'processos' },
      ],
      mapa: {
        'pro-processos-1': 'processos', 'pro-processos-2': 'processos', 'pro-processos-3': 'processos', 'pro-processos-4': 'processos',
        'pro-capacidade-1': 'balanceamento', 'pro-capacidade-2': 'capacidade', 'pro-capacidade-3': 'balanceamento', 'pro-capacidade-4': 'capacidade',
        'pro-arranjo-1': 'arranjo', 'pro-arranjo-2': 'arranjo', 'pro-arranjo-3': 'arranjo', 'pro-arranjo-4': 'arranjo',
        'pro-localizacao-1': 'localizacao', 'pro-localizacao-2': 'localizacao', 'pro-localizacao-3': 'localizacao', 'pro-localizacao-4': 'localizacao',
      },
      ligacoes: ['pro-lean', 'pro-mrp', 'ges-informacao'],
    },

    'pro-qualidade': {
      fichas: ['pro-cep', 'pro-custos-qualidade', 'pro-iso9001'],
      titulo: 'Qualidade: CEP, capabilidade, gurus, custos e ISO 9001',
      edital: 'Específicas 423, itens 3 e 16: engenharia da qualidade e sistemas de gestão da qualidade.',
      cargos: ['423'],
      tipo: 'calculo',
      minutos: 10,
      conferido: 'doutrina (Montgomery; Paladini; Juran, Deming, Crosby) e ABNT NBR ISO 9001:2015, escrita de memória em 2026-12-24',
      naProva: 'Confundir limite de controle com especificação; usar Cp no lugar de Cpk; trocar os gurus; classificar a auditoria pela parte errada; cobrar manual da qualidade na ISO 2015.',
      antes: [
        'Um ponto fora do limite de controle significa peça fora da especificação?',
        'Quem audita o fornecedor quando é o cliente que manda os auditores?',
      ],
      ideia: 'Qualidade se faz em três camadas: **medir a variação** (CEP), **escolher onde gastar** (custos e gurus) e **organizar o sistema** (ISO 9001).',
      termos: [
        ['Causa comum', 'variação natural, do próprio sistema; só cai mudando o processo.'],
        ['Causa especial', 'variação pontual e anormal, que deve ser investigada e removida.'],
        ['Limite de controle', 'fronteira calculada do próprio processo, em geral a ±3 desvios-padrão da média.'],
        ['Especificação', 'faixa exigida pelo cliente ou pelo projeto (LIE e LSE).'],
        ['Cp e Cpk', 'índices de capabilidade: largura do processo contra a especificação, sem e com a posição da média.'],
        ['Auditoria de 3ª parte', 'feita por organismo independente, para certificar.'],
      ],
      secoes: [
        {
          id: 'cep', titulo: '1. Controle estatístico de processo',
          texto: L(
            'Shewhart separou dois tipos de variação. **Causa comum** é o "ruído" do sistema; **causa especial** é um evento (ferramenta quebrada, lote ruim de matéria-prima).',
            'O gráfico de controle tem linha central e limites a ±3σ. Um ponto fora dos limites, ou uma sequência estranha (muitos pontos de um lado só), sugere causa especial.',
            '**Limite de controle não é especificação.** O primeiro vem do processo; a segunda, do cliente. Dá para estar sob controle e fora da especificação, e o contrário.',
            'Gráficos por **variáveis** (medidas): X-barra e R, X-barra e S. Por **atributos** (conta defeitos): p (proporção), np, c, u.'),
          pare: { p: 'O operador ajusta a máquina a cada ponto que sobe um pouco, dentro dos limites. Está certo?', r: 'Não. Isso é reagir a causa comum e aumenta a variação. Só se investiga sinal de causa especial.' },
        },
        {
          id: 'capabilidade', titulo: '2. Capabilidade: Cp e Cpk',
          texto: L(
            'Primeiro o processo precisa estar **sob controle**; só então se calcula a capabilidade.',
            '**Cp = (LSE − LIE) ÷ 6σ.** Compara a largura da especificação com a largura do processo. Ignora onde está a média.',
            '**Cpk = mín[(LSE − μ) ÷ 3σ; (μ − LIE) ÷ 3σ].** Olha o lado mais perto do limite. **Cpk ≤ Cp**; empatam quando o processo está centrado.',
            'Exemplo: especificação 10 a 16, μ = 14, σ = 0,5. Cp = 6 ÷ 3 = 2,0. Cpk = mín(2 ÷ 1,5; 4 ÷ 1,5) = 1,33.',
            'Referências usuais: abaixo de 1, incapaz; 1,33 ou mais, capaz. **Seis Sigma** mira 3,4 defeitos por milhão, com o roteiro DMAIC: definir, medir, analisar, melhorar, controlar.'),
          pare: { p: 'Cp = 1,8 e Cpk = 0,9. O que isso diz?', r: 'O processo é estreito o bastante, mas está descentrado: a média está perto de um dos limites.' },
        },
        {
          id: 'gurus', titulo: '3. Gurus e custos da qualidade',
          quadro: {
            cab: ['Autor', 'Marca'],
            linhas: [
              ['**Deming**', '14 pontos, PDCA; os problemas vêm do sistema, responsabilidade da gestão'],
              ['**Juran**', 'trilogia: planejamento, controle, melhoria; qualidade é adequação ao uso'],
              ['**Crosby**', 'zero defeito; "qualidade é de graça"; conformidade com requisitos'],
              ['**Feigenbaum**', 'controle da qualidade total, em todas as áreas'],
              ['**Ishikawa**', 'diagrama de causa e efeito; círculos de controle da qualidade'],
            ],
          },
          texto: L(
            'Os custos da qualidade são quatro: **prevenção** (treinar, projetar bem), **avaliação** (inspecionar, ensaiar), **falha interna** (refugo, retrabalho antes da entrega) e **falha externa** (garantia, devolução, recall).',
            'A lógica: um real gasto em prevenção economiza vários em falhas. A falha externa costuma ser a mais cara.'),
          pare: { p: 'Inspeção da matéria-prima que chega é custo de quê?', r: 'De avaliação: ela detecta, não previne.' },
        },
        {
          id: 'iso', titulo: '4. ISO 9001:2015 e auditorias',
          texto: L(
            'A ISO 9001 traz **requisitos** de um sistema de gestão da qualidade; certifica o **sistema**, não o produto, e é **voluntária**.',
            'Estrutura de alto nível: requisitos nas seções 4 a 10 (contexto, liderança, planejamento, apoio, operação, avaliação de desempenho, melhoria). Usa abordagem de processo, PDCA e **mentalidade de risco**.',
            'A versão 2015 **deixou de exigir** manual da qualidade e representante da direção.',
            'Sete princípios (ISO 9000): foco no cliente, liderança, engajamento das pessoas, abordagem de processo, melhoria, decisão baseada em evidência e gestão de relacionamento.',
            'Auditorias (ISO 19011): **1ª parte** = interna; **2ª parte** = cliente audita fornecedor; **3ª parte** = organismo independente, para certificação.'),
          pare: { p: 'A própria empresa audita seus setores antes da visita do certificador. Que auditoria é essa?', r: 'De primeira parte (interna).' },
        },
      ],
      vizinho: 'A **ISO 14001** é o sistema de gestão **ambiental**, com a mesma estrutura de alto nível. E a **acreditação** é o reconhecimento do próprio organismo certificador (no Brasil, pelo Inmetro), não da empresa.',
      caso: {
        titulo: 'Um eixo usinado começa a gerar reclamações',
        passos: [
          'O gráfico X-barra e R mostra um ponto acima do limite: causa especial, investigar.',
          'Achou-se uma ferramenta gasta; trocada, o processo volta ao controle.',
          'Agora calcula-se a capabilidade: Cp = 2,0, mas Cpk = 1,33, porque a média está deslocada.',
          'Armadilha: dizer que "Cp alto basta"; o Cpk mostra o descentramento.',
          'Os gastos são separados: treinamento (prevenção), inspeção (avaliação), refugo (falha interna), garantia (falha externa).',
          'A montadora cliente envia auditores: auditoria de segunda parte.',
          'Para certificar, a empresa chama um organismo acreditado: terceira parte.',
        ],
      },
      banca: [
        ['Limite de controle ↔ especificação', 'vem do processo × vem do cliente.'],
        ['Cp ↔ Cpk', 'ignora a média × considera a média; Cpk ≤ Cp.'],
        ['Juran ↔ Crosby', 'trilogia e adequação ao uso × zero defeito e conformidade.'],
        ['Falha interna ↔ externa', 'antes × depois de chegar ao cliente.'],
        ['2ª ↔ 3ª parte', 'cliente audita × organismo independente certifica.'],
        ['ISO 9001:2015', 'não exige manual nem representante da direção.'],
      ],
      macete: 'No Cpk, **o lado mais perto manda**. Nas auditorias, conte **quem audita**: eu mesmo (1ª), meu cliente (2ª), um estranho (3ª).',
      checagem: [
        { tipo: 'vf', p: 'Um processo sob controle estatístico é sempre capaz de atender à especificação.', certa: false, porque: 'Controle fala de estabilidade; capacidade compara com a especificação. São perguntas diferentes.', secao: 'cep' },
        { tipo: 'escolha', p: 'Especificação 20 a 26, média 22, σ = 1. O Cpk é:', alts: ['0,67', '1,0', '1,33', '2,0'], porque: 'mín[(26 − 22)/3; (22 − 20)/3] = mín(1,33; 0,67) = 0,67.', secao: 'capabilidade' },
        { tipo: 'completar', p: 'A trilogia planejamento, controle e melhoria é de ______.', alts: ['Juran', 'Deming', 'Crosby', 'Ishikawa'], porque: 'É a marca de Juran.', secao: 'gurus' },
        { tipo: 'escolha', p: 'Devolução de produto pelo cliente na garantia é custo de:', alts: ['falha externa', 'falha interna', 'avaliação', 'prevenção'], porque: 'O defeito chegou ao cliente.', secao: 'gurus' },
        { tipo: 'vf', p: 'A ISO 9001:2015 incorporou a mentalidade de risco.', certa: true, porque: 'É uma das novidades da versão 2015.', secao: 'iso' },
        { tipo: 'escolha', p: 'Auditoria de primeira parte é a feita:', alts: ['pela própria organização', 'pelo cliente', 'pelo organismo certificador', 'pelo Inmetro'], porque: 'Primeira parte é a interna.', secao: 'iso' },
      ],
      mapa: {
        'pro-cep-1': 'cep', 'pro-cep-2': 'capabilidade', 'pro-cep-3': 'capabilidade', 'pro-cep-4': 'cep',
        'pro-custos-qualidade-1': 'gurus', 'pro-custos-qualidade-2': 'gurus', 'pro-custos-qualidade-3': 'gurus', 'pro-custos-qualidade-4': 'gurus',
        'pro-iso9001-1': 'iso', 'pro-iso9001-2': 'iso', 'pro-iso9001-3': 'iso', 'pro-iso9001-4': 'iso',
      },
      ligacoes: ['adm-qualidade', 'pro-metrologia'],
    },

    'pro-metrologia': {
      fichas: ['pro-metrologia'],
      titulo: 'Metrologia: exatidão, precisão, erros e calibração',
      edital: 'Específicas 423, item 17: Metrologia industrial e sistemas de medição.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'VIM (Inmetro) e Albertazzi e Sousa, Fundamentos de Metrologia, escritos de memória em 2026-12-24',
      naProva: 'Trocar exatidão por precisão; dizer que calibrar é ajustar; achar que média de leituras corrige erro sistemático.',
      antes: [
        'Uma balança que sempre marca 50 g a mais é precisa?',
        'Depois de calibrado, o instrumento passa a medir sem erro?',
      ],
      ideia: 'Medir bem é saber **quanto se erra e com que dispersão**: exatidão olha o alvo, precisão olha o agrupamento, e a calibração revela os dois.',
      termos: [
        ['Mensurando', 'a grandeza que se quer medir.'],
        ['Exatidão', 'proximidade entre o valor medido e o valor verdadeiro.'],
        ['Precisão', 'proximidade entre medições repetidas, sem olhar o valor verdadeiro.'],
        ['Resolução', 'menor variação que o instrumento consegue indicar.'],
        ['Incerteza', 'parâmetro que expressa a dúvida (a dispersão) sobre o resultado.'],
        ['Rastreabilidade', 'cadeia ininterrupta de calibrações que liga a medição a um padrão.'],
      ],
      secoes: [
        {
          id: 'alvo', titulo: '1. Exatidão e precisão: o alvo',
          texto: L(
            'Pense em tiros num alvo. **Precisão** é os tiros ficarem juntos. **Exatidão** é ficarem no centro.',
            'Dá para ser preciso e inexato: todos os tiros juntos, mas longe do centro. É o retrato do **erro sistemático**.',
            '**Repetibilidade**: mesmas condições (mesmo operador, instrumento, local, em curto intervalo). **Reprodutibilidade**: condições diferentes (outro operador, outro laboratório).'),
          pare: { p: 'Leituras de 1,050; 1,051; 1,049 kg para um padrão de 1,000 kg. Precisa? Exata?', r: 'Precisa (leituras juntas), mas não exata: há erro sistemático de cerca de 50 g.' },
        },
        {
          id: 'erros', titulo: '2. Erro sistemático e erro aleatório',
          quadro: {
            cab: ['', 'Sistemático', 'Aleatório'],
            linhas: [
              ['Comportamento', 'tendência constante, para o mesmo lado', 'imprevisível, para os dois lados'],
              ['Como reduzir', '**corrigir** (somar ou subtrair a correção)', '**repetir** e tirar a média'],
              ['Exemplo', 'zero da balança deslocado', 'vibração, leitura do operador'],
            ],
          },
          texto: L(
            'Média de muitas leituras **não corrige** erro sistemático: só deixa o resultado mais estável no lugar errado.',
            'O erro grosseiro (engano de leitura, anotação trocada) não entra na estatística: é descartado.'),
          pare: { p: 'Repetir a medição 30 vezes elimina a tendência de um termômetro descalibrado?', r: 'Não. A média reduz o aleatório; a tendência pede correção.' },
        },
        {
          id: 'instrumento', titulo: '3. Resolução, faixa e instrumentos',
          texto: L(
            '**Resolução** é o menor passo que o instrumento mostra. Paquímetros comuns: 0,05 mm ou 0,02 mm; micrômetros: 0,01 mm.',
            'Resolução fina **não garante** exatidão: um instrumento pode mostrar milésimos e estar descalibrado.',
            'Escolhe-se o instrumento pela tolerância da peça: a incerteza da medição deve ser bem menor que a tolerância. A regra prática é ficar em torno de um décimo da tolerância.',
            'A análise do sistema de medição (MSA), com estudos de repetibilidade e reprodutibilidade (R&R), verifica se o processo de medir é confiável.'),
          pare: { p: 'Um instrumento com resolução de 0,001 mm é, por isso, exato?', r: 'Não. Resolução é o tamanho do passo; exatidão é acertar o valor.' },
        },
        {
          id: 'calibracao', titulo: '4. Calibração, ajuste e rastreabilidade',
          texto: L(
            '**Calibrar** é comparar as indicações com padrões e registrar o erro e a incerteza. **Ajustar** é mexer no instrumento para reduzir o erro. São operações diferentes: calibra-se, ajusta-se se preciso, e calibra-se de novo.',
            'O certificado de calibração traz o erro e a incerteza encontrados; não promete erro zero.',
            '**Rastreabilidade**: o padrão da fábrica foi calibrado num laboratório, que foi calibrado noutro, até os padrões nacionais. No Brasil, o **Inmetro** guarda os padrões nacionais e responde pela metrologia científica e legal.'),
          pare: { p: 'Calibrar e ajustar são a mesma coisa?', r: 'Não. Calibrar compara e registra; ajustar corrige o instrumento.' },
        },
      ],
      vizinho: 'A **incerteza** não é o **erro**: o erro é a diferença para o valor verdadeiro (que pode ser corrigida); a incerteza é a dúvida que sobra mesmo depois da correção.',
      caso: {
        titulo: 'O controle de qualidade desconfia de um paquímetro',
        passos: [
          'Mede-se um bloco padrão de 50,00 mm dez vezes.',
          'As leituras ficam entre 50,08 e 50,10 mm: o paquímetro é preciso, mas não exato.',
          'O erro sistemático de cerca de 0,09 mm pode ser corrigido.',
          'Armadilha: "faço a média e resolvo". A média continua 0,09 mm acima.',
          'O laboratório calibra o paquímetro e emite certificado com erro e incerteza.',
          'Decide-se ajustar o instrumento e calibrar de novo.',
          'O padrão do laboratório é rastreável aos padrões do Inmetro.',
        ],
      },
      banca: [
        ['Exatidão ↔ precisão', 'acertar o valor × repetir parecido.'],
        ['Sistemático ↔ aleatório', 'corrige-se × reduz-se com média.'],
        ['Calibrar ↔ ajustar', 'comparar e registrar × mexer no instrumento.'],
        ['Repetibilidade ↔ reprodutibilidade', 'mesmas condições × condições diferentes.'],
        ['Resolução ↔ exatidão', 'tamanho do passo × acerto do valor.'],
      ],
      macete: '**Exatidão** tem "exato": acertar o alvo. **Precisão** é "repetir a dose": tiros juntos, onde quer que estejam.',
      checagem: [
        { tipo: 'vf', p: 'A calibração sempre inclui o ajuste do instrumento.', certa: false, porque: 'Calibrar é comparar e registrar; ajustar é outra operação.', secao: 'calibracao' },
        { tipo: 'escolha', p: 'Leituras muito próximas entre si e distantes do valor verdadeiro indicam:', alts: ['precisão sem exatidão', 'exatidão sem precisão', 'exatidão e precisão', 'nenhum erro sistemático'], porque: 'Agrupadas, mas fora do alvo.', secao: 'alvo' },
        { tipo: 'completar', p: 'O erro ______ é reduzido tirando a média de muitas medições.', alts: ['aleatório', 'sistemático', 'grosseiro', 'de calibração'], porque: 'Os desvios para cima e para baixo se compensam na média.', secao: 'erros' },
        { tipo: 'escolha', p: 'Medições feitas por operadores diferentes, em laboratórios diferentes, avaliam a:', alts: ['reprodutibilidade', 'repetibilidade', 'resolução', 'exatidão'], porque: 'Condições diferentes caracterizam reprodutibilidade.', secao: 'alvo' },
        { tipo: 'vf', p: 'Uma resolução muito fina garante a exatidão do instrumento.', certa: false, porque: 'Resolução é o passo da indicação, não o acerto.', secao: 'instrumento' },
        { tipo: 'escolha', p: 'A cadeia de calibrações até os padrões nacionais garante a:', alts: ['rastreabilidade', 'repetibilidade', 'resolução', 'precisão'], porque: 'É a definição de rastreabilidade.', secao: 'calibracao' },
      ],
      mapa: { 'pro-metrologia-1': 'alvo', 'pro-metrologia-2': 'alvo', 'pro-metrologia-3': 'calibracao', 'pro-metrologia-4': 'erros' },
      ligacoes: ['pro-cep'],
    },

    'pro-produto': {
      fichas: ['pro-produto', 'pro-sustentabilidade'],
      titulo: 'Produto e sustentabilidade: QFD, FMEA, ACV e produção mais limpa',
      edital: 'Específicas 423, itens 4 e 7: engenharia do produto e engenharia da sustentabilidade.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 8,
      conferido: 'doutrina (Rozenfeld et al.; Slack; UNEP) e ABNT NBR ISO 14001 e 14040, escrita de memória em 2026-12-24',
      naProva: 'Somar no lugar de multiplicar o NPR; inverter a escala de detecção; chamar fim de tubo de produção mais limpa; achar que a ISO 14001 certifica o produto.',
      antes: [
        'No FMEA, nota 10 em detecção é bom ou ruim?',
        'Instalar um filtro na chaminé é produção mais limpa?',
      ],
      ideia: 'Os melhores problemas são os que **nem chegam a acontecer**: o produto bem projetado previne a falha (FMEA) e o processo bem pensado previne o resíduo (produção mais limpa).',
      termos: [
        ['QFD', 'desdobramento da função qualidade: leva a voz do cliente a requisitos técnicos, na casa da qualidade.'],
        ['FMEA', 'análise dos modos de falha e seus efeitos, feita antes do problema.'],
        ['NPR', 'número de prioridade de risco: severidade × ocorrência × detecção.'],
        ['Engenharia simultânea', 'desenvolvimento em paralelo, com equipe de várias áreas.'],
        ['ACV', 'avaliação do ciclo de vida: impactos do berço ao túmulo.'],
        ['Produção mais limpa', 'prevenir poluição na fonte, em vez de tratá-la no fim.'],
      ],
      secoes: [
        {
          id: 'desenvolvimento', titulo: '1. Desenvolver produto: QFD, DFMA e engenharia simultânea',
          texto: L(
            'O **QFD** começa pelo que o cliente diz ("fácil de abrir") e chega ao que a engenharia mede ("força de abertura até 20 N"). A matriz é a **casa da qualidade**.',
            'O **DFMA** projeta pensando em fabricar e montar: menos peças, encaixes simples.',
            'Na **engenharia sequencial**, cada área termina e "joga por cima do muro". Na **simultânea**, marketing, projeto, processo e fornecedores trabalham em paralelo. Resultado: menos retrabalho e lançamento mais rápido.',
            '**Ciclo de vida**: introdução (vendas baixas), crescimento (vendas sobem), maturidade (estabilizam, concorrência forte), declínio.'),
          pare: { p: 'Qual ferramenta traduz "quero um celular que não esquente" em especificação técnica?', r: 'O QFD.' },
        },
        {
          id: 'fmea', titulo: '2. FMEA e o número de prioridade de risco',
          texto: L(
            'Para cada modo de falha dão-se três notas de 1 a 10: **severidade** (gravidade do efeito), **ocorrência** (frequência) e **detecção**.',
            '**A escala de detecção é invertida:** 10 significa falha **difícil** de detectar, o pior caso.',
            '**NPR = S × O × D.** Exemplo: 9 × 3 × 4 = 108. Prioriza-se o maior NPR, mas severidade muito alta merece atenção mesmo com NPR baixo.',
            'O FMEA é **preventivo**: faz-se no projeto (DFMEA) e no processo (PFMEA), antes de produzir.'),
          pare: { p: 'S = 8, O = 2, D = 5. Qual o NPR?', r: '8 × 2 × 5 = 80. Nunca a soma (15).' },
        },
        {
          id: 'limpa', titulo: '3. Produção mais limpa e economia circular',
          texto: L(
            '**Fim de tubo** trata o resíduo depois de gerado: filtro, estação de tratamento. **Produção mais limpa** evita gerar: troca o insumo, ajusta o processo, reduz perdas.',
            '**Ecoeficiência**: produzir mais com menos recurso e menos impacto.',
            '**Economia circular**: manter materiais em uso (reduzir, reutilizar, remanufaturar, reciclar), em vez do modelo linear extrair, produzir, descartar.',
            '**Triple bottom line** (Elkington): avaliar o desempenho econômico, social e ambiental.'),
          pare: { p: 'Trocar uma tinta com solvente por uma à base de água é fim de tubo?', r: 'Não. É produção mais limpa: elimina o problema na fonte.' },
        },
        {
          id: 'acv', titulo: '4. ACV e ISO 14001',
          texto: L(
            'A **ACV** (ISO 14040 e 14044) mede os impactos de um produto em todas as fases: extração, fabricação, transporte, uso e descarte. Serve para comparar alternativas, como garrafa de vidro contra plástico.',
            'A **ISO 14001** traz requisitos de um **sistema de gestão ambiental**. Certifica a organização, não o produto; não fixa limites de emissão; exige cumprir a legislação e melhorar continuamente, no PDCA.'),
          pare: { p: 'Uma empresa certificada ISO 14001 tem impacto ambiental zero?', r: 'Não. Ela tem um sistema de gestão ambiental que cumpre a lei e busca melhoria contínua.' },
        },
      ],
      vizinho: '**Logística reversa** traz o produto de volta depois do uso (embalagens, pilhas); ela atua no fim da vida, enquanto a produção mais limpa atua na fonte.',
      caso: {
        titulo: 'Uma fabricante de freios lança um modelo novo',
        passos: [
          'O QFD traduz "frear seguro na chuva" em requisitos de atrito e drenagem.',
          'Marketing, engenharia e fornecedores trabalham em paralelo: engenharia simultânea.',
          'No FMEA, o desgaste prematuro recebe S = 9, O = 3, D = 4: NPR 108.',
          'Armadilha: alguém lê D = 4 como "fácil de detectar, risco menor"; a escala é invertida, e o foco é reduzir S, O ou D.',
          'O pó das pastilhas era tratado por filtro (fim de tubo); a equipe troca o material para gerar menos pó (produção mais limpa).',
          'A ACV compara pastilhas de dois materiais, do berço ao túmulo.',
          'A fábrica mantém o sistema ISO 14001 para gerir os aspectos ambientais.',
        ],
      },
      banca: [
        ['NPR', 'produto S × O × D, não soma.'],
        ['Detecção 10', 'difícil de detectar, pior caso.'],
        ['Simultânea ↔ sequencial', 'em paralelo × por cima do muro.'],
        ['Mais limpa ↔ fim de tubo', 'previne na fonte × trata depois.'],
        ['ISO 14001 ↔ ISO 14040', 'sistema de gestão × ciclo de vida.'],
      ],
      macete: 'FMEA tem **escala de dor**: nota alta é sempre ruim, inclusive em detecção.',
      checagem: [
        { tipo: 'escolha', p: 'A matriz chamada casa da qualidade pertence ao:', alts: ['QFD', 'FMEA', 'DFMA', 'CEP'], porque: 'É a ferramenta central do QFD.', secao: 'desenvolvimento' },
        { tipo: 'completar', p: 'No FMEA, o NPR é o ______ de severidade, ocorrência e detecção.', alts: ['produto', 'soma', 'média', 'maior valor'], porque: 'NPR = S × O × D.', secao: 'fmea' },
        { tipo: 'vf', p: 'Uma estação de tratamento de efluentes é exemplo de produção mais limpa.', certa: false, porque: 'É tecnologia de fim de tubo: trata depois de gerado.', secao: 'limpa' },
        { tipo: 'vf', p: 'A ACV considera do berço ao túmulo.', certa: true, porque: 'Da extração ao descarte.', secao: 'acv' },
        { tipo: 'escolha', p: 'Na fase de maturidade do produto:', alts: ['as vendas se estabilizam e a concorrência é forte', 'as vendas começam do zero', 'o produto sai do mercado', 'não há concorrentes'], porque: 'É a fase de estabilização.', secao: 'desenvolvimento' },
        { tipo: 'escolha', p: 'O triple bottom line acrescenta ao econômico as dimensões:', alts: ['social e ambiental', 'jurídica e fiscal', 'técnica e comercial', 'política e cultural'], porque: 'São as três dimensões de Elkington.', secao: 'limpa' },
      ],
      mapa: {
        'pro-produto-1': 'desenvolvimento', 'pro-produto-2': 'fmea', 'pro-produto-3': 'fmea', 'pro-produto-4': 'desenvolvimento',
        'pro-sustentabilidade-1': 'limpa', 'pro-sustentabilidade-2': 'acv', 'pro-sustentabilidade-3': 'acv', 'pro-sustentabilidade-4': 'limpa',
      },
      ligacoes: ['ges-qualidade-ambiente', 'pro-iso9001'],
    },
    //FIM
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
