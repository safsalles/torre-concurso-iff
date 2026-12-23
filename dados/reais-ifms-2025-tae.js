// Questões reais: Instituto AOCP 2025, IF-MS, Técnico em Assuntos Educacionais (gabarito definitivo).
// Só a Legislação: o resto é pedagogia ou informática, fora do nosso edital. A primeira alternativa é a certa.
(function (raiz) {
  const O = (n) => `AOCP 2025 · IF-MS · Técnico em Assuntos Educacionais · questão ${n}`;
  const REAIS = [
    { ficha: 'leg-cf-educacao', origem: O(16), tipo: 'direta',
      enunciado: 'Sobre a educação na Constituição de 1988, assinale a alternativa correta.',
      alts: [
        ['A liberdade de aprender, ensinar, pesquisar e divulgar o pensamento, a arte e o saber é um dos princípios do ensino.', 'Art. 206, II.'],
        ['O dever do Estado inclui ensino superior obrigatório e gratuito.', 'Obrigatória é a educação básica dos 4 aos 17 anos.'],
        ['As instituições de pesquisa têm autonomia, mas as universidades são subordinadas ao ente federativo.', 'A autonomia é das universidades (art. 207), estendida às instituições de pesquisa.'],
        ['Os recursos públicos vão igualmente às escolas públicas e às comunitárias, confessionais ou filantrópicas.', 'Vão às públicas; as outras só em condições específicas (art. 213).'],
        ['A União se limita a organizar o sistema federal e financiar as instituições federais.', 'Também tem função redistributiva e supletiva (art. 211, § 1º).'],
      ], fonte: 'CF, arts. 206 a 213' },
    { ficha: 'leg-cf-educacao', origem: O(17), tipo: 'lacuna',
      enunciado: 'Pela Constituição, a pesquisa tecnológica deve voltar-se preponderantemente para',
      alts: [
        ['a solução dos problemas brasileiros e o desenvolvimento do sistema produtivo nacional e regional.', 'Art. 218, § 2º.'],
        ['a erradicação da pobreza e do analfabetismo.', 'Objetivos de outros dispositivos, não da pesquisa tecnológica.'],
        ['o desenvolvimento de técnicas para exploração dos recursos naturais.', 'Não é o texto do art. 218.'],
        ['a formação para o trabalho e o bem de todos.', 'Mistura finalidades da educação.'],
        ['o aprimoramento das técnicas agrícolas.', 'Restringe indevidamente a um setor.'],
      ], fonte: 'CF, art. 218' },
    { ficha: 'leg-ldb', origem: O(18), tipo: 'direta',
      enunciado: 'Pela LDB, a educação profissional técnica de nível médio',
      alts: [
        ['compõe a educação básica, combinando a formação geral do ensino médio com a preparação para profissões técnicas.', 'Arts. 36-A e seguintes.'],
        ['subsequente é destinada a quem não teve acesso ao ensino na idade própria.', 'Subsequente é para quem já concluiu o ensino médio.'],
        ['deve garantir ao educando o ingresso no ensino superior.', 'Não há essa garantia.'],
        ['integrada é para quem já cursa o ensino médio em outra instituição, com matrícula única.', 'Isso mistura integrada (mesma instituição, matrícula única) e concomitante.'],
        ['tem por finalidade estimular a criação cultural e o espírito científico.', 'Essa é finalidade da educação superior (art. 43).'],
      ], fonte: 'LDB, arts. 36-A a 36-D' },
    { ficha: 'leg-etica', origem: O(19), tipo: 'caso',
      enunciado: 'João, professor substituto contratado temporariamente, usou informação privilegiada obtida internamente para beneficiar um amigo em processo seletivo da instituição. Pelo Código de Ética (Decreto nº 1.171/1994),',
      alts: [
        ['João incorreu em vedação expressamente prevista.', 'Usar informação privilegiada em benefício de outrem é vedado (seção III, XV).'],
        ['a Comissão de Ética pode puni-lo com multa.', 'A pena da Comissão de Ética é a censura.'],
        ['João violou um dever fundamental taxativamente exigido.', 'É uma vedação, não um dever.'],
        ['o contrato temporário impede considerá-lo servidor para fins éticos.', 'O Código alcança quem presta serviço, mesmo temporário.'],
        ['a punição depende de prova de que João também se beneficiou.', 'Beneficiar outrem já basta.'],
      ], fonte: 'Decreto 1.171: vedações' },
    { ficha: 'leg-lgpd', origem: O(20), tipo: 'incorreta',
      enunciado: 'Sobre a LGPD (Lei nº 13.709/2018), assinale a alternativa INCORRETA.',
      alts: [
        ['Aplica-se a qualquer tratamento por pessoa natural ou jurídica, desde que tenha sede no Brasil.', 'Errada: aplica-se independentemente do país da sede, se o tratamento ocorrer no Brasil (art. 3º).'],
        ['Define tratamento como toda operação realizada com dados pessoais.', 'Correta (art. 5º, X).'],
        ['Tem como fundamento a inviolabilidade da intimidade, da honra e da imagem.', 'Correta (art. 2º, IV).'],
        ['Estabelece as hipóteses em que o tratamento pode ser realizado.', 'Correta (art. 7º).'],
        ['Prevê o princípio da prevenção, com medidas para evitar danos.', 'Correta (art. 6º, VIII).'],
      ], fonte: 'LGPD, arts. 2º a 7º' },
    { ficha: 'leg-8112-vacancia', origem: O(21), tipo: 'caso',
      enunciado: 'Um servidor efetivo federal pediu deslocamento para outra localidade por motivo de saúde, para tratamento mais eficaz. Pela Lei nº 8.112/1990, isso caracteriza',
      alts: [
        ['remoção.', 'Remoção a pedido por motivo de saúde (art. 36, III, b).'],
        ['transferência.', 'Foi declarada inconstitucional e revogada.'],
        ['redistribuição.', 'Redistribuição desloca o cargo, não o servidor.'],
        ['condução.', 'Não é forma de deslocamento na lei.'],
        ['reinvestidura.', 'Termo que não existe na Lei 8.112.'],
      ], fonte: 'Lei 8.112, art. 36' },
    { ficha: 'leg-if', origem: O(22), tipo: 'direta',
      enunciado: 'Conforme a Lei nº 11.892/2008, os Institutos Federais',
      alts: [
        ['ofertam educação profissional e tecnológica em todos os níveis e modalidades, com ênfase no desenvolvimento socioeconômico local, regional e nacional.', 'Art. 6º, I.'],
        ['fazem pesquisa aplicada, mas têm estrutura que impede programas de extensão.', 'A extensão é objetivo dos IFs.'],
        ['são impedidos de conceder bolsas de pesquisa a docentes e servidores.', 'A lei permite essas bolsas.'],
        ['têm reitoria com Reitor eleito diretamente e cinco Pró-Reitores.', 'O Reitor é nomeado após consulta à comunidade.'],
        ['têm natureza de empresa pública.', 'São autarquias.'],
      ], fonte: 'Lei 11.892, arts. 1º e 6º' },
    { ficha: 'leg-14133-mod', origem: O(23), tipo: 'caso',
      enunciado: 'O IF-MS quer contratar vigilância patrimonial desarmada e ronda motorizada, com menor preço como critério. Pela Lei nº 14.133/2021,',
      alts: [
        ['o pregão deverá ser adotado, por se tratar de serviço comum, admitindo o menor preço.', 'Pregão é obrigatório para bens e serviços comuns (art. 6º, XLI).'],
        ['a comissão pode criar uma modalidade nova pela especificidade do serviço.', 'É vedado criar modalidades ou combiná-las.'],
        ['o menor preço dispensa parâmetros mínimos de qualidade.', 'A qualidade mínima continua exigida.'],
        ['a licitação pode ter só divulgação, propostas, julgamento e homologação.', 'Habilitação e recursos são fases obrigatórias.'],
        ['a essencialidade do serviço justifica inexigibilidade.', 'Há competição possível: não é inexigível.'],
      ], fonte: 'Lei 14.133: pregão' },
    { ficha: 'leg-lai', origem: O(24), tipo: 'vf',
      enunciado: 'Pela LAI (Lei nº 12.527/2011), marque V ou F:\n( ) O acesso à informação inclui informação sobre administração do patrimônio público, uso de recursos públicos, licitações e contratos.\n( ) Pessoas jurídicas de direito privado, com ou sem vínculo com a Administração, devem observar a LAI.\n( ) Informação sigilosa é a submetida temporariamente a restrição por ser imprescindível à segurança da sociedade e do Estado.\n( ) Responde o agente que, por falta de cuidado, fornece informação incorreta, incompleta ou imprecisa.',
      alts: [
        ['V – F – V – F.', 'Só entidades privadas que recebem recursos públicos; e o ilícito exige fornecer "intencionalmente".'],
        ['F – V – F – V.', 'Inverte todas.'],
        ['F – F – V – V.', 'A primeira é verdadeira (art. 7º, VI).'],
        ['V – V – F – V.', 'A segunda e a quarta são falsas.'],
        ['F – V – V – F.', 'A primeira é verdadeira e a segunda, falsa.'],
      ], fonte: 'LAI, arts. 2º, 7º e 32' },
    { ficha: 'leg-improb-atos', origem: O(25), tipo: 'direta',
      enunciado: 'Pela Lei nº 8.429/1992, com as mudanças de 2021, assinale a alternativa correta.',
      alts: [
        ['Os atos contra os princípios exigem lesividade relevante ao bem jurídico e independem de dano ao erário ou enriquecimento ilícito.', 'Art. 11, §§ 4º e 5º.'],
        ['Basta a voluntariedade do agente para configurar improbidade.', 'Exige-se dolo específico (art. 1º, § 2º).'],
        ['As sanções por enriquecimento ilícito dispensam a responsabilização civil e penal.', 'As esferas são independentes.'],
        ['É vedado afastar o agente durante a ação, pela presunção de inocência.', 'O afastamento cautelar é possível (art. 20, § 1º).'],
        ['Os atos de improbidade também são puníveis por culpa.', 'Desde 2021, só por dolo.'],
      ], fonte: 'Lei 8.429, arts. 1º e 11' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
