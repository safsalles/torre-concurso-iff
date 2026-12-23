// Questões reais: Instituto AOCP 2025, SANESUL, Assistente Administrativo (gabarito definitivo).
// Só as de Português que se resolvem sem o texto-base; as de saneamento ficam fora do edital do IFF.
(function (raiz) {
  const O = (n, extra = '') => `AOCP 2025 · SANESUL · Assistente Administrativo · questão ${n}${extra}`;
  const REAIS = [
    { ficha: 'por-acentuacao', origem: O(12), tipo: 'direta',
      enunciado: 'Em relação às regras de acentuação gráfica, é correto afirmar que',
      alts: [
        ['as palavras "básico" e "periféricas" são proparoxítonas.', 'BÁ-si-co e pe-ri-FÉ-ri-cas: tônica na antepenúltima. Toda proparoxítona leva acento.'],
        ['as palavras "áreas", "cenário" e "país" são acentuadas pela mesma regra.', '"Áreas" e "cenário" são paroxítonas terminadas em ditongo; "país" leva acento pelo hiato (i tônico).'],
        ['as palavras "público" e "climáticos" têm acento diferencial.', 'São proparoxítonas. Acento diferencial é o de pôde/pode, pôr/por.'],
        ['a palavra "físicos" é acentuada por conter hiato.', 'É acentuada por ser proparoxítona.'],
        ['a palavra "elevatórias" é acentuada por ser oxítona.', 'É paroxítona terminada em ditongo (e-le-va-TÓ-rias).'],
      ], fonte: 'Acentuação gráfica: proparoxítonas, paroxítonas em ditongo e hiatos' },
    { ficha: 'por-tipologia', origem: O(16), tipo: 'direta',
      enunciado: 'Assinale a alternativa que apresenta uma frase com sentido injuntivo.',
      alts: [
        ['"Entenda quais os principais impactos: Mananciais e Sistemas de Água [...]."', '"Entenda" é imperativo: o texto orienta ou manda o leitor fazer algo. Isso é injunção.'],
        ['"[...] a previsão para o período de 13 a 20 de janeiro aponta chuvas em quase todo o país."', 'Informa uma previsão: sentido expositivo.'],
        ['"Danos físicos às estruturas e impedimento do transporte de água: [...]."', 'Frase nominal que anuncia um tópico, sem ordem ao leitor.'],
        ['"[...] tempestades podem gerar interrupções, afetando o funcionamento das ETAs."', 'Expõe uma possibilidade, sem instruir o leitor.'],
        ['"[...] fenômenos como o El Niño influenciando diretamente o tempo e o clima no país."', 'Explica uma relação de causa, sem verbo no imperativo.'],
      ], fonte: 'Tipologia textual: texto injuntivo (instruções, ordens, verbos no imperativo)' },
    { ficha: 'por-que-se', origem: O(17), tipo: 'direta',
      enunciado: 'Assinale a alternativa em que o "que" pertence à mesma classe gramatical do "que" em "o boletim agroclimático divulgado pelo INMET destaca que a interação [...]".',
      alts: [
        ['O boletim do INMET indica que a previsão é de chuvas fortes.', 'Nos dois casos o "que" é conjunção integrante: abre oração que completa o verbo (destaca o quê? indica o quê?).'],
        ['A cidade precisa de medidas que melhorem a infraestrutura de saneamento.', 'Pronome relativo: retoma "medidas" (as quais).'],
        ['O impacto das tempestades é maior do que o esperado.', 'Conjunção comparativa (maior do que).'],
        ['As mudanças climáticas podem afetar a qualidade da água, que já é preocupante.', 'Pronome relativo: retoma "a qualidade da água".'],
        ['Não entendi por que a situação piorou tão rapidamente.', '"Por que" separado aqui é advérbio interrogativo (por qual motivo), em pergunta indireta.'],
      ], fonte: 'Funções do "que": conjunção integrante, pronome relativo e conjunção comparativa' },
    { ficha: 'por-formacao', origem: O(19), tipo: 'direta',
      enunciado: 'Na palavra "desigualdades", o prefixo "des-" tem o mesmo valor semântico que em',
      alts: [
        ['desleal.', 'Em desigual e desleal, "des-" indica negação: não igual, não leal.'],
        ['descontaminação.', 'Aqui "des-" indica ação contrária, desfazer: tirar a contaminação.'],
        ['desativação.', 'Indica reverter uma ação: deixar de estar ativo.'],
        ['desdobrar.', 'Indica separação, abrir o que estava dobrado.'],
        ['descida.', 'Em "descer" o "des-" não é prefixo produtivo de negação; vem do latim "descendere".'],
      ], fonte: 'Formação de palavras: prefixo des- (negação, ação contrária, separação)' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
