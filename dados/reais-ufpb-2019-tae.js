// Questões reais: Instituto AOCP 2019, UFPB, Técnico em Assuntos Educacionais (gabarito definitivo).
// Português e Legislação são iguais aos do Administrador (reais-ufpb-2019-adm.js); o resto é pedagogia, fora do edital.
(function (raiz) {
  const O = (n, extra = '') => `AOCP 2019 · UFPB · Técnico em Assuntos Educacionais · questão ${n}${extra}`;
  const REAIS = [
    { ficha: 'leg-ldb', origem: O(26), tipo: 'direta',
      enunciado: 'A LDB (Lei nº 9.394/1996) diz, em seu art. 2º, que a educação tem por finalidade o pleno desenvolvimento do educando e sua qualificação para o trabalho. Nesse sentido, a Educação Superior tem por finalidade',
      alts: [
        ['estimular o espírito científico e crítico, formar diplomados nas diferentes áreas aptos a contribuir com o desenvolvimento da sociedade e prestar serviços à comunidade, integrando seus conhecimentos ao patrimônio da humanidade.', 'Resume as finalidades do art. 43 da LDB.'],
        ['formar para a cidadania e dominar conhecimentos científicos e tecnológicos que habilitem a prosseguir nos estudos.', 'Prosseguir nos estudos é finalidade do ensino médio (art. 35, I).'],
        ['aprofundar conhecimentos do ensino médio como preparação para o trabalho e a cidadania.', 'Aprofundar o ensino fundamental e preparar para o trabalho é finalidade do ensino médio (art. 35).'],
        ['dar ao educando percepções do ambiente natural, social, político e econômico.', 'Compreender o ambiente natural e social é objetivo do ensino fundamental (art. 32, II).'],
        ['continuar a formação por meio de língua estrangeira moderna, para prestar serviços às universidades.', 'Língua estrangeira é componente curricular, não finalidade da educação superior.'],
      ], trecho: 'Art. 43. A educação superior tem por finalidade: I - estimular a criação cultural e o desenvolvimento do espírito científico e do pensamento reflexivo; II - formar diplomados nas diferentes áreas de conhecimento, aptos para a inserção em setores profissionais e para a participação no desenvolvimento da sociedade brasileira; VII - promover a extensão, aberta à participação da população.', fonte: 'Lei 9.394/1996, arts. 32, 35 e 43' },
  ];
  if (typeof module !== 'undefined') module.exports = REAIS;
  else raiz.REAIS = (raiz.REAIS || []).concat(REAIS);
})(this);
