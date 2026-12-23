// Questões reais: Instituto AOCP 2025, CODERN, Analista Técnico Administrativo (Contador), gabarito oficial.
// Entraram Português e Direito Administrativo do nosso edital; ficaram de fora o código de ética da empresa, a Lei das Estatais, a contabilidade e as questões presas a destaques perdidos. A primeira alternativa é a certa.
(function (raiz) {
  const O = (n, extra = '') => `AOCP 2025 · CODERN · Analista Técnico Administrativo, Contador · questão ${n}${extra}`;
  const T1 = {"titulo":"Vamos precisar de um navio maior","corpo":"No filme Tubarão, de Steven Spielberg, uma das cenas mais célebres é aquela em que o biólogo vivido por Richard Dreyfuss, apavorado diante do tamanho do predador que terá de arpoar, se volta para o capitão e diz, em pânico: “Vamos precisar de um barco maior”. Pois a logística da exportação agrícola brasileira está, agora, diante de uma situação semelhante: precisa de navios maiores, bem maiores, com aproximadamente o dobro do tamanho dos maiores atualmente utilizados para despachar nossa exportação agrícola.\n\nAs razões para essa necessidade são econômicas e ambientais. As econômicas têm passado despercebidas aos olhos de muita gente, uma vez que a agricultura nacional é campeã na produção e exportação de grãos de soja, e faz na Ásia 70% de suas vendas, mesmo sendo um dos produtores mais distantes daquela região. Alcança esse feito graças à capacidade que tem “da porteira para dentro”, com tecnologia e conhecimento. “Da porteira para fora”, porém, as dificuldades logísticas cobram um preço, que come por dentro as margens de toda a cadeia produtiva, desde os agricultores até os traders. As dificuldades com a infraestrutura rodoviária, como as perdas de grãos nas estradas esburacadas, são conhecidas de todos. Mas o problema portuário e marítimo ainda não.\n\nOs maiores navios graneleiros usados hoje no Brasil são da classe Panamax, com capacidade máxima de 80 mil toneladas. Porém, por limitações de infraestrutura, contam-se nos dedos de uma mão os terminais com capacidade para recebê-los com carga máxima. Isso faz com que em boa parte dos portos os Panamax tenham de operar abaixo de seu limite – ou se recorre a navios menores. Aí é que aparece o preço da ineficiência. O custo do frete marítimo é uma função da distância (que aumenta o custo por tonelada) versus o tamanho do navio (que reduz o custo por tonelada), influenciada pela eficiência energética das embarcações. Quanto mais longe o destino – a China, por exemplo –, maior deveria ser o navio usado, para otimizar o custo do frete.\n\nEsse raciocínio já foi seguido pelas indústrias do minério e do petróleo. Nestes dois setores, os terminais privados inaugurados nos últimos anos recebem navios muito maiores, com capacidade para até 400 mil toneladas. Essa mudança de paradigma foi decisiva para garantir a competitividade dessas commodities nos mercados mundiais. Já no caso das exportações agrícolas, pouca gente atenta para essa questão.\n\n[...] O argumento econômico, em si, é robusto o suficiente para chamar a atenção para os grandes navios. Mas um segundo argumento, o ambiental, ganhou força inédita com a recente publicação do relatório do Painel Intergovernamental sobre Mudanças Climáticas (IPCC, na sigla em inglês). O transporte marítimo está entre os grandes emissores de gases de efeito estufa – o saldo do setor equivale às emissões de um país como a Alemanha. A International Maritime Organization (IMO) cobra que as frotas reduzam até 2030 o total de gases emitido (incluindo SO2) em 70%. Diversas iniciativas têm sido testadas para isso, incluindo a substituição dos combustíveis atuais. Mas uma das soluções mais acessíveis e eficazes para reduzir as emissões é simplesmente usar navios maiores.\n\n[...] Foi demonstrado que, ao longo de toda a cadeia logística da soja que vai do Brasil até o país asiático, o item individual que teria maior impacto na redução de emissões seria a adoção de grandes navios padrão Capesize. Ela faria a emissão no trecho marítimo cair de 96,8 kg de CO2 por tonelada de soja para 55,28 kg de CO2 por tonelada. Uma queda de 46%! Transporte ferroviário e aquaviário também poderiam minorar as emissões no trecho terrestre, mas nada teria impacto comparável a essa simples mudança.\n\nPor fim, quem apoia os dois argumentos com força é o consumidor final da maior parte das exportações brasileiras, a China, que estabeleceu a meta de se tornar carbono zero em 2060, e para isso já começa a cobrar os fornecedores ao longo de suas cadeias produtivas. [...]","fonte":"Carlos Frederico Alves e Tiago Buss. Disponível em: Estadão, Espaço Aberto (estadao.com.br). Acesso em: 06 ago. 2025."};
  const REAIS = [
    { ficha: 'por-interpretacao', origem: O(1), tipo: 'texto', texto: T1,
      enunciado: 'A partir da leitura do texto, é correto afirmar que',
      alts: [
        ['o transporte marítimo é um dos grandes emissores de CO2, situação que seria modificada com a adoção de navios padrão Capesize.', 'O texto diz que os Capesize derrubariam as emissões do trecho marítimo em 46%.'],
        ['os autores citam o filme "Tubarão" para sensibilizar os leitores sobre o conteúdo.', 'O filme serve de analogia de abertura ("precisamos de um barco maior"), não de apelo emocional.'],
        ['são necessários navios maiores para amenizar a competitividade no comércio exterior.', 'Navios maiores garantem competitividade; não a amenizam.'],
        ['as questões econômicas passam despercebidas porque as ambientais são mais relevantes.', 'O texto não hierarquiza; diz que as duas razões existem.'],
        ['como os Panamax operam abaixo do limite, o frete fica duas vezes maior.', 'O texto não fala em frete dobrado; fala em navios com o dobro do tamanho.'],
      ], fonte: 'Interpretação de texto' },
    { ficha: 'por-interpretacao', origem: O(2), tipo: 'texto', texto: T1,
      enunciado: 'Com base no texto, é correto afirmar que',
      alts: [
        ['o Brasil, graças à tecnologia e ao conhecimento, alcança grandes números de exportação na Ásia.', '"Faz na Ásia 70% de suas vendas [...] graças à capacidade que tem da porteira para dentro".'],
        ['o Brasil perderá seu maior consumidor se não reduzir emissões até 2060.', 'A meta de 2060 é da China, para ela mesma.'],
        ['quanto mais distante o destino, mais navios devem ser usados.', 'O texto diz que deveria ser maior o navio, não maior o número de navios.'],
        ['as questões ambientais são pouco discutidas, porque a preocupação logística é econômica.', 'O texto diz que as econômicas é que passam despercebidas.'],
        ['os transportes ferroviário e aquaviário são os maiores responsáveis por reduzir as emissões.', 'O texto diz que "nada teria impacto comparável" aos navios maiores.'],
      ], fonte: 'Interpretação de texto' },
    { ficha: 'por-sintaxe', origem: O(3), tipo: 'texto', texto: T1,
      enunciado: 'Assinale a alternativa correta a respeito das orações retiradas do texto.',
      alts: [
        ['Em "Mas um segundo argumento, o ambiental, ganhou força inédita com a recente publicação do relatório [...]", há uma oração que exprime oposição.', '"Mas" é conjunção adversativa.'],
        ['Em "As econômicas têm passado despercebidas [...]", o verbo está no plural porque o sujeito é composto.', 'O sujeito ("as econômicas", isto é, as razões) é simples, com núcleo no plural.'],
        ['Em "contam-se nos dedos de uma mão os terminais [...]", a expressão "nos dedos de uma mão" é o sujeito.', 'O sujeito é "os terminais com capacidade para recebê-los" (voz passiva sintética).'],
        ['Em "Esse raciocínio já foi seguido pelas indústrias [...]", a locução "foi seguido" indica continuidade até hoje.', 'É voz passiva no pretérito: ação concluída.'],
        ['Em "Vamos precisar de um barco maior", a locução "vamos precisar" indica ação sendo finalizada.', '"Ir + infinitivo" indica futuro próximo.'],
      ], fonte: 'Sujeito, vozes verbais e locuções' },
    { ficha: 'por-crase', origem: O(4), tipo: 'texto', texto: T1,
      enunciado: 'Assinale a alternativa correta a respeito do acento grave, indicativo de crase.',
      alts: [
        ['Em "graças à capacidade que tem [...]", a crase decorre da regência de "graças" (graças a) e do artigo feminino que antecede "capacidade".', 'Graças a + a capacidade = graças à capacidade.'],
        ['Em "ou se recorre a navios menores", trocando "navios" por "embarcações" seria preciso usar crase.', '"A embarcações", no plural sem artigo, não leva crase.'],
        ['Em "chamar a atenção para os grandes navios", há desvio, pois "chamar a atenção" exigiria crase.', '"Chamar" é transitivo direto: o "a" é só artigo.'],
        ['Em "equivale às emissões de um país", a crase vem da regência do substantivo "equivalência".', 'Quem rege é o verbo "equivaler" (equivaler a).'],
        ['Em "comparável a essa simples mudança", a crase é facultativa: "comparável à essa".', 'Não há crase antes de pronome demonstrativo "essa".'],
      ], fonte: 'Crase' },
    { ficha: 'por-pontuacao', origem: O(6), tipo: 'texto', texto: T1,
      enunciado: 'Assinale a alternativa correta a respeito dos sinais de pontuação no texto.',
      alts: [
        ['Em "Uma queda de 46%!", o ponto de exclamação expressa surpresa ou espanto.', 'Os autores destacam com espanto o tamanho da queda.'],
        ['Em "da porteira para fora", as aspas marcam discurso direto ou citação.', 'As aspas destacam uma expressão de uso popular, não a fala de alguém.'],
        ['Em "Vamos precisar de um barco maior", as aspas estão erradas; o certo seriam travessões.', 'Aspas são adequadas para reproduzir a fala do filme.'],
        ['Em "Isso faz com que em boa parte dos portos os Panamax tenham de operar [...]", faltou uma vírgula obrigatória.', 'A frase está correta sem vírgula; o adjunto intercalado é curto.'],
        ['Em "Quanto mais longe o destino – a China, por exemplo –, maior [...]", os travessões intercalam discurso direto e indireto.', 'Os travessões isolam um exemplo intercalado, não falas.'],
      ], fonte: 'Pontuação' },
    { ficha: 'por-sinonimos', origem: O(7, ' (destaques indicados entre aspas simples)'), tipo: 'texto', texto: T1,
      enunciado: 'Assinale a alternativa em que a palavra marcada pode ser substituída pela que está entre parênteses sem prejuízo de sentido.',
      alts: [
        ['"Essa mudança de \'paradigma\' foi decisiva para garantir a competitividade [...]" (modelo).', 'Paradigma = modelo, padrão.'],
        ['"[...] uma das cenas mais \'célebres\' [...]" (mal-afamadas).', 'Célebre é famoso no bom sentido; mal-afamado é o oposto.'],
        ['"O transporte marítimo está entre os grandes \'emissores\' de gases [...]" (destinatários).', 'Emissor envia; destinatário recebe.'],
        ['"[...] uma das soluções mais acessíveis e \'eficazes\' [...]" (benevolentes).', 'Eficaz é o que funciona; benevolente é bondoso.'],
        ['"Transporte ferroviário e aquaviário também poderiam \'minorar\' as emissões [...]" (intensificar).', 'Minorar é diminuir; intensificar é o contrário.'],
      ], fonte: 'Sinônimos e antônimos' },
    { ficha: 'por-sintaxe', origem: O(8, ' (destaques indicados entre aspas simples)'), tipo: 'texto', texto: T1,
      enunciado: 'Sobre o trecho "[...] Foi demonstrado que, ao longo de toda a cadeia logística da soja que vai do Brasil até o país asiático, o item individual que teria maior impacto na redução de emissões seria a adoção de grandes navios padrão Capesize.", assinale a alternativa correta.',
      alts: [
        ['Se o verbo \'teria\', em "o item individual que teria maior impacto", fosse trocado por "haveria", o texto sofreria prejuízo sintático.', '"Haver" (no sentido de existir) é impessoal e não aceita o sujeito "que": "o item que haveria impacto" fica errado.'],
        ['Em "o item individual \'que\' teria maior impacto", o "que" poderia ser trocado por "onde".', '"Onde" só retoma lugar; "item" não é lugar.'],
        ['"Ao longo de toda a cadeia logística [...]" está entre vírgulas por ser locução longa de tempo.', 'A expressão indica extensão no espaço (a cadeia), não tempo.'],
        ['Em "grandes navios padrão Capesize", há desvio: o correto seria "navios padrões".', '"Padrão" usado como adjetivo fica invariável: navios padrão.'],
        ['Em "até o país \'asiático\'", o adjetivo pátrio deveria ter inicial maiúscula.', 'Adjetivo pátrio se escreve com minúscula.'],
      ], fonte: 'Verbo haver, pronome relativo e concordância' },
    { ficha: 'por-colocacao', origem: O(10), tipo: 'texto', texto: T1,
      enunciado: 'Sobre o trecho "Porém, por limitações de infraestrutura, contam-se nos dedos de uma mão os terminais com capacidade para recebê-los com carga máxima.", assinale a explicação adequada para a colocação do pronome "se".',
      alts: [
        ['A ênclise é obrigatória, pois há uma pausa antes da oração, que não pode começar pelo pronome.', 'Depois de vírgula e sem palavra atrativa, a norma pede ênclise.'],
        ['Há ênclise porque, para haver próclise, o verbo deveria estar no singular.', 'O número do verbo não decide a colocação.'],
        ['A próclise é permitida porque a oração começa com o conectivo "Porém".', '"Porém" vem seguido de pausa e de outro termo; não atrai o pronome.'],
        ['Com "contarão", a forma seria "contarão-se".', 'No futuro do presente usa-se mesóclise: "contar-se-ão".'],
        ['Sem fator de próclise, cabem ênclise e mesóclise.', 'Mesóclise só existe com futuro do presente ou do pretérito.'],
      ], fonte: 'Colocação pronominal' },
    { ficha: 'leg-improb-atos', origem: O(27), tipo: 'caso',
      enunciado: 'Uma auditoria descobriu que um diretor de administração portuária autorizou, intencionalmente, o pagamento de dragagem não realizada, com base em notas fiscais falsas; todo o valor foi para a empresa, sem contraprestação. Pela Lei 8.429/1992, o ato',
      alts: [
        ['configura improbidade que causa prejuízo ao erário (art. 10), exigida a demonstração de dolo.', 'Pagamento sem serviço é perda patrimonial dolosa: art. 10.'],
        ['configura improbidade que atenta contra os princípios (art. 11).', 'O art. 11 é residual; havendo dano ao erário, enquadra-se no art. 10.'],
        ['é mera irregularidade, pois o agente não enriqueceu.', 'Lesão ao erário não exige enriquecimento do agente.'],
        ['configura enriquecimento ilícito e ofensa a princípios (arts. 9º e 11), mesmo sem vantagem para o agente.', 'O art. 9º exige vantagem indevida para o próprio agente.'],
        ['não pode ser punido como improbidade sem condenação criminal prévia.', 'As instâncias são independentes (art. 12).'],
      ], fonte: 'Lei 8.429/1992, arts. 9º a 12' },
    { ficha: 'ges-direito', origem: O(29), tipo: 'caso',
      enunciado: 'Um guindaste de uma Companhia Docas (empresa pública que administra um porto), com manutenção mal feita por terceirizada, tombou sobre um caminhão, destruindo a carga e ferindo o motorista. A transportadora pede indenização por danos materiais e morais. Pela Constituição, é correto afirmar:',
      alts: [
        ['A Companhia Docas responde objetivamente: basta provar o dano e o nexo causal, sem demonstrar culpa.', 'Art. 37, § 6º: prestadora de serviço público responde objetivamente.'],
        ['A Companhia Docas responde subjetivamente, exigindo prova de culpa ou dolo.', 'A responsabilidade é objetiva.'],
        ['A Companhia Docas é imune por atos lícitos e só responde por conduta ilícita.', 'Responde também por atos lícitos que causem dano.'],
        ['Só cabe reparar danos materiais, não morais.', 'Danos morais também são indenizáveis.'],
        ['A Companhia Docas só tem de buscar a terceirizada, sem indenizar diretamente a vítima.', 'Ela indeniza e depois pode cobrar a terceirizada em regresso.'],
      ], fonte: 'CF, art. 37, § 6º' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS; else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
