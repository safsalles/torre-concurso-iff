// Bíblia 305-2: rotinas do técnico administrativo (arquivo, protocolo, processo, materiais e patrimônio).
(function (raiz) {
const S = (id, titulo, artigos, texto, p, r, extra) => Object.assign({ id, titulo, artigos, texto, pare: { p, r } }, extra || {});
const E = (p, alts, porque, secao) => ({ tipo: 'escolha', p, alts, porque, secao });
const C = (p, alts, porque, secao) => ({ tipo: 'completar', p, alts, porque, secao });
const V = (p, certa, porque, secao) => ({ tipo: 'vf', p, certa, porque, secao });

const BIBLIA = {
'adm-arquivo-idades': {
  fichas: ['adm-arquivo-idades'],
  titulo: 'As três idades dos documentos e a eliminação',
  edital: 'Específicas 305, item 2: Gestão de documentos e processos: produção, organização, registro, tramitação e arquivamento de documentos',
  cargos: ['305'], tipo: 'lei', minutos: 7,
  conferido: 'planalto.gov.br em 2026-12-22 (Lei 8.159/1991 e Decreto 12.939/2026). Valor primário e secundário, tabela de temporalidade, transferência e recolhimento: doutrina arquivística, escrita de memória.',
  naProva: 'Três documentos e três destinos; corrente parado mas muito consultado; transferência × recolhimento; quem autoriza eliminar.',
  antes: ['Um processo encerrado há meses já pode ir para o arquivo permanente?', 'O setor pode jogar fora papel velho por decisão do chefe?'],
  ideia: 'Todo documento público tem um ciclo de vida: nasce em uso (**corrente**), depois espera o prazo (**intermediário**) e termina **eliminado** ou guardado para sempre (**permanente**).',
  esquema: `Produção ► CORRENTE (uso ou consulta frequente)
             │ transferência
             ▼
         INTERMEDIÁRIO (espera o destino)
             │ avaliação: tabela de temporalidade
      ┌──────┴───────┐
 eliminação      recolhimento
 (autorizada)        ▼
                PERMANENTE (para sempre)`,
  termos: [
    ['Gestão de documentos', 'cuidar do documento da produção até a eliminação ou a guarda definitiva.'],
    ['Avaliação', 'análise que decide quanto tempo guardar e o que fazer depois.'],
    ['Tabela de temporalidade', 'quadro com o prazo de guarda e o destino de cada tipo de documento.'],
    ['Transferência', 'passagem do arquivo corrente para o intermediário.'],
    ['Recolhimento', 'entrada no arquivo permanente.'],
    ['Inalienável', 'não pode ser vendido nem doado.'],
    ['Imprescritível', 'o direito sobre ele não se perde com o tempo.'],
  ],
  secoes: [
    S('gestao', '1. O que é arquivo e gestão de documentos', 'Lei 8.159, arts. 1º a 3º',
`**Arquivo** é o conjunto de documentos produzidos e recebidos por órgãos públicos, entidades e pessoas, em razão do que fazem, **em qualquer suporte** (papel, fita, arquivo digital) (art. 2º).
**Gestão de documentos** reúne as operações de produção, tramitação, uso, avaliação e arquivamento nas fases **corrente e intermediária**, visando à eliminação ou ao recolhimento (art. 3º).
Repare: a fase permanente não entra nessa definição, porque é o ponto de chegada.
Cuidar dos documentos é **dever** do Poder Público (art. 1º).`,
      'Um vídeo gravado em uma cerimônia oficial do campus pode ser documento de arquivo?', 'Sim. O conceito vale para qualquer suporte, desde que produzido ou recebido no exercício das atividades (art. 2º).'),
    S('idades', '2. Corrente, intermediário e permanente', 'art. 8º',
`A pergunta que decide: **o setor ainda usa?** e **tem valor para sempre?**
Atenção ao detalhe mais cobrado: documento **sem movimentação**, mas **consultado com frequência**, continua **corrente**.`,
      'Uma pasta está parada há um ano e ninguém a consulta, mas o prazo de guarda ainda corre. Que idade é?', 'Intermediária: não é de uso corrente e aguarda eliminação ou recolhimento (art. 8º, § 2º).',
      { lei: [{ ref: 'Art. 8º, §§ 1º a 3º', texto: 'correntes: em curso ou que, **mesmo sem movimentação**, sejam objeto de consultas frequentes; intermediários: **aguardam** a eliminação ou recolhimento; permanentes: valor **histórico, probatório e informativo**, definitivamente preservados.' }],
        quadro: { cab: ['Idade', 'Uso no setor', 'Destino'], linhas: [['Corrente', 'em curso ou muito consultado', 'transferência'], ['Intermediário', 'raro ou nenhum', 'eliminação ou recolhimento'], ['Permanente', 'pesquisa e prova', 'nunca eliminado']] } }),
    S('valor', '3. Valor do documento e tabela de temporalidade', 'doutrina arquivística',
`**Valor primário:** serve a quem produziu (administrativo, legal, fiscal). Vai diminuindo com o tempo.
**Valor secundário:** interessa à história, à pesquisa ou como prova para terceiros. Aparece depois.
A **avaliação** olha os dois e registra o resultado na **tabela de temporalidade**: quantos anos no corrente, quantos no intermediário e o destino final (eliminar ou guardar).
Antes disso vem o **plano de classificação**, que dá um código de assunto a cada documento. A tabela usa esses códigos.
Acabou o valor primário e não há secundário: elimina. Há secundário: guarda permanente.`,
      'Um documento já não serve ao setor, mas mostra como o campus foi criado. Qual valor restou e para onde vai?', 'O valor secundário (histórico). Vai por recolhimento ao arquivo permanente.'),
    S('eliminacao', '4. Eliminar e guardar para sempre', 'Lei 8.159, arts. 9º, 10 e 25; Decreto 12.939/2026',
`Eliminar documento público depende de **autorização da instituição arquivística pública** (art. 9º). No Executivo federal é o **Arquivo Nacional**, que pode delegar à autoridade máxima do órgão.
Desde junho de 2026 vale o Decreto 12.939. O caminho:
- a **Comissão Permanente de Avaliação de Documentos** e a autoridade máxima aprovam a **Listagem de Eliminação** (art. 17);
- o Arquivo Nacional autoriza (art. 16);
- o órgão publica o **Edital de Ciência de Eliminação** no Diário Oficial e avisa o Arquivo Nacional em **2 dias** (art. 17, § 2º).
Os permanentes são **inalienáveis e imprescritíveis** (art. 10). Quem desfigura ou destrói responde nas esferas penal, civil e administrativa (art. 25).`,
      'O chefe manda descartar caixas antigas porque já foram escaneadas. Basta a ordem dele?', 'Não. É preciso avaliação, listagem aprovada, autorização da instituição arquivística e edital. E o que for permanente não se elimina.'),
  ],
  vizinho: 'Acesso à informação e sigilo não estão mais na Lei 8.159: os artigos foram revogados pela Lei 12.527/2011 (LAI). Protocolo cuida da entrada e da tramitação; arquivo cuida da guarda.',
  caso: { titulo: 'O armário cheio da coordenação de registro acadêmico', passos: [
    'A coordenação tem diários do semestre atual, requerimentos encerrados há anos e o livro com as primeiras atas do campus.',
    'Diários em uso: **corrente**. Ficam na sala.',
    'Requerimentos que ninguém procura, com prazo ainda correndo: **intermediário**. Vão por **transferência** ao arquivo central.',
    'Primeiras atas: valor histórico, **permanente**. Vão por **recolhimento**.',
    'Armadilha: um colega quer picotar os requerimentos "para liberar espaço". Sem tabela, listagem e autorização, não pode.',
    'Vencido o prazo, a comissão de avaliação monta a listagem e segue o rito até o edital.',
  ] },
  banca: [
    ['Transferência ↔ recolhimento', 'transferência vai ao intermediário; recolhimento, ao permanente.'],
    ['"Sem movimentação é intermediário"', 'falso se houver consultas frequentes: é corrente.'],
    ['"Digitalizado, pode eliminar o permanente"', 'falso: permanente é definitivamente preservado.'],
    ['Primário ↔ secundário', 'primário é do uso administrativo; secundário é histórico ou de prova.'],
    ['"Eliminação autorizada pelo chefe do setor"', 'falso: depende da instituição arquivística pública.'],
  ],
  macete: '**Uso todo dia: corrente. Espera: intermediário. Para sempre: permanente.** Para o caminho: transfere antes, recolhe no fim.',
  checagem: [
    E('Um dossiê sem nenhum andamento é pedido pelo setor várias vezes por semana. Ele é:', ['corrente', 'intermediário', 'permanente', 'eliminável'], 'Consulta frequente mantém no corrente, mesmo parado (art. 8º, § 1º).', 'idades'),
    E('O instrumento que fixa prazos de guarda e destino final é:', ['a tabela de temporalidade', 'o plano de contratações', 'a guia de tramitação', 'o índice onomástico'], 'A tabela registra o resultado da avaliação: quanto guardar e o que fazer depois.', 'valor'),
    V('Documentos permanentes podem ser doados a um colecionador, se houver cópia.', false, 'São inalienáveis: não se vendem nem se doam (art. 10).', 'eliminacao'),
    V('A definição legal de arquivo inclui documentos em qualquer suporte.', true, 'O art. 2º diz qualquer suporte da informação ou natureza dos documentos.', 'gestao'),
    C('A passagem do documento para o arquivo permanente chama-se ______.', ['recolhimento', 'transferência', 'distribuição', 'apensação'], 'Recolhimento é o último movimento, rumo à guarda definitiva.', 'idades'),
    E('No Executivo federal, a autorização para eliminar documentos compete, em regra, a:', ['Arquivo Nacional', 'chefia do protocolo', 'Controladoria-Geral da União', 'Tribunal de Contas da União'], 'Decreto 12.939, art. 16; pode haver delegação à autoridade máxima do órgão.', 'eliminacao'),
  ],
  mapa: { 'adm-arquivo-idades-1': 'idades', 'adm-arquivo-idades-2': 'idades', 'adm-arquivo-idades-3': 'idades', 'adm-arquivo-idades-4': 'eliminacao', 'adm-arquivo-idades-n1': 'valor', 'adm-arquivo-idades-n2': 'idades', 'adm-arquivo-idades-n3': 'valor', 'adm-arquivo-idades-n4': 'idades' },
  ligacoes: ['adm-protocolo', 'adm-processo-eletronico', 'leg-lai'],
},

'adm-protocolo': {
  fichas: ['adm-protocolo'],
  titulo: 'Protocolo, tramitação e documentos oficiais',
  edital: 'Específicas 305, item 2: Gestão de documentos e processos: registro e tramitação de documentos; instrução e acompanhamento de processos; comunicação administrativa',
  cargos: ['305'], tipo: 'conceito', minutos: 7,
  conferido: 'Anexo da Portaria Interministerial MJ/MP 1.677/2015 (cópia em gov.br/compras) em 2026-12-22. Vigência atual da portaria [não conferido]. Tipos de documento: redação oficial, de memória.',
  naProva: 'Qual operação é (autuar, juntar, apensar, desentranhar) e qual documento usar (ata, ofício, portaria, certidão, edital).',
  antes: ['Todo papel que chega ao protocolo vira processo?', 'Juntar e apensar são a mesma coisa?'],
  ideia: 'O protocolo é a porta de entrada e o rastreador: **recebe, classifica, registra, distribui, controla a tramitação, expede e autua**. Para cada mexida no processo existe um nome próprio.',
  esquema: `Chega ► recebimento ► classificação e registro (NUP)
                                  │
                   precisa de decisão? ── sim ► autuação (processo)
                                  │
                 distribuição ► tramitação ► arquivo
Dentro do processo: juntar (anexar/apensar) · desapensar
                    desentranhar · desmembrar`,
  termos: [
    ['Documento avulso', 'documento solto, que ainda não faz parte de um processo.'],
    ['NUP', 'Número Único de Protocolo: o "CPF" do processo ou documento.'],
    ['Autuar', 'formar um processo.'],
    ['Tramitar', 'passar de um setor a outro.'],
    ['Juntar', 'unir documento ou processo a um processo.'],
    ['Processo principal', 'o que recebe os demais numa junção.'],
  ],
  secoes: [
    S('atividades', '1. As atividades do protocolo', 'Portaria 1.677, itens 2 a 2.2',
`- **Recebimento:** conferir o que chegou e se os anexos vieram. Separar oficial de particular, ostensivo (público) de sigiloso, e priorizar o urgente.
- **Classificação:** dar o código de assunto.
- **Registro:** cadastrar os dados no sistema, para poder achar depois.
- **Distribuição:** o envio ao destinatário dentro do órgão (a primeira viagem).
- **Tramitação:** cada movimentação seguinte, sempre registrada.
- **Expedição:** envio para fora.
O processo e o documento avulso que precisam de análise e tramitação recebem **NUP**.`,
      'O sistema mostra hoje em que setor está um pedido. Que atividade tornou isso possível?', 'O registro de cada movimentação, ou seja, o controle da tramitação.'),
    S('autuacao', '2. Autuação: quando nasce um processo', 'item 2.6',
`**Autuar** é transformar documento avulso em processo. É **obrigatório** quando o assunto exigir análise, informação, despacho, parecer ou decisão.
Pode começar por despacho da autoridade, pedido da unidade ou requerimento do interessado.
No papel, só a **unidade protocolizadora** autua. No sistema eletrônico, um usuário autorizado pode autuar, com o protocolo acompanhando.
No papel, as folhas são numeradas em ordem e cada **volume** tem no máximo **200 folhas** (item 2.8).`,
      'Um convite para evento, só para conhecimento, precisa ser autuado?', 'Não. Sem análise ou decisão a tomar, pode seguir como documento avulso.'),
    S('operacoes', '3. Juntar, apensar, desentranhar, desmembrar', 'itens 2.10 a 2.13',
`Duas formas de **juntada**: anexação (para sempre) e apensação (provisória, **só entre processos**).
Na apensação, cada processo conserva sua identidade, eles tramitam juntos, e o principal é o que contém o pedido, **não necessariamente o mais antigo**. Desfaz-se por **desapensação**, antes de arquivar.
Retirar folhas é outra coisa, sempre com justificativa e pedido da autoridade.`,
      'Um boleto de outra pessoa foi posto por engano no processo. Qual operação corrige?', 'Desentranhamento: retira o documento anexado indevidamente.',
      { quadro: { cab: ['Operação', 'O que faz', 'Caráter'], linhas: [['Anexação', 'une documento ou processo a processo', 'definitivo'], ['Apensação', 'une processo a processo', 'temporário'], ['Desapensação', 'separa os apensados', 'desfaz a apensação'], ['Desentranhamento', 'retira folhas do processo', 'definitivo'], ['Desmembramento', 'retira folhas para abrir outro processo', 'definitivo']] } }),
    S('documentos', '4. Qual documento usar', 'redação oficial',
`- **Ofício:** comunicação oficial com outro órgão ou com particulares. O antigo memorando entrou no mesmo padrão.
- **Ata:** relato fiel e resumido de reunião, assinado pelos participantes.
- **Portaria:** ato da autoridade que ordena, designa ou nomeia.
- **Certidão:** declara o que consta nos registros do órgão.
- **Edital:** torna públicas regras ou chamamentos a interessados.
- **Circular:** o mesmo texto enviado a vários destinatários.
- **Parecer:** opinião técnica ou jurídica. **Despacho:** encaminha ou decide.`,
      'A reitoria vai criar uma comissão com três servidores. Que documento?', 'Portaria: é o ato que designa.'),
  ],
  vizinho: 'Processo eletrônico (Decreto 8.539) usa as mesmas ideias, mas sem carimbo nem capa. Guarda e prazos são assunto de arquivo (Lei 8.159).',
  caso: { titulo: 'Pedido de aproveitamento de estudos no campus', passos: [
    'O estudante entrega o requerimento e o histórico. O protocolo confere se os anexos vieram.',
    'Como haverá análise e decisão, **autua**: nasce o processo, com NUP.',
    'O protocolo **distribui** à coordenação do curso, e o sistema registra.',
    'Dias depois chega a ementa que faltava: **juntada por anexação**.',
    'Há outro processo do mesmo estudante sobre tema ligado: se for preciso analisar os dois juntos por um tempo, **apensa**; depois **desapensa**.',
    'Armadilha: tirar a ementa depois "porque já foi analisada". Não pode; desentranhar exige justificativa e autorização.',
  ] },
  banca: [
    ['Anexação ↔ apensação', 'definitiva × temporária.'],
    ['Desentranhar ↔ desmembrar', 'só retirar × retirar para formar outro processo.'],
    ['"O principal é sempre o mais antigo"', 'falso na apensação: é o que contém o pedido.'],
    ['Distribuição ↔ tramitação', 'primeiro envio × movimentações do caminho.'],
    ['Ata ↔ portaria', 'relata reunião × ato que ordena ou designa.'],
  ],
  macete: '**Ane-xa** é para sempre; **a-pensa** é "penso e devolvo": provisória.',
  checagem: [
    E('Unir dois processos de modo provisório, mantendo a identidade de cada um, é:', ['apensação', 'anexação', 'desmembramento', 'autuação'], 'Apensar é temporário; os processos tramitam juntos e depois se separam.', 'operacoes'),
    E('Retirar folhas de um processo para abrir um processo novo é:', ['desmembramento', 'desapensação', 'desentranhamento', 'expedição'], 'A marca do desmembramento é a formação de outro processo.', 'operacoes'),
    V('Autuar é obrigatório quando o assunto exigir decisão da Administração.', true, 'Vale também para análise, informação, despacho e parecer.', 'autuacao'),
    C('No processo em papel, cada volume tem no máximo ______ folhas.', ['200', '100', '300', '500'], 'Ao passar disso, encerra-se o volume e abre-se outro.', 'autuacao'),
    E('Dar a um documento o código do seu assunto é:', ['classificá-lo', 'autuá-lo', 'expedi-lo', 'apensá-lo'], 'Classificar é codificar o assunto; registrar é cadastrar para rastrear.', 'atividades'),
    E('Para declarar o que consta nos registros do órgão usa-se:', ['certidão', 'ata', 'edital', 'circular'], 'Certidão reproduz, com fé pública, o que está registrado.', 'documentos'),
  ],
  mapa: { 'adm-protocolo-1': 'atividades', 'adm-protocolo-2': 'autuacao', 'adm-protocolo-3': 'operacoes', 'adm-protocolo-4': 'atividades', 'adm-protocolo-n1': 'operacoes', 'adm-protocolo-n2': 'documentos', 'adm-protocolo-n3': 'atividades', 'adm-protocolo-n4': 'documentos' },
  ligacoes: ['adm-comunicacao-processo', 'adm-processo-eletronico', 'adm-arquivo-idades'],
},

'adm-comunicacao-processo': {
  fichas: ['adm-comunicacao-processo'],
  titulo: 'Atos do processo: forma, prazo, meio eletrônico e documentos',
  edital: 'Específicas 305, item 2: Gestão de documentos e processos: instrução e acompanhamento de processos; comunicação administrativa e sistemas institucionais',
  cargos: ['305'], tipo: 'lei', minutos: 7,
  conferido: 'planalto.gov.br em 2026-12-22 (Lei 9.784/1999, arts. 22 a 25; Lei 14.129/2021, arts. 5º a 9º). Tipos de documento: redação oficial, de memória.',
  naProva: 'Forma livre × exigida, firma só na dúvida, prazo de 5 dias, ato eletrônico e o documento certo para cada função.',
  antes: ['Todo requerimento precisa de firma reconhecida?', 'Se o sistema cai no dia de um despacho urgente, dá para usar papel?'],
  ideia: 'O processo federal segue o **informalismo moderado**: não exige forma especial, salvo quando a lei manda, mas exige registro escrito, datado e assinado.',
  esquema: `Ato do processo
 ├─ forma: livre (salvo lei) + escrito, vernáculo, data, local, assinatura
 ├─ tempo: dia útil, horário normal · prazo geral 5 dias (até o dobro)
 ├─ lugar: de preferência na sede
 └─ meio: eletrônico é a regra (exceções) ► papel e depois digitaliza`,
  termos: [
    ['Vernáculo', 'a língua do país: português.'],
    ['Autenticar', 'atestar que a cópia é igual ao original.'],
    ['Reconhecer firma', 'o cartório atestar que a assinatura é de quem diz ser.'],
    ['Instrução', 'fase em que se juntam informações e provas para decidir.'],
    ['Dilatar', 'aumentar um prazo.'],
    ['Recibo eletrônico', 'comprovante que o sistema dá quando recebe o ato.'],
  ],
  secoes: [
    S('forma', '1. Forma dos atos', 'Lei 9.784, art. 22',
`Os atos **não dependem de forma determinada**, salvo quando a lei **expressamente** exigir (art. 22).
Mas forma livre não é ausência de registro: são **por escrito**, em português, com **data, local e assinatura** da autoridade (§ 1º).
**Firma reconhecida** só quando houver **dúvida de autenticidade**, salvo imposição legal (§ 2º).
A **autenticação** de cópias pode ser feita pelo próprio órgão (§ 3º): o servidor compara com o original.
As páginas são numeradas em sequência e rubricadas (§ 4º).`,
      'Um candidato entrega declaração assinada, sem sinal de fraude. Pode ser exigida ida ao cartório?', 'Não, salvo lei que mande. Firma só se houver dúvida de autenticidade (art. 22, § 2º).'),
    S('tempo', '2. Quando e onde', 'arts. 23 a 25',
`Os atos se realizam em **dias úteis**, no **horário normal** da repartição (art. 23). O ato já começado é concluído depois do horário se o adiamento prejudicar o procedimento, o interessado ou a Administração.
Sem prazo específico, órgão e interessado têm **5 dias**, salvo força maior. Com justificativa comprovada, o prazo vai **até o dobro** (art. 24).
Os atos são feitos **preferencialmente na sede** do órgão; se for em outro lugar, o interessado é avisado (art. 25).`,
      'Sem norma própria, um setor precisa de mais tempo para uma informação. Até quanto pode chegar?', 'Até 10 dias: os 5 dobrados, com justificativa comprovada (art. 24, parágrafo único).'),
    S('eletronico', '3. Ato em meio eletrônico', 'Lei 14.129, arts. 6º a 9º',
`Nos processos eletrônicos, os atos **devem** ser eletrônicos, **exceto**: se o usuário pedir de outra forma; se for inviável; se o meio estiver indisponível; ou se houver risco de dano relevante à rapidez (art. 6º). Na exceção, faz-se em papel e **digitaliza depois**.
Documentos digitais valem com **assinatura eletrônica** adequada ao nível de risco (art. 7º).
O ato considera-se realizado no **dia e hora do recebimento pelo sistema**, que dá recibo (art. 8º).
Com prazo, é tempestivo (dentro do prazo) até **23h59** do último dia, horário de Brasília (art. 8º, § 1º).
A vista do processo pode ser pelo sistema ou por cópia (art. 9º).`,
      'Um recurso entra no sistema às 22h do último dia, com a repartição fechada. Está no prazo?', 'Sim. Vale até 23h59 do último dia, horário de Brasília (art. 8º, § 1º).'),
    S('documentos', '4. Cada documento, uma função', 'redação oficial',
`Quem instrui o processo precisa reconhecer o papel pela função:`,
      'O diretor escreve no processo: "Encaminhe-se à contabilidade". Que documento é?', 'Despacho: dá andamento ao processo.',
      { quadro: { cab: ['Documento', 'Função', 'Quem faz'], linhas: [['Requerimento', 'pede algo', 'interessado'], ['Parecer', 'opina com base técnica ou jurídica', 'especialista'], ['Despacho', 'encaminha ou decide', 'autoridade ou chefia'], ['Atestado', 'afirma o que se conhece pelo cargo', 'servidor'], ['Certidão', 'repete o que está registrado', 'órgão']] } }),
  ],
  vizinho: 'Intimação (3 dias úteis de antecedência), decisão e recurso estão na leitura da Lei 9.784 (legislação). Sistema eletrônico no detalhe: Decreto 8.539.',
  caso: { titulo: 'Pedido de licença no setor de gestão de pessoas', passos: [
    'O servidor protocola o pedido com cópia de um comprovante e mostra o original.',
    'A assistente compara e **autentica** no próprio setor. Não manda a cartório.',
    'A assinatura confere com a do cadastro: **não** se exige firma reconhecida.',
    'Falta uma informação da chefia, sem prazo específico: **5 dias**, prorrogáveis até o dobro com justificativa.',
    'A chefia informa, o setor opina e o diretor decide por **despacho**, datado e assinado.',
    'Armadilha: registrar a informação só por telefone. O ato precisa estar escrito no processo.',
  ] },
  banca: [
    ['"Exigem sempre forma solene"', 'falso: só quando a lei exigir expressamente.'],
    ['"Firma reconhecida é obrigatória"', 'falso: só na dúvida, salvo lei.'],
    ['5 dias ↔ 10 dias', 'prazo geral × prazo de recurso.'],
    ['Parecer ↔ despacho', 'opina × encaminha ou decide.'],
    ['"Eletrônico: nunca em papel"', 'falso: há exceções, com digitalização depois.'],
  ],
  macete: '**Sem forma, mas não sem papel assinado** (ainda que o "papel" seja a tela).',
  checagem: [
    E('No processo federal, o reconhecimento de firma:', ['só se exige na dúvida de autenticidade, salvo lei', 'exige-se em todo requerimento', 'é proibido', 'exige-se quando o pedido envolve dinheiro'], 'Art. 22, § 2º: a regra é confiar; a exceção é a dúvida ou a lei.', 'forma'),
    C('Sem disposição específica, o prazo para os atos é de ______ dias.', ['cinco', 'três', 'dez', 'trinta'], 'Art. 24, com possibilidade de ir ao dobro.', 'tempo'),
    V('Um ato iniciado no horário normal tem de parar no fim do expediente, mesmo que o adiamento cause dano.', false, 'É concluído depois do horário quando o adiamento prejudicar (art. 23, parágrafo único).', 'tempo'),
    V('O ato eletrônico vale no momento em que o sistema o recebe.', true, 'Dia e hora do recebimento, com recibo de protocolo (Lei 14.129, art. 8º).', 'eletronico'),
    E('Documento em que um especialista opina sobre questão técnica:', ['parecer', 'atestado', 'requerimento', 'certidão'], 'Parecer é opinião fundamentada; atestado e certidão afirmam fatos.', 'documentos'),
    E('Quem pode autenticar cópia exigida no processo?', ['o próprio órgão administrativo', 'somente o cartório', 'somente o juiz', 'o próprio interessado'], 'Art. 22, § 3º: comparação com o original, no órgão.', 'forma'),
  ],
  mapa: { 'adm-comunicacao-processo-1': 'forma', 'adm-comunicacao-processo-2': 'forma', 'adm-comunicacao-processo-3': 'forma', 'adm-comunicacao-processo-4': 'forma', 'adm-comunicacao-processo-n1': 'tempo', 'adm-comunicacao-processo-n2': 'eletronico', 'adm-comunicacao-processo-n3': 'eletronico', 'adm-comunicacao-processo-n4': 'documentos' },
  ligacoes: ['leg-9784', 'adm-protocolo', 'adm-processo-eletronico'],
},

'adm-processo-eletronico': {
  fichas: ['adm-processo-eletronico'],
  titulo: 'Processo administrativo eletrônico (Decreto 8.539)',
  edital: 'Específicas 305, item 2: Gestão de documentos e processos: instrução e acompanhamento de processos; comunicação administrativa e sistemas institucionais',
  cargos: ['305'], tipo: 'lei', minutos: 7,
  conferido: 'planalto.gov.br em 2026-12-22 (Decreto 8.539/2015, com a redação do Decreto 10.543/2020).',
  naProva: 'Original × cópia simples × cópia autenticada administrativamente, 23h59min59s de Brasília e o que fazer quando o sistema cai.',
  antes: ['O PDF que o cidadão escaneia e envia vale como original?', 'Depois de digitalizar um documento, o órgão fica sempre com o papel?'],
  ideia: 'Na administração federal direta, autárquica e fundacional (o Instituto Federal é autarquia), o processo é **eletrônico**. O decreto diz o que cada arquivo vale e quando o ato conta.',
  esquema: `Documento digital
 ├─ nato-digital + assinado ......... ORIGINAL
 └─ digitalizado
     ├─ pelo órgão, de original ..... cópia autenticada administrativamente
     ├─ pelo órgão, de cópia ........ cópia simples
     └─ enviado pelo interessado .... cópia simples`,
  termos: [
    ['Nato-digital', 'documento que já nasceu no computador.'],
    ['Digitalizado', 'arquivo feito a partir de um documento em papel.'],
    ['Autenticidade', 'saber quem fez.'],
    ['Integridade', 'saber que não foi alterado.'],
    ['Tempestivo', 'feito dentro do prazo.'],
    ['Processo híbrido', 'parte em meio digital, parte em papel.'],
    ['Diligência', 'providência para apurar uma dúvida.'],
  ],
  secoes: [
    S('conceitos', '1. Definições e sistema', 'arts. 1º a 6º',
`**Documento:** unidade de registro de informações, em qualquer formato ou suporte. **Documento digital:** codificado em dígitos binários; pode ser **nato-digital** (criado no meio eletrônico) ou **digitalizado** (art. 2º).
Os órgãos usam **sistemas informatizados** para gerir e tramitar os processos, **de preferência com código aberto** e com verificação de autoria e integridade (art. 4º). O SEI é um exemplo muito usado.
Atos em meio eletrônico, **exceto** quando inviável ou quando a indisponibilidade prolongada causar dano relevante à celeridade. Aí se segue o rito do papel e se **digitaliza depois** (art. 5º).
A assinatura eletrônica segue o Decreto 10.543/2020 (art. 6º).`,
      'Uma ficha preenchida à mão e depois escaneada é nato-digital?', 'Não. É documento digitalizado: veio de um documento não digital (art. 2º).'),
    S('prazo', '2. Quando o ato conta', 'arts. 7º a 9º',
`O ato se considera realizado no **dia e hora do recebimento pelo sistema**, que fornece **recibo eletrônico de protocolo** (art. 7º).
Com prazo: tempestivo até **23h59min59s** do último dia, **horário de Brasília**, salvo disposição em contrário (§ 1º).
Sistema indisponível por motivo técnico: o prazo se prorroga até 23h59min59s do **primeiro dia útil seguinte ao da solução** (§ 2º).
O interessado vê o processo pelo sistema ou por cópia (art. 8º). O sigilo segue a LAI (art. 9º).`,
      'O sistema cai na tarde do último dia e volta na quinta. Até quando o ato é tempestivo?', 'Até 23h59min59s de sexta, o primeiro dia útil seguinte ao da solução (art. 7º, § 2º).'),
    S('valor', '3. O que vale cada documento', 'arts. 10 a 12',
`**Nato-digital assinado** eletronicamente é **original** (art. 10).
O interessado pode enviar documentos digitais. Ele responde pelo teor e pela integridade, e o digitalizado enviado vale como **cópia simples** (art. 11). O original em papel só se exige quando a lei pedir ou nos casos dos arts. 13 e 14.
Quando o **órgão** digitaliza, confere a integridade e registra o que recebeu (original, cópia autenticada em cartório, autenticada administrativamente ou simples) (art. 12).`,
      'O protocolo digitaliza um diploma original apresentado no balcão. Que valor tem o arquivo?', 'Cópia autenticada administrativamente (art. 12, § 2º).',
      { quadro: { cab: ['O que se digitaliza', 'Valor do arquivo'], linhas: [['original (pelo órgão)', 'cópia autenticada administrativamente'], ['cópia autenticada ou simples (pelo órgão)', 'cópia simples'], ['qualquer um, enviado pelo interessado', 'cópia simples']] } }),
    S('papel', '4. O destino do papel, dúvidas e guarda', 'arts. 12 a 19',
`O órgão pode, conforme ato próprio (art. 12, § 3º): digitalizar na hora e **devolver**; pedir original com cópia simples, devolver o original e descartar a cópia depois de digitalizar; ou receber o papel para digitalizar depois.
Impossível digitalizar: o papel fica sob guarda e o processo pode ser **híbrido** (§ 4º).
Alegação motivada de adulteração: abre-se **diligência** (art. 13).
O original pode ser exigido até **decair** (acabar o prazo do) direito da Administração de rever os atos (art. 14).
Documentos digitais seguem plano de classificação e tabela de temporalidade (art. 16).`,
      'Um candidato alega, com motivos, que um documento escaneado foi adulterado. O que se faz?', 'Instaura-se diligência para verificar o documento (art. 13).'),
  ],
  vizinho: 'A Lei 14.129/2021 repete parte disso, com mais uma exceção (pedido do usuário). Leia a alternativa: ela cita o decreto ou a lei?',
  caso: { titulo: 'Matrícula com documentos no balcão', passos: [
    'Um ingressante leva o histórico original ao registro acadêmico.',
    'A servidora digitaliza, confere e registra que recebeu **original**: o arquivo é cópia autenticada administrativamente.',
    'Devolve o original ao estudante, como o ato do órgão permite.',
    'Outro candidato envia o histórico escaneado de casa: vale como **cópia simples**, e ele responde por fraude.',
    'Surge dúvida sobre esse arquivo: a Administração pode exigir o original (art. 14).',
    'Armadilha: chamar o arquivo do candidato de "autenticado" só porque entrou no sistema.',
  ] },
  banca: [
    ['Nato-digital ↔ digitalizado', 'nasce eletrônico × convertido do papel.'],
    ['Original entregue ↔ enviado pelo interessado', 'cópia autenticada administrativamente × cópia simples.'],
    ['Horário de Brasília ↔ horário local', 'vale o de Brasília.'],
    ['"Sistema fora do ar: perde o prazo"', 'falso: prorroga para o dia útil seguinte à solução.'],
    ['"Código aberto obrigatório"', 'falso: é preferencial.'],
  ],
  macete: '**Nasceu no computador e assinou: original. Escaneou em casa: cópia simples.**',
  checagem: [
    E('O documento criado originariamente em meio eletrônico e assinado na forma do decreto é:', ['original para todos os efeitos legais', 'cópia simples', 'cópia autenticada administrativamente', 'minuta até a impressão'], 'Art. 10.', 'valor'),
    C('O prazo eletrônico termina às ______ do último dia, horário de Brasília.', ['23h59min59s', '18h', '17h', '12h'], 'Art. 7º, § 1º, salvo disposição em contrário.', 'prazo'),
    V('Os sistemas devem usar obrigatoriamente apenas programas de código aberto.', false, 'O art. 4º diz "preferencialmente".', 'conceitos'),
    E('A integridade do digitalizado é impugnada com alegação motivada. A providência é:', ['instaurar diligência', 'arquivar o processo', 'rejeitar o pedido de imediato', 'converter tudo em papel'], 'Art. 13.', 'papel'),
    V('Se for inviável digitalizar um documento, o processo pode tramitar de forma híbrida.', true, 'Art. 12, § 4º: o papel fica sob guarda da Administração.', 'papel'),
    E('Um arquivo obtido pela conversão de um documento em papel é chamado de:', ['digitalizado', 'nato-digital', 'híbrido', 'apensado'], 'Art. 2º, II, b.', 'conceitos'),
  ],
  mapa: { 'adm-processo-eletronico-1': 'conceitos', 'adm-processo-eletronico-2': 'valor', 'adm-processo-eletronico-3': 'prazo', 'adm-processo-eletronico-4': 'prazo', 'adm-processo-eletronico-n1': 'valor', 'adm-processo-eletronico-n2': 'papel', 'adm-processo-eletronico-n3': 'conceitos', 'adm-processo-eletronico-n4': 'conceitos' },
  ligacoes: ['adm-comunicacao-processo', 'adm-protocolo', 'leg-9784', 'leg-lai'],
},

'adm-recebimento': {
  fichas: ['adm-recebimento'],
  titulo: 'Recebimento de materiais, obras e serviços',
  edital: 'Específicas 305, item 4: Materiais, patrimônio e logística: recebimento, armazenamento e distribuição de materiais (e item 6, conforme a Lei 14.133/2021)',
  cargos: ['305'], tipo: 'lei', minutos: 7,
  conferido: 'planalto.gov.br em 2026-12-22 (Lei 14.133/2021, art. 140) e gov.br/compras (IN SEDAP 205/1988, item 3).',
  naProva: 'Provisório × definitivo (quem, como), compras × obras, rejeição parcial e os 5 anos da obra.',
  antes: ['Assinar o canhoto da nota quer dizer que o material foi aceito?', 'Depois do recebimento definitivo, a construtora ainda responde por rachaduras?'],
  ideia: 'Receber é em **duas etapas**: o provisório diz "chegou" e passa a guarda; o definitivo diz "está de acordo com o contrato".',
  esquema: `                 PROVISÓRIO (fiscal)          DEFINITIVO (servidor ou comissão)
COMPRAS          sumário, confere depois ──► termo detalhado
OBRAS/SERVIÇOS   termo detalhado ──────────► termo detalhado
Em desacordo? rejeita no todo ou em parte`,
  termos: [
    ['Fiscal do contrato', 'servidor que acompanha se o fornecedor cumpre o combinado.'],
    ['Sumária', 'rápida, sem o exame completo.'],
    ['Termo detalhado', 'documento escrito que descreve o que foi verificado.'],
    ['Aceitação', 'declaração de que o material atende às especificações.'],
    ['Responsabilidade objetiva', 'responde pelo dano sem precisar provar culpa.'],
    ['Vício', 'defeito do que foi entregue.'],
  ],
  secoes: [
    S('compras', '1. Compras', 'Lei 14.133, art. 140, II',
`**Provisório:** de forma **sumária**, pelo responsável pelo acompanhamento e fiscalização, com **verificação posterior** da conformidade do material.
**Definitivo:** por **servidor ou comissão designada** pela autoridade competente, com **termo detalhado** que comprove o atendimento das exigências do contrato.
Repare em quem faz: o provisório é do fiscal; o definitivo é de quem a autoridade designar.`,
      'Chegam 200 cadeiras e o fiscal só conta os volumes e anota a entrega. Que recebimento foi?', 'Provisório: sumário, com a conferência de conformidade depois (art. 140, II, a).'),
    S('obras', '2. Obras e serviços', 'art. 140, I',
`Aqui **as duas etapas** têm **termo detalhado**.
**Provisório:** pelo responsável pelo acompanhamento e fiscalização, quando verificado o cumprimento das exigências **técnicas**.
**Definitivo:** por servidor ou comissão designada, comprovando o atendimento das exigências **contratuais**.
Os **prazos e métodos** dos recebimentos ficam em regulamento ou no contrato (§ 3º).`,
      'Num serviço de reforma elétrica, o fiscal pode fazer o provisório com um simples visto na nota?', 'Não. Em obras e serviços o provisório exige termo detalhado.',
      { quadro: { cab: ['', 'Compras', 'Obras e serviços'], linhas: [['Provisório', 'sumário', 'termo detalhado'], ['Definitivo', 'termo detalhado', 'termo detalhado']] } }),
    S('depois', '3. Rejeição, testes e responsabilidade', 'art. 140, §§ 1º a 6º',
`O objeto em desacordo pode ser **rejeitado no todo ou em parte** (§ 1º).
Receber, provisória ou definitivamente, **não exclui** a responsabilidade civil pela solidez e segurança, nem a ético-profissional (§ 2º).
Ensaios e testes exigidos por normas técnicas oficiais correm **por conta do contratado**, salvo disposição em contrário no edital ou em ato normativo (§ 4º).
Em **projeto** de obra, o projetista continua respondendo por falha do projeto (§ 5º).`,
      'Das 50 impressoras, 4 vieram de modelo inferior. É preciso devolver todas?', 'Não. A rejeição pode ser parcial (art. 140, § 1º).',
      { lei: [{ ref: 'Art. 140, § 6º', texto: 'o recebimento definitivo não eximirá o contratado, pelo prazo **mínimo de 5 (cinco) anos**, admitida garantia superior, da responsabilidade **objetiva** pela solidez e pela segurança dos materiais e serviços e pela funcionalidade da obra.' }] }),
    S('almoxarifado', '4. No almoxarifado: receber não é aceitar', 'IN SEDAP 205, item 3',
`A IN 205, norma antiga de materiais, separa:
- **Recebimento:** o material é entregue no local. Não significa aceitação; só passa do fornecedor ao órgão a **guarda e conservação**.
- **Aceitação:** declaração, no documento fiscal, de que o material satisfaz o contratado. Depende de conferência e, se preciso, de **exame qualitativo** (de qualidade), por técnico ou comissão.
Qualquer que seja o local da entrega, o **registro de entrada é no almoxarifado**. Material só é liberado ao usuário depois de recebido, aceito e registrado (item 12).`,
      'Um equipamento é entregue direto no laboratório. Onde se registra a entrada?', 'No almoxarifado, mesmo que a entrega tenha sido em outro local.'),
  ],
  vizinho: 'Liquidação da despesa (Lei 4.320, art. 63) usa o comprovante da entrega; pagar vem depois. Gestão e fiscalização do contrato: art. 117 da Lei 14.133.',
  caso: { titulo: 'Microscópios para o laboratório de biologia', passos: [
    'A transportadora entrega as caixas. O fiscal confere volumes e nota e faz o **provisório**, sumário.',
    'O fornecedor quer considerar tudo aceito. Ainda não: falta verificar a conformidade.',
    'A comissão designada testa os aparelhos. Dois vêm com objetiva de aumento menor que o do contrato.',
    '**Rejeição parcial** dos dois, com registro do motivo, e pedido de troca.',
    'Os demais recebem **termo detalhado** de recebimento definitivo.',
    'Só então seguem tombamento e distribuição.',
  ] },
  banca: [
    ['Sumário ↔ detalhado', 'sumário só no provisório de compras.'],
    ['Fiscal ↔ comissão', 'fiscal faz o provisório; servidor ou comissão designada, o definitivo.'],
    ['"Definitivo encerra toda responsabilidade"', 'falso: obra, mínimo de 5 anos.'],
    ['"Testes por conta da Administração"', 'falso: em regra, do contratado.'],
    ['"Rejeita tudo ou nada"', 'falso: pode ser em parte.'],
  ],
  macete: '**Compra: olha rápido, confere depois. Obra: escreve tudo duas vezes.**',
  checagem: [
    E('Nas compras, o recebimento definitivo cabe a:', ['servidor ou comissão designada pela autoridade', 'fiscal, de forma sumária', 'fornecedor, por declaração', 'setor financeiro, após o pagamento'], 'Art. 140, II, b, com termo detalhado.', 'compras'),
    V('Em serviços, o recebimento provisório é feito mediante termo detalhado.', true, 'Art. 140, I, a.', 'obras'),
    C('Em obra, o contratado responde por solidez e segurança por no mínimo ______ anos após o definitivo.', ['cinco', 'dois', 'três', 'dez'], 'Art. 140, § 6º; o contrato pode prever mais.', 'depois'),
    V('Os testes exigidos por normas técnicas oficiais, em regra, são pagos pelo órgão.', false, 'Correm por conta do contratado, salvo disposição em contrário (§ 4º).', 'depois'),
    E('Pela IN 205, a entrega do material no local, antes da aceitação, transfere ao órgão:', ['a responsabilidade pela guarda e conservação', 'a obrigação de pagar de imediato', 'a garantia contra defeitos', 'a responsabilidade pelo frete de devolução'], 'Recebimento não implica aceitação (item 3).', 'almoxarifado'),
    E('Os prazos dos recebimentos provisório e definitivo são definidos:', ['em regulamento ou no contrato', 'somente na lei, em 30 dias', 'pelo fornecedor', 'pelo fiscal, caso a caso'], 'Art. 140, § 3º.', 'obras'),
  ],
  mapa: { 'adm-recebimento-1': 'compras', 'adm-recebimento-2': 'compras', 'adm-recebimento-3': 'compras', 'adm-recebimento-4': 'obras', 'adm-recebimento-n1': 'depois', 'adm-recebimento-n2': 'depois', 'adm-recebimento-n3': 'obras', 'adm-recebimento-n4': 'compras' },
  ligacoes: ['adm-fiscalizacao', 'adm-patrimonio', 'adm-armazenagem', 'adm-empenho'],
},

'adm-estoque': {
  fichas: ['adm-estoque'],
  titulo: 'Controle de estoques: curva ABC, ponto de pedido e custo',
  edital: 'Específicas 305, item 4: Materiais, patrimônio e logística: controle de estoques',
  cargos: ['305'], tipo: 'calculo', minutos: 9,
  conferido: 'gov.br/compras (IN SEDAP 205/1988, itens 4 e 7) em 2026-12-22. Curva ABC, PVPS, UEPS, giro, cobertura e lote econômico: manuais de administração de materiais, escritos de memória.',
  naProva: 'Conta de ponto de pedido, classes da curva ABC, PEPS × PVPS e lote econômico, com um dado que sobra.',
  antes: ['O item mais caro por unidade é sempre o mais importante no controle?', 'Comprar tudo de uma vez no ano sai mais barato?'],
  ideia: 'Estoque demais custa dinheiro parado; de menos, para o serviço. O controle responde a três perguntas: **no que prestar atenção** (ABC), **quando pedir** (ponto de pedido) e **quanto pedir** (lote).',
  esquema: `O que vigiar?  ► curva ABC (valor de consumo)
Quando pedir?  ► ponto de pedido = consumo × prazo + segurança
Quanto pedir?  ► lote econômico (pedir × guardar)
Quem sai 1º?   ► PEPS · PVPS · UEPS`,
  termos: [
    ['Estoque de segurança (mínimo)', 'reserva para atraso ou consumo acima do normal.'],
    ['Ponto de pedido', 'saldo que dispara a compra.'],
    ['Prazo de reposição', 'tempo entre pedir e receber.'],
    ['Ruptura', 'o material acaba.'],
    ['Demanda', 'quanto se precisa consumir.'],
    ['Giro', 'quantas vezes o estoque se renovou.'],
  ],
  secoes: [
    S('abc', '1. Curva ABC: a conta', 'doutrina',
`Ordena os itens pelo **valor de consumo** (quantidade × preço), do maior para o menor, e soma os percentuais.
- **A:** poucos itens (cerca de 20%), muito dinheiro (cerca de 80%): controle rigoroso.
- **B:** intermediários.
- **C:** muitos itens (cerca de 50%), pouco dinheiro: controle simples.
Os cortes variam conforme o autor.
**Exemplo resolvido**, 10 itens, consumo anual de R$ 100.000:
1. Itens 1 e 2: 45.000 + 30.000 = 75.000. São 20% dos itens e 75% do valor: **A**.
2. Itens 3, 4 e 5: 8.000 + 6.000 + 4.000 = 18.000 (30% dos itens, 18% do valor): **B**.
3. Itens 6 a 10: 7.000 (50% dos itens, 7% do valor): **C**.
Erro comum: classificar pelo preço da unidade. Um item barato com enorme consumo pode ser A.`,
      'Um item custa R$ 2 e consome 40.000 unidades por ano; outro custa R$ 3.000 e sai 2 vezes. Qual pesa mais na curva?', 'O barato: 80.000 contra 6.000 de valor de consumo.'),
    S('pedido', '2. Quando pedir: ponto de pedido', 'IN 205, item 7.6 e 7.7',
`**Ponto de pedido = consumo médio × prazo de reposição + estoque de segurança.** As unidades de tempo têm de ser iguais (dia com dia, mês com mês).
A IN 205 trabalha em meses, com **consumo médio dos últimos 12 meses** (c), prazo de aquisição (T) e intervalo entre compras (I):
- mínimo Em = c × f (f é uma fração de T, em princípio de 0,25 a 0,50 de T);
- ponto de pedido Pp = Em + c × T;
- máximo EM = Em + c × I;
- quantidade a repor Q = c × I.
**Exemplo:** c = 60 por mês, T = 2 meses, f = metade de T = 1, I = 3 meses.
Em = 60; Pp = 60 + 120 = **180**; EM = 60 + 180 = 240; Q = 180.
Se o prazo vier em dias, converta o consumo para dias antes.`,
      'Consumo de 300 por mês (30 dias), prazo de 6 dias, segurança 40. Ponto de pedido?', '10 por dia × 6 + 40 = 100.'),
    S('lote', '3. Quanto pedir: custos e lote econômico', 'doutrina',
`Dois custos brigam: **pedir** (processar cada compra) e **manter** (guardar). Lote grande: menos pedidos, mais estoque.
- custo de pedir no ano = (D ÷ Q) × P
- custo de manter no ano = (Q ÷ 2) × M (estoque médio Q ÷ 2)
- **lote econômico = raiz de (2 × D × P ÷ M)**
**Exemplo:** demanda D = 2.400 por ano; cada pedido P = R$ 25; manter uma unidade M = R$ 3.
2 × 2.400 × 25 = 120.000; ÷ 3 = 40.000; raiz = **200 unidades**.
Conferindo o custo total:`,
      'No exemplo, por que Q = 400 é pior, se faz metade dos pedidos?', 'Economiza R$ 150 em pedidos, mas gasta R$ 300 a mais para guardar.',
      { quadro: { cab: ['Lote Q', 'Pedir', 'Manter', 'Total'], linhas: [['100', '24 × 25 = 600', '50 × 3 = 150', '750'], ['200', '12 × 25 = 300', '100 × 3 = 300', '600'], ['400', '6 × 25 = 150', '200 × 3 = 600', '750']] } }),
    S('saida', '4. Ordem de saída, giro e inventário', 'IN 205, itens 4.1, 7 e 8',
`- **PEPS:** primeiro que entra, primeiro que sai. É o que a IN 205 manda (item 4.1, b).
- **PVPS:** primeiro que vence, primeiro que sai. Para o que tem validade.
- **UEPS:** último que entra, primeiro que sai.
**Estoque médio** = (inicial + final) ÷ 2. **Giro** = consumo ÷ estoque médio. **Cobertura** = saldo ÷ consumo por período (quanto tempo dura).
**Exemplo:** médio 150, consumo anual 900: giro 6, ou seja, renova a cada 2 meses.
**Inventário** compara o saldo físico com o registrado. A IN 205 admite o **rotativo** (contagem contínua ao longo do ano) e o por amostragem.
Evite comprar muito do que estraga ou fica obsoleto (item 2.5).`,
      'Um lote de toner que chegou depois vence antes. Qual sai primeiro pelo PVPS?', 'O que vence antes, mesmo tendo entrado depois.'),
  ],
  vizinho: 'Armazenagem decide onde guardar (giro); a ABC decide com que rigor controlar (valor). Patrimônio cuida do bem permanente, não do consumo em estoque.',
  caso: { titulo: 'Resmas de papel no campus', passos: [
    'O almoxarifado consome 15 resmas por dia útil e o fornecedor entrega em 10 dias úteis. Segurança: 50.',
    'Há 90 caixas de outro material no galpão: dado que não entra.',
    'Ponto de pedido: 15 × 10 = 150, mais 50 = **200 resmas**.',
    'O saldo é 210: ainda não pede. Ao consumir mais um dia, cai para 195: pede.',
    'Armadilha: esperar chegar a 50. Aí já estaria usando a reserva, e o material só chegaria em 10 dias: ruptura.',
    'No fim do ano, o estoque médio e o giro mostram se a compra foi exagerada ou apertada demais.',
  ] },
  banca: [
    ['A ↔ C', 'poucos itens e muito valor × muitos itens e pouco valor.'],
    ['PEPS ↔ PVPS', 'manda a entrada × manda a validade.'],
    ['"Ponto de pedido = consumo × prazo"', 'falso: falta o estoque de segurança.'],
    ['"Lote grande reduz todo custo"', 'falso: reduz pedidos e aumenta armazenagem.'],
    ['Estoque médio', 'é (inicial + final) ÷ 2, não a soma.'],
  ],
  macete: '**Ponto de pedido: o que gasto esperando, mais a reserva.**',
  checagem: [
    E('Consumo de 8 por dia, prazo de 15 dias, segurança 30. O ponto de pedido é:', ['150', '120', '90', '45'], '8 × 15 = 120; + 30 = 150. 120 esquece a segurança.', 'pedido'),
    E('Na curva ABC, os itens são ordenados por:', ['valor de consumo (quantidade × preço)', 'preço da unidade', 'data de entrada', 'volume ocupado'], 'O que conta é o dinheiro movimentado no período.', 'abc'),
    E('D = 800 por ano, P = R$ 40, M = R$ 4. O lote econômico é:', ['126 unidades', '16.000 unidades', '200 unidades', '80 unidades'], '2 × 800 × 40 = 64.000; ÷ 4 = 16.000; raiz ≈ 126. 16.000 esquece a raiz.', 'lote'),
    V('No lote econômico, aumentar o lote reduz o custo de manter estoque.', false, 'Lote maior aumenta o estoque médio e o custo de manter; reduz o de pedir.', 'lote'),
    C('Pela IN 205, o estoque mais antigo sai primeiro: é o critério ______.', ['PEPS', 'UEPS', 'ABC', 'LEC'], 'Item 4.1, b: primeiro a entrar, primeiro a sair.', 'saida'),
    E('Estoque inicial 80, final 120, consumo 600 no ano. O giro é:', ['6', '3', '5', '7,5'], 'Médio = 100; 600 ÷ 100 = 6.', 'saida'),
  ],
  mapa: { 'adm-estoque-1': 'abc', 'adm-estoque-2': 'pedido', 'adm-estoque-3': 'saida', 'adm-estoque-4': 'pedido', 'adm-estoque-n1': 'saida', 'adm-estoque-n2': 'pedido', 'adm-estoque-n3': 'saida', 'adm-estoque-n4': 'lote' },
  ligacoes: ['adm-armazenagem', 'adm-recebimento', 'adm-patrimonio', 'adm-contratacao'],
},

'adm-armazenagem': {
  fichas: ['adm-armazenagem'],
  titulo: 'Armazenagem, distribuição e logística do material',
  edital: 'Específicas 305, item 4: Materiais, patrimônio e logística: armazenamento e distribuição de materiais; atividades de apoio logístico',
  cargos: ['305'], tipo: 'conceito', minutos: 6,
  conferido: 'gov.br/compras (IN SEDAP 205/1988, itens 4, 5 e 12) em 2026-12-22. Endereçamento e leiaute: manuais de administração de materiais, escritos de memória.',
  naProva: 'Onde guardar cada item, os cuidados da IN 205 e a ordem das etapas, da chegada à entrega.',
  antes: ['O item mais caro deve ficar perto da porta?', 'Caixas bem secas podem ficar direto no chão?'],
  ideia: 'Armazenar é **guardar, localizar, proteger e preservar** o material para que ele chegue em bom estado a quem precisa, com o menor esforço.',
  esquema: `Recebimento ► aceitação ► registro ► armazenagem
                                          │
                     requisição ► separação ► distribuição ► registro de saída`,
  termos: [
    ['Leiaute', 'a planta do almoxarifado: onde fica cada coisa.'],
    ['Endereçamento', 'código para cada posição de guarda.'],
    ['Expedição', 'área por onde o material sai.'],
    ['Requisição', 'pedido interno de material.'],
    ['Estrado', 'base que separa o material do piso (palete).'],
    ['Alta movimentação', 'item que sai muito, de giro alto.'],
  ],
  secoes: [
    S('etapas', '1. O caminho do material', 'IN 205, itens 3, 4 e 12',
`A **armazenagem** compreende guarda, localização, segurança e preservação (item 4).
Antes dela vêm o recebimento (chegou) e a aceitação (conferido: nota, quantidade e, se preciso, qualidade). Nada vai ao usuário antes do recebimento, da aceitação e do registro (item 12).
Depois vêm a separação do pedido e a distribuição, sempre com **registro da saída**. Sem isso o saldo do sistema fica maior que o real.`,
      'O material foi conferido, mas ainda não lançado. Já pode ser entregue ao setor?', 'Não. Antes precisa do registro no instrumento de controle (item 12).'),
    S('onde', '2. Onde guardar: giro, peso e endereço', 'IN 205, item 4.1',
`- **Muita movimentação:** lugar de fácil acesso, **perto da expedição**. Pouca: na parte mais afastada (d).
- **Pesados e volumosos:** embaixo, nas estantes e porta-estrados (h).
- **Mesma classe:** em locais vizinhos (g).
- **Etiqueta** voltada para o corredor (j).
**Endereçamento** (rua, estante, prateleira, vão) permite que qualquer pessoa ache o item sem depender de memória.
Dica para não confundir: **giro decide a distância**; **valor (curva ABC) decide o rigor** do controle e da contagem.
Exemplo: sabonete líquido, que sai todo dia, fica na frente; a peça rara de um laboratório, atrás, mesmo sendo cara.`,
      'Um motor pesado, pouco pedido, vai para onde?', 'Para a parte baixa da estante, na área mais afastada da expedição.'),
    S('cuidados', '3. Cuidados de conservação e segurança', 'IN 205, item 4.1',
`- proteger contra furto, danos mecânicos, clima e animais (a);
- sair primeiro o mais antigo, **PEPS** (b);
- facilitar **inspeção e inventário** (c);
- **jamais** direto no piso (e);
- não bloquear **saídas de emergência, extintores** e o acesso dos bombeiros (f);
- manter na embalagem original até precisar (i);
- pilha com altura segura, deixando cerca de **70 cm do teto** e **50 cm das paredes** (l).
Produtos químicos incompatíveis ficam separados: podem reagir entre si.`,
      'Falta espaço e alguém empilha caixas na frente do extintor, "só por uma semana". Pode?', 'Não. A arrumação não pode prejudicar o acesso aos extintores, por prazo nenhum.'),
    S('distribuicao', '4. Distribuir', 'IN 205, item 5',
`**Distribuição** é fazer o material chegar em perfeitas condições ao usuário. Os setores são supridos **só pelo almoxarifado**.
Há dois jeitos:
- **por requisição** (o mais comum): o setor pede;
- **por pressão** (facultativo): entrega-se pela tabela de provisão, em épocas fixas, sem pedido. Típico de limpeza, expediente rotineiro e alimentos.
As quantidades consideram o consumo médio da unidade nos **12 últimos meses** (item 5.3).`,
      'Todo dia 1º o almoxarifado manda um kit de limpeza a cada bloco, sem ninguém pedir. Que processo é?', 'Fornecimento por pressão (item 5.1.2).'),
  ],
  vizinho: 'Curva ABC e ponto de pedido são do controle de estoques. Bem permanente sai do almoxarifado já tombado e com termo de responsabilidade.',
  caso: { titulo: 'Arrumação do almoxarifado novo', passos: [
    'Chegam papel toalha (sai todo dia), cadeados (saem pouco) e galões de álcool.',
    'Papel toalha perto da porta de saída; cadeados no fundo.',
    'Galões pesados embaixo, sobre estrado, longe de fontes de calor e de produtos incompatíveis.',
    'Cada posição recebe um código, e o código vai para o sistema.',
    'O lote antigo de álcool fica na frente, para sair primeiro.',
    'Armadilha: ordenar por preço e pôr o mais caro na frente. Isso aumenta o caminho diário.',
  ] },
  banca: [
    ['Giro ↔ valor', 'giro decide o lugar; valor decide o rigor do controle.'],
    ['"Local seco: pode no piso"', 'falso: jamais em contato direto.'],
    ['Requisição ↔ pressão', 'a pedido × por tabela, sem pedido.'],
    ['Armazenagem ↔ recebimento', 'guardar e preservar × conferir a chegada.'],
    ['"Pouco espaço permite juntar químicos"', 'falso: incompatíveis ficam separados.'],
  ],
  macete: '**Sai muito, fica perto; pesa muito, fica baixo.**',
  checagem: [
    E('Item de alta movimentação deve ficar:', ['perto da área de expedição', 'na parte mais afastada', 'na prateleira mais alta', 'junto aos itens de maior preço'], 'Menos caminhada a cada atendimento (item 4.1, d).', 'onde'),
    E('Material pesado e volumoso vai, de preferência:', ['nas partes inferiores das estantes', 'no alto, para liberar o corredor', 'encostado na parede, sem vão', 'sobre o piso, sem estrado'], 'Reduz acidentes e avarias (item 4.1, h).', 'onde'),
    V('A arrumação pode ocupar a frente dos extintores se houver pouco espaço.', false, 'Segurança contra incêndio não se negocia (item 4.1, f).', 'cuidados'),
    C('A entrega por tabela de provisão, sem pedido, é o fornecimento por ______.', ['pressão', 'requisição', 'transferência', 'amostragem'], 'Item 5.1.2; é de uso facultativo.', 'distribuicao'),
    E('Antes de ser liberado ao usuário, o material precisa de:', ['recebimento, aceitação e registro', 'pagamento, tombamento e seguro', 'somente conferência da nota', 'autorização do fornecedor'], 'Item 12 da IN 205.', 'etapas'),
    V('A localização por endereçamento dispensa a memória de um servidor específico.', true, 'Cada posição tem código, e qualquer pessoa encontra o item.', 'onde'),
  ],
  mapa: { 'adm-armazenagem-1': 'onde', 'adm-armazenagem-2': 'onde', 'adm-armazenagem-3': 'etapas', 'adm-armazenagem-4': 'cuidados', 'adm-armazenagem-n1': 'cuidados', 'adm-armazenagem-n2': 'onde', 'adm-armazenagem-n3': 'etapas', 'adm-armazenagem-n4': 'onde' },
  ligacoes: ['adm-estoque', 'adm-recebimento', 'adm-patrimonio'],
},

'adm-patrimonio': {
  fichas: ['adm-patrimonio'],
  titulo: 'Patrimônio: tombamento, inventário e bens sem uso',
  edital: 'Específicas 305, item 4: Materiais, patrimônio e logística: registro, conservação, movimentação e inventário de bens',
  cargos: ['305'], tipo: 'lei', minutos: 8,
  conferido: 'planalto.gov.br em 2026-12-22 (Lei 4.320/1964, arts. 15 e 94 a 96; Decreto 12.785/2025) e gov.br/compras (IN SEDAP 205/1988). Critérios de fragilidade, perecibilidade, incorporabilidade e transformabilidade (Portaria STN 448/2002) [não conferido].',
  naProva: 'Consumo × permanente, tipos de inventário, termo de responsabilidade e as classes de bens do Decreto 12.785 (que substituiu o 9.373).',
  antes: ['Um bem que funciona, mas gasta demais para manter, é ocioso?', 'Se o projetor mudou de sala, dá-se baixa e registra de novo?'],
  ideia: 'Cuidar do patrimônio é saber **que bens existem, onde estão, quem responde** por eles e o que fazer quando deixam de servir.',
  esquema: `Aceito ► tombamento (número) ► termo de responsabilidade
                                   │
              movimentação ◄── uso ──► inventário (existe? estado?)
                                   │
              inservível ► ceder/transferir ► alienar ► descartar ► baixa`,
  termos: [
    ['Tombar', 'registrar o bem permanente e dar a ele um número.'],
    ['Consignatário', 'servidor que assina pela guarda do bem.'],
    ['Carga', 'responsabilidade pela guarda e uso do material.'],
    ['Baixa', 'retirada do bem do acervo.'],
    ['Inservível', 'bem que não convém mais manter parado ou em uso no órgão.'],
    ['Alienar', 'passar a propriedade: venda, doação ou permuta.'],
  ],
  secoes: [
    S('classificar', '1. Consumo ou permanente', 'Lei 4.320, art. 15, § 2º',
`Para classificar a despesa, **material permanente** é o de duração **superior a dois anos**. Consumo é o que se gasta ou perde a identidade com o uso.
A duração não decide sozinha. Pelos critérios usados no setor público [não conferido], é **consumo** também o que:
- quebra ou se deforma facilmente (fragilidade);
- estraga ou se deteriora (perecibilidade);
- é peça para **incorporar** a outro bem;
- vai ser **transformado** em outra coisa (matéria-prima).`,
      'Uma fonte comprada para consertar um computador, que vai durar cinco anos, é o quê?', 'Consumo: é incorporada a outro bem.'),
    S('registro', '2. Registro, número e responsabilidade', 'Lei 4.320, arts. 94 a 96; IN 205, item 7',
`A lei exige **registros analíticos** (item a item) dos bens permanentes, com a caracterização e o **responsável** pela guarda (art. 94). A contabilidade mantém registros **sintéticos** (somados) (art. 95). O levantamento geral parte do **inventário analítico** (art. 96).
O bem recebe **número patrimonial**, por gravação, plaqueta ou etiqueta (item 7.13). Só é distribuído com **Termo de Responsabilidade** (item 7.11).
Mudou de unidade: passa pelo setor de patrimônio e o termo é atualizado, com nova localização, estado e assinatura. O número não muda.
Sumiu ou estragou: o responsável comunica **imediatamente, por escrito**. Pode haver indenização, se ficar apurada a responsabilidade (item 10).`,
      'Um servidor vai ser exonerado e tem bens em seu nome. O que precisa acontecer?', 'Passagem de responsabilidade, com verificação física de cada bem e novo termo (item 10.7).'),
    S('inventario', '3. Inventário físico', 'IN 205, item 8',
`**Inventário** é ir ver: confere o registro com o que existe e o estado do bem. Feito por **comissão** (item 8.4).
Há ainda o **rotativo** (contagem contínua, todos os itens ao longo do ano) e o **por amostragem**.`,
      'O diretor-geral do campus, unidade gestora, é substituído. Que inventário se faz?', 'O de transferência de responsabilidade.',
      { quadro: { cab: ['Tipo', 'Quando'], linhas: [['Anual', 'bens existentes em 31/12'], ['Inicial', 'criação da unidade'], ['Transferência de responsabilidade', 'troca do dirigente'], ['Extinção ou transformação', 'unidade acaba ou muda'], ['Eventual', 'qualquer época']] } }),
    S('inservivel', '4. Bem inservível: as classes', 'Decreto 12.785/2025, art. 3º',
`Além do bem **em uso regular**, há quatro classes, todas chamadas de **inservíveis** (§ 1º):
- **Ocioso:** bom para uso, mas não aproveitado.
- **Recuperável:** sem condições de uso, com conserto **até 50%** do valor de mercado (ou custo-benefício que justifique).
- **Antieconômico:** em condições de uso, mas custa mais do que vale ou rende.
- **Irrecuperável:** não serve ao fim, ou o conserto passa de **50%**.
Quem classifica é uma **comissão** de pelo menos **3 membros** (art. 19).`,
      'Um ar-condicionado funciona, mas consome energia demais e vive em manutenção. Classe?', 'Antieconômico.'),
    S('destino', '5. Para onde vai', 'Decreto 12.785, arts. 4º a 18',
`- **Cessão:** temporária, passa só a posse.
- **Transferência:** permanente, **interna** (no mesmo órgão, preferida) ou externa (entre órgãos da União).
- Sem interessado: **leilão**. Ou **doação** só para interesse social, ou **permuta**.
- **Informática** inservível: doação indicada pelo programa Computadores para Inclusão (art. 12).
- Alienação inviável, em antieconômicos e irrecuperáveis: tratados como **resíduo** (art. 17).
Depois vem a baixa.`,
      'Monitores antigos sem uso vão direto para leilão?', 'Não. Eletroeletrônicos inservíveis seguem primeiro para o programa Computadores para Inclusão (art. 12).'),
  ],
  vizinho: 'O Decreto 9.373/2018 foi revogado em dezembro de 2025. Material antigo que o cita está desatualizado nesse ponto.',
  caso: { titulo: 'Inventário anual na biblioteca', passos: [
    'A comissão compara a relação do sistema com o que há na sala.',
    'Acha uma impressora sem plaqueta e não acha uma mesa registrada ali.',
    'A impressora é identificada pelo número de série e recebe a etiqueta de volta.',
    'A mesa está na secretaria: registra-se a **transferência** e um novo termo.',
    'Um leitor de código parado, em bom estado: **ocioso**, oferecido a outro setor.',
    'Armadilha: dar baixa no que não foi encontrado. Antes se apura.',
  ] },
  banca: [
    ['Ocioso ↔ antieconômico', 'bom e parado × funciona, mas não compensa.'],
    ['50% de conserto', 'até 50% recuperável; acima, irrecuperável.'],
    ['Cessão ↔ transferência', 'posse temporária × permanente.'],
    ['Eventual ↔ anual', 'qualquer época × situação em 31/12.'],
    ['"Sistema atualizado dispensa inventário"', 'falso: é preciso ver o bem.'],
  ],
  macete: '**Ocioso não é usado; antieconômico gasta demais; recuperável vale o conserto; irrecuperável não vale.**',
  checagem: [
    E('Bem sem condições de uso, cujo conserto custa 40% do valor de mercado, é:', ['recuperável', 'irrecuperável', 'antieconômico', 'ocioso'], 'Até 50% é recuperável (art. 3º, III).', 'inservivel'),
    C('A comissão de avaliação de bens tem no mínimo ______ membros.', ['três', 'dois', 'cinco', 'sete'], 'Decreto 12.785, art. 19, parágrafo único.', 'inservivel'),
    E('A movimentação temporária, que passa só a posse do bem, é a:', ['cessão', 'transferência', 'doação', 'permuta'], 'Cessão tem prazo determinado; transferência passa a propriedade.', 'destino'),
    V('O inventário eventual pode ser feito em qualquer época.', true, 'Por iniciativa do dirigente ou do órgão fiscalizador (item 8.1, e).', 'inventario'),
    V('Mudando o bem de setor, ele recebe um novo número patrimonial.', false, 'O número é o mesmo; atualizam-se o termo e a localização.', 'registro'),
    E('Para classificar a despesa, material permanente é o de duração:', ['superior a dois anos', 'superior a um ano', 'superior a cinco anos', 'indefinida, pelo preço'], 'Lei 4.320, art. 15, § 2º.', 'classificar'),
  ],
  mapa: { 'adm-patrimonio-1': 'registro', 'adm-patrimonio-2': 'registro', 'adm-patrimonio-3': 'classificar', 'adm-patrimonio-4': 'inventario', 'adm-patrimonio-n1': 'inventario', 'adm-patrimonio-n2': 'registro', 'adm-patrimonio-n3': 'classificar', 'adm-patrimonio-n4': 'inservivel' },
  ligacoes: ['adm-recebimento', 'adm-armazenagem', 'adm-estoque', 'leg-14133-mod'],
},

};

if (typeof module !== 'undefined') module.exports = BIBLIA; else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
