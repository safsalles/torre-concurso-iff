// Questões reais: Instituto AOCP 2023, IFMA, Técnico em Assuntos Educacionais (prova tipo 1).
// Só a parte de Legislação, comum aos cargos do IFF; as de pedagogia ficam de fora do edital 53/2026.
(function (raiz) {
  const O = (n, extra = '') => `AOCP 2023 · IFMA · Técnico em Assuntos Educacionais · questão ${n}${extra}`;
  const REAIS = [
    { ficha: 'leg-cf-educacao', origem: O(21), tipo: 'incorreta',
      enunciado: 'Em relação à cultura, assinale a alternativa INCORRETA de acordo com a Constituição Federal de 1988.',
      alts: [
        ['O Estado deve proteger as manifestações das culturas populares, indígenas e afro-brasileiras, sem incluir as de outros grupos participantes do processo civilizatório nacional.', 'É a falsa: o art. 215, § 1º, inclui também "as das de outros grupos participantes do processo civilizatório nacional".'],
        ['A diversidade das expressões culturais é um dos princípios que regem o Sistema Nacional de Cultura.', 'Verdadeira: art. 216-A, § 1º, I.'],
        ['O Estado deve garantir a todos o pleno exercício dos direitos culturais e acesso às fontes da cultura nacional.', 'Verdadeira: primeira parte do art. 215, caput.'],
        ['As formas de expressão e os modos de criar, fazer e viver dos diferentes grupos formadores da sociedade brasileira constituem patrimônio cultural brasileiro.', 'Verdadeira: art. 216, I e II.'],
        ['O Estado deve apoiar e incentivar a valorização e a difusão das manifestações culturais.', 'Verdadeira: parte final do art. 215, caput (apoiará e incentivará).'],
      ], trecho: 'Art. 215. O Estado garantirá a todos o pleno exercício dos direitos culturais e acesso às fontes da cultura nacional, e apoiará e incentivará a valorização e a difusão das manifestações culturais. § 1º O Estado protegerá as manifestações das culturas populares, indígenas e afro-brasileiras, e das de outros grupos participantes do processo civilizatório nacional.', fonte: 'CF/88, arts. 215, 216 e 216-A' },
    { ficha: 'leg-cf-educacao', origem: O(22), tipo: 'direta',
      enunciado: 'De acordo com a Constituição Federal de 1988, é dever do Estado fomentar práticas desportivas formais e não formais, como direito de cada um, observado(a)',
      alts: [
        ['a proteção e o incentivo às manifestações desportivas de criação nacional.', 'É o art. 217, IV.'],
        ['o tratamento indistinto para o desporto profissional e o não profissional.', 'O inciso III manda dar tratamento diferenciado aos dois.'],
        ['a submissão das entidades desportivas dirigentes e associações, quanto à sua organização e funcionamento.', 'É o contrário: elas têm autonomia de organização e funcionamento (inciso I).'],
        ['a destinação de recursos públicos à promoção prioritária do desporto de alto rendimento e, em casos específicos, à do desporto educacional.', 'Inverte a regra: prioridade é o educacional; o de alto rendimento, só em casos específicos (inciso II).'],
        ['a progressiva universalização do desporto de alto rendimento.', 'A Constituição não fala nisso. "Progressiva universalização" aparece na educação, para o ensino médio gratuito (art. 208, II).'],
      ], trecho: 'Art. 217. É dever do Estado fomentar práticas desportivas formais e não-formais, como direito de cada um, observados: I - a autonomia das entidades desportivas dirigentes e associações, quanto a sua organização e funcionamento; II - a destinação de recursos públicos para a promoção prioritária do desporto educacional e, em casos específicos, para a do desporto de alto rendimento; III - o tratamento diferenciado para o desporto profissional e o não-profissional; IV - a proteção e o incentivo às manifestações desportivas de criação nacional.', fonte: 'CF/88, art. 217' },
    { ficha: 'leg-8112-prescricao', origem: O(23), tipo: 'direta',
      enunciado: 'Sobre o regime disciplinar dos servidores públicos civis da União, assinale a alternativa correta em conformidade com a Lei nº 8.112/1990.',
      alts: [
        ['Quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão, a ação disciplinar prescreve em 5 anos, contados da data em que o fato se tornou conhecido.', 'É o art. 142, I e § 1º.'],
        ['A responsabilidade civil do servidor decorre de ato comissivo, desde que praticado culposamente, que resulte prejuízo ao erário ou a terceiros.', 'O art. 122 fala em ato omissivo ou comissivo, doloso ou culposo.'],
        ['Advertência, suspensão, demissão, cassação de aposentadoria e reparação do dano são penalidades disciplinares.', 'Reparação do dano não é penalidade disciplinar. A lista do art. 127 inclui destituição de cargo em comissão e de função comissionada.'],
        ['O servidor pode manter sob sua chefia imediata, em cargo ou função de confiança, cônjuge, companheiro ou parente até o segundo grau civil.', 'É proibido (art. 117, VIII).'],
        ['A ausência intencional por até 30 dias consecutivos configura inassiduidade habitual, e a falta injustificada por mais de 30 dias interpolados em 12 meses configura abandono de cargo.', 'Troca os conceitos e os números: abandono é ausência por mais de 30 dias consecutivos; inassiduidade, 60 dias interpolados em 12 meses (arts. 138 e 139).'],
      ], trecho: 'Art. 142. A ação disciplinar prescreverá: I - em 5 (cinco) anos, quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; II - em 2 (dois) anos, quanto à suspensão; III - em 180 (cento e oitenta) dias, quanto à advertência. § 1º O prazo de prescrição começa a correr da data em que o fato se tornou conhecido.', fonte: 'Lei 8.112/1990, arts. 117, 122, 127, 138, 139 e 142' },
    { ficha: 'leg-etica', origem: O(24), tipo: 'direta',
      enunciado: 'De acordo com o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto nº 1.171/1994), assinale a alternativa correta.',
      alts: [
        ['O elemento ético exige que a conduta do servidor seja baseada principalmente na decisão entre o honesto e o desonesto.', 'Inciso II: além do legal e do ilegal, do justo e do injusto, decidir "principalmente entre o honesto e o desonesto".'],
        ['A Comissão de Ética pode aplicar a pena de advertência ao servidor faltoso.', 'A única pena que a Comissão de Ética aplica é a censura (inciso XXII).'],
        ['Para fins de apuração do comprometimento ético, servidor público é quem presta serviços ao Estado, desde que mediante retribuição financeira.', 'O inciso XXIV diz "ainda que transitoriamente ou sem retribuição financeira".'],
        ['O dever de respeito à hierarquia exige temor de representar contra atos de superiores que comprometam indevidamente a estrutura do Poder Estatal.', 'O Código diz "sem nenhum temor de representar" (XIV, "h").'],
        ['O servidor pode permitir que simpatias, antipatias, caprichos ou interesses pessoais interfiram no trato com o público e com os colegas.', 'É vedado (XV, "f").'],
      ], trecho: 'XXII - A pena aplicável ao servidor público pela Comissão de Ética é a de censura. XXIV - Para fins de apuração do comprometimento ético, entende-se por servidor público todo aquele que, por força de lei, contrato ou de qualquer ato jurídico, preste serviços de natureza permanente, temporária ou excepcional, ainda que sem retribuição financeira.', fonte: 'Decreto 1.171/1994, Anexo, incisos II, XIV, XV, XXII e XXIV' },
    { ficha: 'leg-if', origem: O(25), tipo: 'direta',
      enunciado: 'De acordo com a Lei nº 11.892/2008, que instituiu a Rede Federal de Educação Profissional, Científica e Tecnológica, assinale a alternativa correta.',
      alts: [
        ['O Instituto Federal do Maranhão tem natureza jurídica de autarquia e detém autonomia administrativa, patrimonial, financeira, didático-pedagógica e disciplinar.', 'É o art. 1º, parágrafo único, que vale para todos os IFs.'],
        ['Os Institutos Federais têm natureza jurídica de fundação pública e configuram-se como universidades especializadas.', 'São autarquias, e a lei não os chama de universidades.'],
        ['Os Institutos Federais, as Universidades Federais e o Colégio Pedro II integram a Rede Federal.', 'As universidades federais não integram a Rede: ela tem IFs, UTFPR, CEFETs, escolas técnicas vinculadas às universidades e o Colégio Pedro II (art. 1º).'],
        ['A Universidade Federal do Maranhão é instituição de educação superior, básica e profissional, pluricurricular e multicampi, especializada em educação profissional e tecnológica.', 'Essa é a definição dos Institutos Federais (art. 2º), não de uma universidade.'],
        ['O Colégio Pedro II é instituição especializada na oferta de educação básica, profissional e tecnológica nas diferentes modalidades de ensino.', 'Pela Lei 12.677/2012, o Colégio Pedro II é especializado em educação básica e licenciaturas.'],
      ], trecho: 'Art. 1º, parágrafo único. As instituições mencionadas nos incisos I, II, III e V do caput possuem natureza jurídica de autarquia, detentoras de autonomia administrativa, patrimonial, financeira, didático-pedagógica e disciplinar.', fonte: 'Lei 11.892/2008, arts. 1º e 2º' },
    { ficha: 'leg-pcctae', origem: O(26), tipo: 'direta',
      enunciado: 'Sobre o Plano de Carreira dos Cargos Técnico-Administrativos em Educação (Lei nº 11.091/2005), assinale a alternativa correta.',
      alts: [
        ['O desenvolvimento do servidor na carreira ocorre por progressão por capacitação profissional ou por progressão por mérito profissional.', 'É o art. 10.'],
        ['Plano de carreira é o conjunto de cargos de mesma hierarquia, classificados pelo requisito de escolaridade, responsabilidade, conhecimentos e outros fatores.', 'Essa é a definição de nível de classificação (art. 5º, II).'],
        ['O plano está estruturado em 4 níveis de classificação, com 5 níveis de capacitação cada.', 'Inverte os números: são 5 níveis de classificação (A a E), com 4 níveis de capacitação cada.'],
        ['Progressão por mérito é a mudança de padrão de vencimento decorrente de certificação em programa de capacitação, com interstício de 18 meses.', 'Essa é a progressão por capacitação. A por mérito vem da avaliação de desempenho, a cada 18 meses.'],
        ['O ingresso nos cargos ocorre no nível de capacitação compatível com a titulação do servidor.', 'O ingresso é no padrão inicial do primeiro nível de capacitação do nível de classificação (art. 9º). A titulação gera incentivo, não ingresso em nível maior.'],
      ], trecho: 'Art. 10. O desenvolvimento do servidor em cada cargo dar-se-á, exclusivamente, pela mudança de nível de capacitação e de padrão de vencimento mediante, respectivamente, progressão por capacitação profissional ou progressão por mérito profissional.', fonte: 'Lei 11.091/2005, arts. 5º, 9º e 10' },
    { ficha: 'leg-14133-mod', origem: O(27), tipo: 'direta',
      enunciado: 'De acordo com a Lei nº 14.133/2021, qual é a modalidade de licitação para contratação de bens e serviços especiais e de obras e serviços comuns e especiais de engenharia, cujo critério de julgamento pode ser menor preço, melhor técnica ou conteúdo artístico, técnica e preço, maior retorno econômico ou maior desconto?',
      alts: [
        ['Concorrência.', 'É a definição do art. 6º, XXXVIII.'],
        ['Concurso.', 'Concurso escolhe trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor.'],
        ['Leilão.', 'Leilão é para alienar bens, pelo maior lance.'],
        ['Pregão.', 'Pregão é para bens e serviços comuns, por menor preço ou maior desconto.'],
        ['Diálogo competitivo.', 'É para contratações complexas, com diálogo prévio com licitantes selecionados.'],
      ], trecho: 'XXXVIII - concorrência: modalidade de licitação para contratação de bens e serviços especiais e de obras e serviços comuns e especiais de engenharia, cujo critério de julgamento poderá ser: a) menor preço; b) melhor técnica ou conteúdo artístico; c) técnica e preço; d) maior retorno econômico; e) maior desconto.', fonte: 'Lei 14.133/2021, art. 6º, XXXVIII a XLII' },
    { ficha: 'leg-improb-atos', origem: O(28), tipo: 'direta',
      enunciado: 'Conforme a Lei nº 8.429/1992, alterada pela Lei nº 14.230/2021, constitui ato de improbidade que importa enriquecimento ilícito',
      alts: [
        ['receber, para si ou para outrem, dinheiro, bem ou qualquer vantagem econômica a título de comissão, percentagem, gratificação ou presente de quem tenha interesse que possa ser atingido por ação ou omissão do agente público.', 'É o art. 9º, I: o agente recebe a vantagem.'],
        ['permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado.', 'É lesão ao erário (art. 10, V).'],
        ['frustrar a licitude de processo licitatório ou dispensá-lo indevidamente, acarretando perda patrimonial efetiva.', 'É lesão ao erário (art. 10, VIII).'],
        ['negar publicidade aos atos oficiais, exceto nas hipóteses de sigilo previstas em lei.', 'Atenta contra os princípios (art. 11, IV).'],
        ['revelar fato que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada.', 'Atenta contra os princípios (art. 11, III).'],
      ], trecho: 'Art. 9º Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, mandato, função, emprego ou atividade nas entidades. I - receber, para si ou para outrem, dinheiro, bem móvel ou imóvel, ou qualquer outra vantagem econômica, direta ou indireta, a título de comissão, percentagem, gratificação ou presente de quem tenha interesse, direto ou indireto.', fonte: 'Lei 8.429/1992, arts. 9º, 10 e 11' },
    { ficha: 'leg-lai', origem: O(29), tipo: 'direta',
      enunciado: 'De acordo com a Lei nº 12.527/2011, que regula o direito de acesso à informação, assinale a alternativa correta.',
      alts: [
        ['O serviço de busca e fornecimento da informação é gratuito, mas pode ser cobrado exclusivamente o valor necessário ao ressarcimento dos custos dos serviços e materiais, quando houver reprodução de documentos.', 'É o art. 12.'],
        ['Informação é a unidade de registro dos dados.', 'Unidade de registro de informações é a definição de documento (art. 4º, II).'],
        ['O acesso à informação será franqueado independentemente de procedimentos objetivos e ágeis.', 'O art. 5º diz o contrário: "mediante procedimentos objetivos e ágeis".'],
        ['Os órgãos estão dispensados de viabilizar o envio de pedidos de acesso por seus sítios oficiais na internet.', 'Devem viabilizar essa alternativa (art. 10, § 2º).'],
        ['O direito de acesso exclui informações sobre a implementação, o acompanhamento e os resultados dos programas e ações dos órgãos.', 'Esse direito está expressamente incluído (art. 7º, VII, "a").'],
      ], trecho: 'Art. 12. O serviço de busca e de fornecimento de informação é gratuito, ressalvada a cobrança do valor referente ao custo dos serviços e dos materiais utilizados, quando o serviço de busca e de fornecimento da informação exigir reprodução de documentos pelo órgão ou pela entidade pública consultada.', fonte: 'Lei 12.527/2011, arts. 4º, 5º, 7º, 10 e 12' },
    { ficha: 'leg-lgpd', origem: O(30), tipo: 'direta',
      enunciado: 'Sobre a Lei nº 13.709/2018 (LGPD), assinale a alternativa correta.',
      alts: [
        ['Tratamento é toda operação realizada com dados pessoais, como coleta, produção, recepção, classificação, utilização, acesso, reprodução, transmissão, armazenamento, eliminação, transferência, difusão ou extração.', 'É a definição do art. 5º, X.'],
        ['Dispõe sobre o tratamento de dados pessoais, excluído o tratamento realizado nos meios digitais.', 'Inclui os meios digitais (art. 1º).'],
        ['Considera anonimizado o dado sobre origem racial, convicção religiosa, opinião política ou filiação a sindicato.', 'Esses são dados pessoais sensíveis (art. 5º, II). Anonimizado é o dado que não permite identificar o titular.'],
        ['Tem como objetivo primordial proteger o desenvolvimento econômico e tecnológico e a inovação.', 'Isso é fundamento. O objetivo é proteger liberdade, privacidade e livre desenvolvimento da personalidade.'],
        ['Dispõe sobre o tratamento de dados pessoais, ressalvadas as operações realizadas por pessoa jurídica de direito público.', 'A lei vale também para o poder público (art. 1º e arts. 23 a 32).'],
      ], trecho: 'X - tratamento: toda operação realizada com dados pessoais, como as que se referem a coleta, produção, recepção, classificação, utilização, acesso, reprodução, transmissão, distribuição, processamento, arquivamento, armazenamento, eliminação, avaliação ou controle da informação, modificação, comunicação, transferência, difusão ou extração.', fonte: 'Lei 13.709/2018, arts. 1º e 5º' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
