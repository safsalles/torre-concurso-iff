// Questões reais: Instituto AOCP 2025, IF-MS, Professor EBTT (gabarito definitivo; Legislação, questões 1 a 10, comum a todas as áreas).
// Ficaram de fora: 2 (PNE de 2014, fora do edital), 7 (PDI do IF-MS) e 8 (Lei 12.772, fora do edital).
// Formato em js/juntar.js. A primeira alternativa é a certa.
(function (raiz) {
  const O = (n) => `AOCP 2025 · IF-MS · Professor EBTT · questão ${n}`;
  const REAIS = [
    { ficha: 'leg-ldb', origem: O(1), tipo: 'caso',
      enunciado: 'José cursa o ensino médio no colégio Alfa e quer se inscrever num curso técnico de nível médio oferecido por outra instituição. De acordo com a LDB, assinale a alternativa correta.',
      alts: [
        ['José poderá se inscrever no curso técnico em outra instituição desde que os horários sejam compatíveis, efetuando matrículas distintas e aproveitando as oportunidades educacionais disponíveis.', 'Art. 36-C, II, b: forma concomitante, em instituições distintas, com matrículas distintas.'],
        ['José não poderá se inscrever, pois a LDB exige que ensino médio e educação profissional sejam cursados na mesma instituição.', 'Mesma instituição é só uma das hipóteses da concomitância (art. 36-C, II, a).'],
        ['José poderá cursar em instituição distinta se obtiver autorização do Conselho Nacional de Educação e houver compatibilidade de horários.', 'A lei não exige autorização do CNE.'],
        ['José poderá cursar em instituições diferentes só se houver convênio formal entre elas.', 'Convênio é a hipótese da concomitância intercomplementar (art. 36-C, II, c), não condição geral.'],
        ['José só poderá se inscrever depois de concluir o ensino médio.', 'Isso é a forma subsequente; a concomitante é permitida.'],
      ], fonte: 'LDB, art. 36-C' },
    { ficha: 'leg-cf41', origem: O(3), tipo: 'caso',
      enunciado: 'Um servidor da administração direta deseja exercer mandato eletivo. Considerando a Constituição Federal, assinale a alternativa correta.',
      alts: [
        ['Se investido no mandato de Vereador e não havendo compatibilidade de horários, será afastado do cargo, sendo-lhe facultado optar pela remuneração.', 'Art. 38, III: sem compatibilidade, aplica-se a regra do Prefeito (afastamento com opção).'],
        ['Tratando-se de mandato distrital, havendo disponibilidade de horários, continuará no cargo e será remunerado pelos dois.', 'Mandato distrital afasta o servidor (art. 38, I).'],
        ['Se investido no mandato de Prefeito, havendo compatibilidade de horários, acumulará as vantagens do cargo e a remuneração do mandato.', 'Prefeito é sempre afastado, com opção pela remuneração (art. 38, II).'],
        ['Tratando-se de mandato estadual, continuará no cargo, recebendo as duas remunerações.', 'Mandato estadual afasta o servidor.'],
        ['Tratando-se de mandato federal, será afastado, sendo-lhe facultado optar pela remuneração.', 'No federal o afastamento ocorre sem direito de opção (art. 38, I).'],
      ], fonte: 'CF, art. 38' },
    { ficha: 'leg-8112-prescricao', origem: O(4), tipo: 'direta',
      enunciado: 'A respeito das penalidades disciplinares da Lei nº 8.112/1990, assinale a alternativa correta.',
      alts: [
        ['As penalidades de advertência e de suspensão terão seus registros cancelados após 3 e 5 anos de efetivo exercício, respectivamente, se o servidor não praticar nova infração nesse período.', 'Art. 131, literal.'],
        ['Na aplicação das penalidades, não podem ser considerados os antecedentes funcionais.', 'Art. 128: os antecedentes funcionais são considerados.'],
        ['A suspensão é aplicada na reincidência de faltas punidas com advertência e não pode exceder 60 dias.', 'O limite da suspensão é de 90 dias (art. 130).'],
        ['A demissão cabe, entre outras hipóteses, em insubordinação em serviço, corrupção, inassiduidade habitual e ofensa física ou verbal.', 'O art. 132 exige insubordinação grave e fala só em ofensa física.'],
        ['Não poderá retornar ao serviço público federal o servidor demitido por incontinência pública e conduta escandalosa.', 'Incontinência pública não estava entre os casos do art. 137, parágrafo único (que o STF ainda julgou inconstitucional na ADI 2975).'],
      ], fonte: 'Lei 8.112/1990, arts. 128 a 132' },
    { ficha: 'leg-improb-atos', origem: O(5), tipo: 'direta',
      enunciado: 'Quanto à representação à autoridade administrativa para investigar ato de improbidade, conforme a Lei nº 8.429/1992, é correto afirmar que',
      alts: [
        ['qualquer pessoa poderá representar à autoridade administrativa competente para que seja instaurada investigação destinada a apurar a prática de ato de improbidade.', 'Art. 14, caput.'],
        ['a representação poderá ser oral, desde que gravada em vídeo.', 'Art. 14, § 1º: escrita ou reduzida a termo e assinada.'],
        ['a comissão processante dará conhecimento ao Tribunal de Ética.', 'Art. 15: ao Ministério Público e ao Tribunal ou Conselho de Contas.'],
        ['a representação deverá detalhar os fatos, sem indicação da autoria, especificando todas as provas a produzir.', 'Deve informar a autoria e as provas de que o representante tenha conhecimento.'],
        ['a rejeição da representação pela autoridade obsta a representação ao Ministério Público.', 'Art. 14, § 2º: a rejeição não impede a representação ao MP.'],
      ], fonte: 'Lei 8.429/1992, arts. 14 e 15' },
    { ficha: 'leg-etica', origem: O(6), tipo: 'pegadinha',
      enunciado: 'Pelo Decreto nº 1.171/1994, julgue: ( ) O servidor deve respeitar a hierarquia, porém sem temor de representar contra comprometimento indevido da estrutura do Poder Estatal. ( ) Deve comunicar imediatamente aos superiores todo ato ou fato contrário ao interesse público, exigindo as providências cabíveis. ( ) Deve participar dos movimentos e estudos relacionados à melhoria de suas funções, visando ao bem comum. ( ) Em situações excepcionais, poderá deixar de utilizar os avanços técnicos e científicos ao seu alcance. A sequência correta é',
      alts: [
        ['V – V – V – F.', 'Os três primeiros são deveres (item XIV); deixar de usar avanços técnicos é vedado (item XV), sem exceção.'],
        ['V – F – F – F.', 'Comunicar atos contrários ao interesse público e participar de estudos são deveres.'],
        ['F – V – V – F.', 'Respeitar a hierarquia sem temor de representar é dever expresso.'],
        ['F – V – F – V.', 'A 4ª é vedação, não faculdade.'],
        ['V – F – V – V.', 'A 2ª é verdadeira e a 4ª é falsa.'],
      ], fonte: 'Decreto 1.171/1994, itens XIV e XV' },
    { ficha: 'leg-if', origem: O(9), tipo: 'incorreta',
      enunciado: 'Com base na Lei nº 11.892/2008, assinale a alternativa INCORRETA.',
      alts: [
        ['Cada Instituto Federal é organizado em estrutura multicampi, com proposta orçamentária semestral identificada para cada campus e a reitoria.', 'Errada: o art. 9º fala em proposta orçamentária anual.'],
        ['Os Institutos Federais exercerão o papel de instituições acreditadoras e certificadoras de competências profissionais.', 'Certa: art. 2º, § 2º.'],
        ['Têm por finalidade promover a integração e a verticalização da educação básica à profissional e à superior, otimizando infraestrutura, pessoal e gestão.', 'Certa: art. 6º, III.'],
        ['A administração terá como órgãos superiores o Colégio de Dirigentes e o Conselho Superior.', 'Certa: art. 10.'],
        ['Para candidatar-se a Reitor, o docente deve ter no mínimo 5 anos de efetivo exercício em instituição federal de educação profissional e tecnológica.', 'Certa: art. 12, § 1º, I.'],
      ], fonte: 'Lei 11.892/2008, arts. 2º, 6º, 9º, 10 e 12' },
    { ficha: 'leg-acess', origem: O(10), tipo: 'direta',
      enunciado: 'Considerando o Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015), assinale a alternativa correta.',
      alts: [
        ['Nos processos seletivos de ensino superior e de educação profissional e tecnológica, públicas e privadas, deverá ser garantida a tradução completa do edital e de suas retificações em Libras.', 'Art. 30, VII.'],
        ['Os critérios de correção de provas escritas devem considerar a "coletividade linguística" das pessoas com deficiência.', 'Art. 30, VI: singularidade linguística, não coletividade.'],
        ['Os intérpretes de Libras que atuam na graduação e pós-graduação devem ter, no mínimo, nível médio.', 'Art. 28, § 2º, II: nível superior nesse caso.'],
        ['O atendimento prioritário não se estende ao acompanhante ou atendente pessoal.', 'Art. 9º, § 1º: estende-se ao acompanhante.'],
        ['A pesquisa com pessoa tutelada ou curatelada deve ser feita mesmo sem indícios de benefício direto e havendo alternativa comparável.', 'Art. 12, § 2º: só em caráter excepcional, com benefício direto e sem alternativa.'],
      ], fonte: 'Lei 13.146/2015, arts. 9º, 12, 28 e 30' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
