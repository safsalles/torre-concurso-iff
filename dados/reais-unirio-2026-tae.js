// Questões reais: Instituto AOCP 2026, UNIRIO, Técnico em Assuntos Educacionais (gabarito definitivo).
// Só a Legislação: o Português depende de destaques que o PDF perdeu, e o resto está fora do nosso edital. A primeira alternativa é a certa.
(function (raiz) {
  const O = (n) => `AOCP 2026 · UNIRIO · Técnico em Assuntos Educacionais · questão ${n}`;
  const REAIS = [
    { ficha: 'leg-8112-deveres', origem: O(31), tipo: 'caso',
      enunciado: 'Uma servidora federal recebeu auxílio-moradia de julho a dezembro e viu que os valores não foram incorporados ao vencimento. Pela Lei nº 8.112/1990,',
      alts: [
        ['por ser indenização, o auxílio-moradia não se incorpora ao vencimento ou provento.', 'Art. 49, § 1º, e art. 51, IV.'],
        ['é gratificação e deve ser incorporado.', 'É indenização, não gratificação.'],
        ['é adicional e deve ser incorporado.', 'Também não é adicional.'],
        ['é gratificação quando pago por prazo indeterminado, por isso não se incorpora.', 'A natureza não muda com o prazo.'],
        ['é ajuda de custo e deve ser incorporado.', 'Ajuda de custo é outra indenização, e nenhuma se incorpora.'],
      ], fonte: 'Lei 8.112, arts. 49 e 51' },
    { ficha: 'leg-improb-atos', origem: O(32), tipo: 'assertivas',
      enunciado: 'Analise as práticas dolosas:\nI. Revelar fato que deva permanecer em segredo, propiciando benefício por informação privilegiada.\nII. Celebrar contrato de rateio de consórcio público sem prévia dotação orçamentária.\nIII. Frustrar, em ofensa à imparcialidade, o caráter concorrencial de concurso, chamamento ou licitação.\nIV. Revelar a terceiro, antes da divulgação oficial, medida capaz de afetar preços.\nV. Frustrar a licitude de licitação ou dispensá-la indevidamente, com perda patrimonial efetiva.\nNa Lei nº 8.429/1992, atentam contra os princípios da Administração:',
      alts: [
        ['apenas I, III e IV.', 'Art. 11, III, V e VII; II e V causam dano ao erário (art. 10).'],
        ['apenas II, IV e V.', 'II e V estão no art. 10 (dano ao erário).'],
        ['apenas I, II e III.', 'O II é dano ao erário.'],
        ['apenas III, IV e V.', 'O V exige perda patrimonial: é art. 10.'],
        ['apenas I, II e IV.', 'Troca o III pelo II.'],
      ], fonte: 'Lei 8.429, arts. 10 e 11' },
    { ficha: 'leg-lgpd', origem: O(33), tipo: 'direta',
      enunciado: 'Pela LGPD (Lei nº 13.709/2018), assinale a alternativa correta.',
      alts: [
        ['O operador realiza o tratamento segundo as instruções do controlador, que verifica a observância delas e das normas.', 'Art. 39.'],
        ['Controlador e operador não precisam registrar as operações de tratamento.', 'Devem manter registro (art. 37).'],
        ['A ANPD pode exigir relatório de impacto, exceto de dados sensíveis.', 'Inclui dados sensíveis (art. 38).'],
        ['Só o controlador repara danos; o operador nunca responde.', 'O operador responde solidariamente em certos casos (art. 42).'],
        ['A transferência internacional de dados é vedada.', 'É permitida nas hipóteses do art. 33.'],
      ], fonte: 'LGPD, arts. 37 a 42' },
    { ficha: 'leg-cf5', origem: O(34), tipo: 'direta',
      enunciado: 'Sobre os direitos e deveres individuais e coletivos da Constituição, assinale a alternativa correta.',
      alts: [
        ['O preso tem direito à identificação dos responsáveis por sua prisão ou interrogatório policial.', 'Art. 5º, LXIV.'],
        ['É livre a manifestação do pensamento, protegido o anonimato.', 'O anonimato é vedado (art. 5º, IV).'],
        ['Associações podem ser dissolvidas por decisão administrativa de última instância.', 'Só por decisão judicial; a dissolução exige trânsito em julgado.'],
        ['Em perigo, a autoridade pode usar propriedade particular com indenização prévia.', 'A indenização é ulterior, se houver dano (art. 5º, XXV).'],
        ['A pena é cumprida em estabelecimento escolhido pelo apenado.', 'Depende da natureza do delito, idade e sexo (art. 5º, XLVIII).'],
      ], fonte: 'CF, art. 5º' },
    { ficha: 'leg-improb-sancoes', origem: O(35), tipo: 'caso',
      enunciado: 'Um ato de improbidade ocorreu em junho de 2018, e em dezembro de 2025 o processo administrativo de apuração ainda não terminou. Pela Lei nº 8.429/1992, quanto à prescrição,',
      alts: [
        ['o processo administrativo suspende o prazo prescricional por, no máximo, 180 dias corridos.', 'Art. 23, § 1º.'],
        ['enquanto houver processo administrativo, o prazo não corre.', 'A suspensão é limitada a 180 dias.'],
        ['não há prescrição para atos de 2018.', 'Há prescrição.'],
        ['o prazo é de 5 anos do fato.', 'Desde 2021 o prazo é de 8 anos (art. 23).'],
        ['o processo interrompe o prazo, que recomeça ao seu fim.', 'É suspensão, não interrupção.'],
      ], fonte: 'Lei 8.429, art. 23' },
    { ficha: 'leg-9784', origem: O(36), tipo: 'caso',
      enunciado: 'Roberto foi cientificado de sanção pecuniária em 11/08 e recorreu em 26/08, pedindo efeito suspensivo. A autoridade não reconsiderou e remeteu ao superior. Uma associação pediu para juntar razões recursais alegando direitos coletivos. Pela Lei nº 9.784/1999,',
      alts: [
        ['a autoridade superior pode confirmar, modificar, anular ou revogar a decisão; se puder agravar a situação de Roberto, ele deve ser antes cientificado para alegar.', 'Art. 64, parágrafo único.'],
        ['o recurso é tempestivo, pois o prazo é de 15 dias.', 'O prazo é de 10 dias (art. 59); 26/08 já passou.'],
        ['a associação não tem legitimidade, só o titular do direito.', 'Associações podem recorrer quanto a direitos difusos ou coletivos (art. 58, IV).'],
        ['a lei proíbe efeito suspensivo em qualquer caso.', 'Pode ser dado se houver prejuízo de difícil reparação (art. 61).'],
        ['sendo intempestivo, a Administração não pode revisar o ato de ofício.', 'O recurso fora do prazo não impede a revisão de ofício (art. 63, § 2º).'],
      ], fonte: 'Lei 9.784, arts. 58 a 64' },
    { ficha: 'leg-cf41', origem: O(37), tipo: 'direta',
      enunciado: 'Pela Constituição, o servidor estável só perderá o cargo:',
      alts: [
        ['por sentença judicial transitada em julgado; por avaliação periódica de desempenho, na forma de lei complementar, com ampla defesa; ou por processo administrativo com ampla defesa.', 'Art. 41, § 1º.'],
        ['por processo disciplinar, por notificação extrajudicial sem resposta ou por sentença transitada em julgado.', 'Notificação extrajudicial não é hipótese.'],
        ['por sentença transitada, por decisão colegiada administrativa ou ao fim de inquérito civil.', 'Inquérito civil não é hipótese.'],
        ['por PAD de falta grave, por sentença ou por determinação de junta médica.', 'Junta médica não é hipótese de perda do cargo.'],
        ['por processo disciplinar, processo judicial ou ordem superior justificada.', 'Ordem superior não basta.'],
      ], fonte: 'CF, art. 41' },
    { ficha: 'leg-lgpd', origem: O(38), tipo: 'caso',
      enunciado: 'Uma servidora de instituição de ensino consultou na base interna o endereço de um aluno para ajuizar contra ele ação de indenização por acidente de trânsito. Pela LGPD, a conduta',
      alts: [
        ['viola a LGPD, pois a finalidade foi particular, não a das atividades da instituição.', 'Desvio do princípio da finalidade (art. 6º, I).'],
        ['não é infração, pois ela tem acesso autorizado ao sistema.', 'Acesso autorizado não libera uso para outro fim.'],
        ['é improbidade, mas não viola a LGPD.', 'Viola a LGPD.'],
        ['é regular, pois ação reparatória é justo motivo.', 'O interesse particular não é base legal para esse tratamento.'],
        ['não é punível, por não haver prejuízo concreto ao aluno.', 'A violação independe de prejuízo concreto.'],
      ], fonte: 'LGPD, art. 6º' },
    { ficha: 'leg-lai', origem: O(39), tipo: 'vf',
      enunciado: 'Pela LAI (Lei nº 12.527/2011), marque V ou F:\n( ) Do indeferimento cabe recurso em 15 dias, e a autoridade superior se manifesta em 10 dias.\n( ) A informação pode ser ultrassecreta (25 anos), secreta (15 anos) ou reservada (5 anos).\n( ) Informações que ponham em risco a segurança do Presidente, do Vice e de suas famílias são reservadas até o fim do mandato ou do último mandato, se reeleito.\n( ) Classificar como ultrassecreto compete também aos titulares de autarquias, fundações, empresas públicas e sociedades de economia mista.\n( ) Informações sobre intimidade, vida privada, honra e imagem têm acesso restrito por até 100 anos.',
      alts: [
        ['F – V – V – F – V.', 'Recurso em 10 dias, resposta em 5; dirigentes de autarquias classificam só até secreto.'],
        ['V – F – V – F – F.', 'A primeira é falsa (10 e 5 dias).'],
        ['F – V – F – V – F.', 'A terceira é verdadeira e a quarta, falsa.'],
        ['F – F – V – V – F.', 'A segunda e a quinta são verdadeiras.'],
        ['V – V – F – F – V.', 'Erra a primeira e a terceira.'],
      ], fonte: 'LAI, arts. 15, 24, 27 e 31' },
    { ficha: 'leg-etica', origem: O(40), tipo: 'incorreta',
      enunciado: 'Assinale a alternativa que NÃO é regra deontológica do Decreto nº 1.171/1994.',
      alts: [
        ['A função pública é exercício profissional, mas não se integra à vida particular, e os atos da vida privada não podem acrescer ou diminuir o conceito funcional.', 'O Código diz o contrário: a vida privada pode acrescer ou diminuir o conceito.'],
        ['O servidor que trabalha em harmonia com a estrutura organizacional colabora e de todos pode receber colaboração.', 'Regra deontológica XIII.'],
        ['Toda ausência injustificada do servidor é fator de desmoralização do serviço público.', 'Regra deontológica XII.'],
        ['O trabalho do servidor perante a comunidade é acréscimo ao seu próprio bem-estar.', 'Regra deontológica V.'],
        ['O equilíbrio entre legalidade e finalidade é que poderá consolidar a moralidade do ato.', 'Regra deontológica III.'],
      ], fonte: 'Decreto 1.171: regras deontológicas' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
