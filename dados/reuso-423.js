// Fichas que já existem e também servem à prova 423 (Professor EBTT – Engenharia de Produção, Edital 52/2026).
// { tema: { item do edital: [ids] } }. A cópia leva o mesmo id: o que você dominar conta nas duas provas.
(function (raiz) {
  const REUSO = {
    esp423: {
      1: ['adm-processos'],
      2: ['ges-swot', 'ges-funcoes', 'ges-cultura', 'ges-processos', 'ges-bsc'],
      5: ['adm-estoque', 'adm-armazenagem', 'adm-recebimento', 'adm-patrimonio'],
      6: ['ges-racionalizacao'],
      7: ['ges-emergentes', 'ges-qualidade-ambiente'],
      14: ['ges-projetos', 'adm-projetos', 'adm-cronograma'],
      16: ['adm-qualidade'],
      18: ['ges-informacao'],
    },
    edu: {
      5: ['ges-tecnologia-educacional'],
      7: ['leg-if'],
      9: ['ges-ppp'],
      15: ['leg-acess', 'leg-libras'],
      16: ['leg-ldb'],
      17: ['leg-cotas'],
    },
  };
  if (typeof module !== 'undefined') module.exports = REUSO;
  else raiz.REUSO = REUSO;
})(this);
