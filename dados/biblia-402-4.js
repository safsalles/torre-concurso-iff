// Bíblia: específicas do 402/305 (direito administrativo, compras, licitação e contratos). Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Lei conferida no planalto.gov.br em 22/12/2026; doutrina escrita pelo consenso dos manuais (ver o campo conferido).
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'ges-direito': {
      fichas: ['ges-direito'],
      titulo: 'Responsabilidade civil do Estado',
      edital: 'Específicas 402, item 31: Noções de Direito Administrativo',
      cargos: ['402'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'CF, art. 37, § 6º e Lei 8.112 no planalto.gov.br em 2026-12-22; teorias (doutrina) e Temas do STF escritos de memória',
      naProva: 'Caso de dano causado por servidor: quem paga, se precisa de culpa e o que afasta o dever.',
      antes: [
        'O morador atingido pelo carro oficial precisa provar que o motorista foi descuidado?',
        'Se o servidor não foi punido no processo disciplinar, o Estado ainda pode ter de indenizar?',
      ],
      ideia: 'O Estado paga o dano que seu agente causa **sem que a vítima precise provar culpa**; depois cobra do agente, mas **só se houver dolo ou culpa** dele.',
      esquema: L(
        'Dano + conduta do agente, nessa qualidade + ligação entre os dois',
        '  └─ Estado (ou concessionária) indeniza a vítima: responsabilidade OBJETIVA',
        '       ├─ culpa só da vítima ou força maior ► não indeniza',
        '       ├─ culpa dividida ................... ► indeniza menos',
        '       └─ agente agiu com dolo ou culpa .... ► ação de REGRESSO contra ele'),
      termos: [
        ['Responsabilidade civil', 'o dever de consertar, em dinheiro, o prejuízo causado.'],
        ['Objetiva', 'não se discute culpa: basta conduta, dano e ligação entre eles.'],
        ['Subjetiva', 'só há dever de pagar se ficar provada culpa ou intenção.'],
        ['Nexo causal', 'a ligação entre o que se fez e o prejuízo que aconteceu.'],
        ['Dolo / culpa', 'dolo é querer o resultado; culpa é descuido, pressa ou falta de habilidade.'],
        ['Regresso', 'a cobrança que o Estado faz ao agente depois de ter pago a vítima.'],
      ],
      secoes: [
        {
          id: 'regra', titulo: '1. A regra da Constituição', artigos: 'CF, art. 37, § 6º',
          texto: L(
            'Respondem de forma objetiva: as **pessoas de direito público** (União, Estados, Municípios, autarquias como o Instituto Federal) e as **de direito privado que prestam serviço público** (uma concessionária de ônibus, por exemplo).',
            'O agente precisa estar agindo **nessa qualidade**, isto é, como agente. O servidor de folga, no carro próprio, não compromete o Estado só por ser servidor.',
            'Três coisas bastam: **conduta**, **dano** e **nexo causal**. Ato lícito também pode gerar indenização, se causar prejuízo especial a alguém.',
            'Pelo STF, a concessionária responde de forma objetiva diante de **usuários e não usuários** (Tema 130).'),
          lei: [{ ref: 'CF, art. 37, § 6º', texto: 'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, **nessa qualidade**, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de **dolo ou culpa**.' }],
          pare: {
            p: 'Um estagiário digita errado no protocolo do campus e um cidadão perde um benefício. O cidadão precisa provar que houve descuido?',
            r: 'Não. Basta mostrar a conduta de quem agia em nome do órgão, o dano e a ligação entre eles (CF, art. 37, § 6º).',
          },
        },
        {
          id: 'teorias', titulo: '2. As teorias, na ordem em que surgiram', artigos: 'doutrina',
          texto: 'A banca descreve uma ideia e pede o nome. O quadro resume o consenso dos manuais. A Constituição adota, **como regra**, o **risco administrativo**. O **risco integral** aparece em casos especiais; o exemplo mais citado é o dano nuclear, que independe de culpa (CF, art. 21, XXIII).',
          quadro: {
            cab: ['Teoria', 'O que diz'],
            linhas: [
              ['Irresponsabilidade', 'o rei não erra: o Estado não paga'],
              ['Culpa do serviço (culpa anônima)', 'a vítima prova que o serviço não funcionou, funcionou mal ou atrasou'],
              ['Risco administrativo', 'não precisa de culpa, mas o Estado pode se defender rompendo o nexo'],
              ['Risco integral', 'paga sempre, sem aceitar desculpa'],
            ],
          },
          pare: {
            p: 'Numa teoria, o Estado não pode alegar nem culpa da vítima. Qual é?',
            r: 'Risco integral. No risco administrativo, essa defesa é aceita.',
          },
        },
        {
          id: 'excludentes', titulo: '3. O que afasta ou reduz', artigos: 'doutrina',
          texto: L(
            'No risco administrativo, o Estado se livra quando **quebra o nexo**:',
            '- **culpa exclusiva da vítima**;',
            '- **força maior** (evento inevitável, como um raio ou uma enchente fora do comum);',
            '- **fato de terceiro** sem falha do Estado.',
            '**Culpa concorrente** (os dois contribuíram) não exclui: apenas **reduz** o valor.',
            'Na **omissão** (o Estado não fez o que devia), muitos autores exigem prova da falha do serviço, isto é, responsabilidade subjetiva. O STF também aceita a objetiva quando havia dever específico de proteger, como com pessoa sob custódia. Se o enunciado não falar em omissão, aplique a regra objetiva.'),
          pare: {
            p: 'Um ciclista entra na contramão, em alta velocidade, e bate no carro oficial parado no sinal. O órgão indeniza?',
            r: 'Não: a culpa é só da vítima, e falta ligação entre a conduta do agente e o dano.',
          },
        },
        {
          id: 'regresso', titulo: '4. A conta do servidor', artigos: 'Lei 8.112, arts. 121 a 126',
          texto: L(
            'Pelo STF (Tema 940), a vítima **cobra do Estado**, e não diretamente do agente. O Estado paga e, se provar **dolo ou culpa**, cobra o agente em **ação regressiva** (Lei 8.112, art. 122, § 2º).',
            'O servidor responde nas esferas **civil, penal e administrativa**, que são independentes e podem somar (arts. 121 e 125). Por isso, o arquivamento do processo disciplinar não livra o Estado de indenizar a vítima.',
            'A absolvição **criminal** só afasta a responsabilidade administrativa quando **nega o fato ou a autoria** (art. 126). Absolvição por falta de provas não tem esse efeito.'),
          pare: {
            p: 'O motorista foi absolvido no crime por falta de provas. Ainda pode ser punido pelo órgão?',
            r: 'Pode. Só a absolvição que nega o fato ou a autoria afasta a esfera administrativa (Lei 8.112, art. 126).',
          },
        },
        {
          id: 'atos', titulo: '5. Desfazer ou corrigir ato (revisão)', artigos: 'Lei 9.784, arts. 53 a 55',
          texto: L(
            'Este assunto cai junto, dentro da mesma ficha do jogo:',
            '- **Anulação:** o ato é **ilegal**.',
            '- **Revogação:** o ato é legal, mas deixou de ser **conveniente**.',
            '- **Cassação:** o beneficiário **descumpriu** as condições.',
            '- **Convalidação:** o defeito é **sanável** (tem conserto) e não prejudica o interesse público nem terceiros.',
            'A versão completa está na entrada de atos e poderes.'),
          pare: {
            p: 'A autorização de uso de uma cantina é retirada porque o permissionário parou de cumprir as regras. Que nome tem?',
            r: 'Cassação: quem descumpriu foi o beneficiário.',
          },
        },
      ],
      vizinho: 'Não confunda com a **responsabilidade por contrato** (a empresa contratada responde pelos danos que causar, mesmo fiscalizada) nem com **improbidade**, que pune a conduta e exige dolo.',
      caso: { titulo: 'No IF: a árvore do estacionamento', passos: [
        'Um servidor da manutenção poda uma árvore do campus e um galho cai sobre a moto de um visitante.',
        'Há conduta de agente em serviço, dano e nexo: o Instituto, que é autarquia, **responde sem prova de culpa**.',
        'O setor verifica se a moto estava em área isolada, com aviso. Se o visitante furou o isolamento, discute-se culpa dele: exclusiva (não paga) ou concorrente (paga menos).',
        'A chefia quer descontar direto do salário do servidor. Armadilha: primeiro é preciso apurar dolo ou culpa dele.',
        'Pago o visitante, e provado o descuido, o Instituto cobra o servidor em regresso.',
      ] },
      banca: [
        ['objetiva ↔ subjetiva', 'do Estado perante a vítima ↔ do agente perante o Estado.'],
        ['"a concessionária só responde com culpa"', 'falso: presta serviço público, responde objetivamente.'],
        ['culpa exclusiva ↔ concorrente', 'exclui ↔ só reduz.'],
        ['risco administrativo ↔ risco integral', 'admite defesa ↔ não admite.'],
        ['"o servidor não foi punido, então não se indeniza"', 'falso: são responsabilidades independentes.'],
      ],
      macete: '**Vítima não prova culpa; Estado, para cobrar o agente, prova.**',
      checagem: [
        { tipo: 'escolha', p: 'Para o Instituto indenizar um terceiro atingido por seu agente, basta demonstrar:', alts: ['conduta, dano e nexo causal', 'conduta, dano e dolo', 'dano e condenação disciplinar', 'culpa grave e nexo causal'], porque: 'Responsabilidade objetiva: culpa não entra (CF, art. 37, § 6º).', secao: 'regra' },
        { tipo: 'vf', p: 'Uma empresa privada que presta serviço público só responde objetivamente diante de quem usa o serviço.', certa: false, porque: 'O STF alcança usuários e não usuários (Tema 130).', secao: 'regra' },
        { tipo: 'vf', p: 'No risco administrativo, a força maior pode afastar o dever de indenizar.', certa: true, porque: 'Ela rompe o nexo causal, e essa teoria admite a defesa.', secao: 'teorias' },
        { tipo: 'completar', p: 'Quando vítima e Estado contribuem para o dano, a indenização é ___.', alts: ['reduzida', 'excluída', 'dobrada', 'paga só pelo agente'], porque: 'Culpa concorrente apenas diminui o valor.', secao: 'excludentes' },
        { tipo: 'escolha', p: 'O direito de regresso contra o agente depende de prova de:', alts: ['dolo ou culpa', 'dolo, apenas', 'condenação criminal', 'demissão anterior'], porque: 'A Constituição fala em "dolo ou culpa".', secao: 'regresso' },
        { tipo: 'escolha', p: 'Ato legal que se torna inconveniente para a Administração é:', alts: ['revogado', 'anulado', 'cassado', 'convalidado'], porque: 'Revogação é juízo de conveniência (Lei 9.784, art. 53).', secao: 'atos' },
      ],
      mapa: {
        'ges-direito-1': 'regra', 'ges-direito-2': 'regresso', 'ges-direito-3': 'excludentes', 'ges-direito-4': 'regra',
        'ges-direito-n1': 'regra', 'ges-direito-n2': 'regresso', 'ges-direito-n3': 'teorias', 'ges-direito-n4': 'atos',
      },
      ligacoes: ['leg-cf37', 'leg-8112-pad', 'ges-atos'],
    },
    'ges-atos': {
      fichas: ['ges-atos', 'adm-atos', 'adm-poderes'],
      titulo: 'Ato administrativo, poderes e agentes públicos',
      edital: 'Específicas 402, item 31: Noções de Direito Administrativo (ato administrativo, agentes públicos, poderes administrativos)',
      cargos: ['402', '305'],
      tipo: 'lei-extensa',
      minutos: 13,
      conferido: 'Leis 9.784, 4.717 e 8.112, CF art. 37 e CTN art. 78 no planalto.gov.br em 2026-12-22; atributos, espécies e poderes escritos pelo consenso dos manuais, de memória',
      naProva: 'Pares trocados: anular e revogar, excesso e desvio, disciplinar e hierárquico. Se preferir, leia em 2 sessões: seções 1 a 4 e 5 a 7.',
      antes: [
        'Se o chefe tinha poder para remover, a remoção pode mesmo assim ser ilegal?',
        'Multar uma empresa que tem contrato com o órgão é poder de polícia?',
      ],
      ideia: '**Ato administrativo** é a decisão do órgão que produz efeito jurídico; os **poderes** são as ferramentas que a lei dá para praticá-la, sempre dentro de limites e para o interesse público.',
      esquema: L(
        'Ato: quem? para quê? como? por quê? o quê?  (requisitos)',
        'Ato pronto: presume-se válido, obriga, executa  (atributos)',
        'Deu problema?',
        '  ├─ ilegal ..................... ANULA (ou CONVALIDA, se tem conserto)',
        '  ├─ legal, mas não convém ...... REVOGA',
        '  └─ beneficiário descumpriu .... CASSA',
        'Poderes: hierárquico, disciplinar, regulamentar, de polícia'),
      termos: [
        ['Vício', 'defeito do ato.'],
        ['Motivação', 'a explicação escrita dos fatos e das normas que levaram à decisão.'],
        ['Mérito', 'a parte da escolha em que a lei deixa decidir o que é mais conveniente.'],
        ['Vinculado / discricionário', 'vinculado: a lei já diz o que fazer. Discricionário: a lei deixa margem de escolha.'],
        ['Delegar', 'passar a outro o exercício de uma tarefa que é sua.'],
        ['Avocar', 'puxar para si uma tarefa que era de um subordinado.'],
        ['De boa-fé', 'quem agiu sem saber do erro e sem querer enganar.'],
      ],
      secoes: [
        {
          id: 'requisitos', titulo: '1. Os cinco requisitos', artigos: 'Lei 4.717, art. 2º',
          texto: L(
            'Também chamados de elementos. Sem um deles, o ato é inválido.',
            '**Competência** e finalidade são sempre fixadas em lei. **Motivo** e **objeto** podem ter margem de escolha nos atos discricionários.',
            'Exemplo em uma portaria de remoção: o diretor com atribuição (competência) remove (objeto) por falta de pessoal em outro setor (motivo), para o serviço funcionar (finalidade), por ato escrito e publicado (forma).',
            '**Motivo** é o fato e a norma; **motivação** é escrever isso. A motivação é obrigatória, entre outros casos, quando o ato nega ou limita direitos, impõe sanção, decide recurso, dispensa licitação ou anula e revoga ato (Lei 9.784, art. 50).'),
          quadro: {
            cab: ['Requisito', 'Pergunta', 'Vício típico'],
            linhas: [
              ['Competência', 'quem pode?', 'agente sem atribuição'],
              ['Finalidade', 'para quê?', 'desvio de finalidade'],
              ['Forma', 'como se apresenta?', 'faltou formalidade indispensável'],
              ['Motivo', 'por quê?', 'fato não existiu ou não serve'],
              ['Objeto', 'qual o efeito imediato?', 'resultado contraria a lei'],
            ],
          },
          pare: {
            p: 'Um servidor é punido por falta que, depois se prova, nunca aconteceu. Qual requisito está viciado?',
            r: 'O motivo: o fato em que o ato se apoia não existe (Lei 4.717, art. 2º).',
          },
        },
        {
          id: 'atributos', titulo: '2. Atributos', artigos: 'doutrina',
          texto: L(
            'São qualidades que o ato administrativo tem e o ato entre particulares não tem.',
            '- **Presunção de legitimidade:** o ato vale até prova em contrário. É presunção **relativa**.',
            '- **Imperatividade:** impõe obrigação mesmo sem concordância. **Não existe em todo ato**: uma certidão não obriga ninguém.',
            '- **Autoexecutoriedade:** a Administração executa por meios próprios, **sem ordem judicial prévia**. Só quando a lei permite ou há urgência.',
            '- **Tipicidade:** cada ato corresponde a uma figura definida em lei.',
            'Como a banca troca: **presunção** fala de validade; **imperatividade**, de obrigar; **autoexecutoriedade**, de executar sozinho. Cobrar multa não paga costuma exigir a Justiça, mesmo que a multa tenha sido aplicada sem ela.',
            'O Judiciário pode examinar a **legalidade** de qualquer ato, inclusive o discricionário. Não substitui o mérito.'),
          pare: {
            p: 'O campus apreende alimentos vencidos da cantina sem pedir nada a um juiz. Que atributo aparece?',
            r: 'Autoexecutoriedade: executar pelos próprios meios, quando a lei ou a urgência permite.',
          },
        },
        {
          id: 'especies', titulo: '3. Espécies de atos', artigos: 'classificação de Hely Lopes Meirelles',
          texto: 'A prova dá um exemplo e pede a espécie. Pergunte **para quem o ato fala e o que ele faz**. Cuidado: certidão e atestado só declaram o que já existe, e parecer apenas opina.',
          quadro: {
            cab: ['Espécie', 'O que faz', 'Exemplos'],
            linhas: [
              ['Normativo', 'regra geral', 'decreto, regimento, resolução'],
              ['Ordinatório', 'organiza o serviço por dentro', 'portaria interna, ordem de serviço, circular'],
              ['Negocial', 'atende pedido do particular', 'licença, autorização, permissão'],
              ['Enunciativo', 'certifica, atesta ou opina', 'certidão, atestado, parecer'],
              ['Punitivo', 'aplica sanção', 'multa, suspensão, interdição'],
            ],
          },
          pare: {
            p: 'Um memorando circular do diretor organiza o horário de atendimento dos setores. Qual espécie?',
            r: 'Ordinatório: ordem interna para o funcionamento do serviço.',
          },
        },
        {
          id: 'desfazer', titulo: '4. Anular, revogar, cassar, convalidar', artigos: 'Lei 9.784, arts. 53 a 55',
          texto: L(
            '**Anular** é para ato ilegal; o efeito volta à origem. **Revogar** é para ato legal que deixou de convir; vale daqui para a frente e respeita direitos adquiridos. A própria Administração faz as duas coisas; o Judiciário anula, mas não revoga ato do Executivo por conveniência.',
            '**Cassar:** o beneficiário deixou de cumprir as condições.',
            '**Convalidar:** consertar defeito sanável, sem lesão ao interesse público nem prejuízo a terceiros (art. 55).',
            'Exemplo de cada um: nomeação sem o concurso exigido se **anula**; uma autorização de uso de sala que passou a atrapalhar as aulas se **revoga**; a permissão de quem parou de pagar se **cassa**; um erro de assinatura sanável se **convalida**.',
            'O prazo de 5 anos para anular ato que beneficiou alguém conta da prática do ato; se o pagamento é contínuo, **do primeiro pagamento** (art. 54, § 1º). Com má-fé comprovada, esse limite não protege.'),
          lei: [
            { ref: 'Art. 53', texto: 'A Administração **deve anular** seus próprios atos, quando eivados de vício de legalidade, e **pode revogá-los** por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.' },
            { ref: 'Art. 54', texto: 'O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em **cinco anos**, contados da data em que foram praticados, salvo comprovada **má-fé**.' },
          ],
          pare: {
            p: 'Uma portaria foi assinada pelo substituto errado, mas o titular concorda e ninguém foi prejudicado. O que cabe?',
            r: 'Convalidação pela própria Administração: defeito sanável sem prejuízo (art. 55).',
          },
        },
        {
          id: 'poderes', titulo: '5. Os quatro poderes', artigos: 'doutrina; CTN, art. 78',
          texto: L(
            'A pergunta que separa: **sobre quem** se age?',
            '- **Hierárquico:** dentro da estrutura. Ordenar, fiscalizar, rever, delegar e avocar. **Não há hierarquia** entre ministério e autarquia; há **vinculação** (controle finalístico, ou tutela).',
            '- **Disciplinar:** apurar e punir quem tem **vínculo especial**: servidor, aluno de escola pública, empresa contratada.',
            '- **Regulamentar:** decreto e outras normas **detalham** a lei para cumpri-la. Não criam obrigação nem revogam lei.',
            '- **De polícia:** limitar liberdade e propriedade de **qualquer particular** pelo interesse público (segurança, higiene, ordem). Pode ser **preventivo** (licença, fiscalização) ou **repressivo** (multa, interdição).',
            'Os manuais falam em **ciclo de polícia**: a ordem (a norma), o consentimento (a licença), a fiscalização e a sanção.',
            '**Vinculado** e **discricionário** descrevem a margem de escolha dentro desses poderes. Discricionariedade não é liberdade total.'),
          pare: {
            p: 'O campus aplica advertência a uma empresa que tem contrato de vigilância. Qual poder? E se o município interditar o bar da esquina?',
            r: 'Disciplinar (há vínculo contratual); polícia (particular sem vínculo).',
          },
        },
        {
          id: 'competencia', titulo: '6. Delegação, avocação e abuso', artigos: 'Lei 9.784, arts. 11 a 15',
          texto: L(
            'A competência é **irrenunciável**. Pode-se delegar **parte** dela, inclusive a quem **não é subordinado**, por razões técnicas, sociais, econômicas, jurídicas ou territoriais. A delegação é publicada e **revogável a qualquer tempo**. Quem recebe responde como autor da decisão.',
            '**Avocação** é excepcional, temporária, por motivo relevante justificado e só sobre órgão **inferior** (art. 15).',
            'Diferente de delegar é **assinar em nome de**: se a questão diz que a competência foi transferida, há ato de delegação publicado, com limites e duração (art. 14).',
            '**Abuso de poder** tem duas formas:',
            '- **excesso:** foi além da competência (o chefe aplica pena que não lhe cabe);',
            '- **desvio:** tinha competência, mas usou para **outro fim** (remover para castigar).'),
          lei: [{ ref: 'Art. 13', texto: 'Não podem ser objeto de delegação: I - a edição de **atos de caráter normativo**; II - a **decisão de recursos** administrativos; III - as matérias de **competência exclusiva** do órgão ou autoridade.' }],
          pare: {
            p: 'O diretor delega à vice a decisão dos recursos contra notas de um edital. Pode?',
            r: 'Não. Decisão de recurso administrativo não se delega (art. 13, II).',
          },
        },
        {
          id: 'agentes', titulo: '7. Agentes, cargo, emprego e função', artigos: 'CF, art. 37; Lei 8.112, arts. 2º e 3º',
          texto: L(
            '**Agente público** é quem exerce função pública, mesmo sem salário ou por pouco tempo. Os manuais separam: agentes **políticos** (ministro, senador), **servidores** e empregados, **militares** e **particulares em colaboração** (mesário, jurado). Os nomes dos grupos variam entre autores.',
            'O que separa os três primeiros é o **vínculo**:',
            '- **Cargo:** servidor estatutário (Lei 8.112), efetivo ou em comissão; criado por lei.',
            '- **Emprego:** empregado público, regido pela CLT.',
            '- **Função temporária:** necessidade temporária de excepcional interesse público (art. 37, IX).',
            '- **Função de confiança:** só para quem tem **cargo efetivo**. **Cargo em comissão:** pode vir de fora, com percentual mínimo para a carreira. Os dois servem só a **direção, chefia e assessoramento** (art. 37, V).'),
          pare: {
            p: 'Um professor substituto contratado por um ano ocupa cargo efetivo?',
            r: 'Não. Exerce função por tempo determinado (art. 37, IX).',
          },
        },
      ],
      vizinho: 'O **poder de polícia** não é a polícia: polícia judiciária investiga crime. A **tutela** do ministério sobre a autarquia não é hierarquia. E **motivo** não é **motivação**.',
      caso: { titulo: 'No IF: uma portaria com problema', passos: [
        'A direção publica portaria concedendo horário especial a um servidor, assinada por um coordenador sem delegação.',
        'O vício é de **competência**. Como o diretor, que é competente, concorda e não há prejuízo, pode **convalidar**.',
        'Armadilha: se a competência fosse exclusiva de outra autoridade, ou o pedido contrariasse a lei, não haveria conserto: **anular**.',
        'Meses depois, o servidor deixa de cumprir a condição do horário especial: o ato é **cassado**.',
        'Se o ato continuasse legal, mas o setor mudasse de funcionamento e ele deixasse de convir, seria **revogado**.',
        'Toda retirada ou correção vai **motivada** (art. 50, VIII).',
      ] },
      banca: [
        ['anulação ↔ revogação', 'ilegalidade ↔ conveniência.'],
        ['"o Judiciário revoga ato inconveniente"', 'falso: controla legalidade.'],
        ['objeto ↔ motivo', 'efeito imediato ↔ fato e norma que justificam.'],
        ['excesso ↔ desvio', 'passou da competência ↔ mudou a finalidade.'],
        ['disciplinar ↔ de polícia', 'com vínculo ↔ particular qualquer.'],
        ['"delega-se só a subordinado"', 'falso (art. 12).'],
        ['função de confiança ↔ cargo em comissão', 'só efetivo ↔ qualquer pessoa, nos termos da lei.'],
      ],
      macete: '**Não se delega NORE:** NOrmativo, REcurso, exclusiva.',
      checagem: [
        { tipo: 'escolha', p: 'O efeito jurídico imediato que o ato produz é o seu:', alts: ['objeto', 'motivo', 'fim público', 'modo de exteriorização'], porque: 'Objeto é o que o ato faz; motivo é o porquê.', secao: 'requisitos' },
        { tipo: 'vf', p: 'Todo ato administrativo é imperativo.', certa: false, porque: 'Certidões e licenças pedidas pelo particular não impõem obrigação unilateral.', secao: 'atributos' },
        { tipo: 'escolha', p: 'Um parecer técnico do setor jurídico é ato:', alts: ['enunciativo', 'normativo', 'ordinatório', 'punitivo'], porque: 'Opina, não ordena.', secao: 'especies' },
        { tipo: 'completar', p: 'Em pagamento contínuo, o prazo de 5 anos para anular conta do ___.', alts: ['primeiro pagamento', 'último pagamento', 'dia da descoberta', 'pedido do interessado'], porque: 'Art. 54, § 1º, da Lei 9.784.', secao: 'desfazer' },
        { tipo: 'vf', p: 'A avocação permite ao superior puxar, sem justificativa e por prazo indefinido, a competência do inferior.', certa: false, porque: 'É excepcional, temporária e justificada (art. 15).', secao: 'competencia' },
        { tipo: 'escolha', p: 'Quem pode exercer função de confiança?', alts: ['somente servidor ocupante de cargo efetivo', 'qualquer pessoa de livre escolha', 'empregado terceirizado', 'aprovado em concurso ainda não empossado'], porque: 'CF, art. 37, V.', secao: 'agentes' },
      ],
      mapa: {
        'ges-atos-1': 'atributos', 'ges-atos-2': 'poderes', 'ges-atos-3': 'competencia', 'ges-atos-4': 'requisitos',
        'ges-atos-n1': 'agentes', 'ges-atos-n2': 'poderes', 'ges-atos-n3': 'competencia', 'ges-atos-n4': 'especies',
        'adm-atos-1': 'requisitos', 'adm-atos-2': 'desfazer', 'adm-atos-3': 'atributos', 'adm-atos-4': 'desfazer',
        'adm-atos-n1': 'atributos', 'adm-atos-n2': 'desfazer', 'adm-atos-n3': 'requisitos', 'adm-atos-n4': 'desfazer',
        'adm-poderes-1': 'poderes', 'adm-poderes-2': 'poderes', 'adm-poderes-3': 'poderes', 'adm-poderes-4': 'poderes',
        'adm-poderes-n1': 'competencia', 'adm-poderes-n2': 'competencia', 'adm-poderes-n3': 'poderes', 'adm-poderes-n4': 'poderes',
      },
      ligacoes: ['leg-9784', 'ges-direito', 'leg-8112-pad', 'leg-cf37'],
    },
    'ges-compras': {
      fichas: ['ges-compras'],
      titulo: 'Compras públicas: o caminho no setor de compras',
      edital: 'Específicas 402, item 20: Compras na Administração Pública, modalidades, dispensa e inexigibilidade (Lei 14.133/2021)',
      cargos: ['402'],
      tipo: 'lei',
      minutos: 8,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Um caso do setor de compras: qual a próxima fase, qual a modalidade, anula ou revoga.',
      antes: [
        'Depois de abertas as propostas, o que se confere primeiro: o preço ou os documentos de todos?',
        'Se a licitação tem um erro ilegal sem conserto, a autoridade revoga ou anula?',
      ],
      ideia: 'Comprar no serviço público é um **processo com ordem certa**: planejar, disputar (ou justificar por que não), conferir e só então a autoridade confirmar.',
      esquema: L(
        'Demanda do setor ► plano anual ► estudo técnico ► termo de referência + preço',
        '  ► parecer jurídico ► edital ► propostas ► julgamento ► habilitação ► recurso',
        '  ► autoridade superior: saneia | revoga | anula | adjudica e homologa',
        '  ► contrato ou ata de registro de preços'),
      termos: [
        ['Demanda', 'o pedido do setor que precisa de algo.'],
        ['Governança das contratações', 'o jeito de a direção avaliar, direcionar e acompanhar as compras.'],
        ['Adjudicar', 'atribuir o objeto ao vencedor.'],
        ['Homologar', 'a autoridade confirmar que o processo está regular.'],
        ['Saneamento', 'consertar falha que não estraga o processo.'],
        ['Fato superveniente', 'acontecimento novo, surgido depois.'],
        ['PNCP', 'Portal Nacional de Contratações Públicas, o site oficial das compras.'],
      ],
      secoes: [
        {
          id: 'objetivos', titulo: '1. Para que se licita e quem cuida', artigos: 'arts. 11 e 12',
          texto: L(
            'A licitação tem quatro **objetivos**:',
            '- proposta de resultado mais vantajoso, contando o **ciclo de vida** (compra, uso, manutenção, descarte);',
            '- igualdade e competição justa;',
            '- evitar sobrepreço, preço impossível de cumprir e superfaturamento;',
            '- incentivar inovação e **desenvolvimento nacional sustentável**.',
            'Vantajoso **não é** só o menor preço na etiqueta.',
            'A **alta administração** responde pela governança das contratações: gestão de riscos, controles internos e alinhamento ao planejamento e ao orçamento (art. 11, parágrafo único).',
            'Na rotina: documentos por escrito, atos de preferência digitais, firma reconhecida só se houver dúvida, e falha apenas formal não elimina o licitante (art. 12).'),
          pare: {
            p: 'Uma proposta veio sem uma rubrica numa página, mas o conteúdo é claro. O setor deve excluir a empresa?',
            r: 'Não. Exigência meramente formal que não compromete a análise não afasta o licitante (art. 12, III).',
          },
        },
        {
          id: 'preparatoria', titulo: '2. Antes do edital', artigos: 'arts. 18, 40 e 53',
          texto: L(
            'A fase preparatória é o **planejamento**. O estudo técnico preliminar mostra o problema e a melhor solução. Para **bens e serviços**, o detalhe vai no **termo de referência**; para **obras**, no projeto básico.',
            'Nas compras, o setor estima o **consumo anual**, usa registro de preços quando fizer sentido e observa:',
            '- **padronização**;',
            '- **parcelamento** (dividir em lotes), quando viável e vantajoso;',
            '- **responsabilidade fiscal**: conferir se cabe no orçamento (art. 40).',
            'Marca só se indica **por exceção justificada**, como padronização ou compatibilidade (art. 41).',
            'Ao final, o processo vai ao **jurídico**, que faz o controle prévio de legalidade (art. 53).'),
          pare: {
            p: 'O campus quer comprar notebooks em um lote único com impressoras e cadeiras. Que princípio vale examinar?',
            r: 'O parcelamento: dividir em lotes quando for viável e vantajoso, ampliando a competição (art. 40).',
          },
        },
        {
          id: 'rito', titulo: '3. A disputa', artigos: 'art. 17',
          texto: L(
            'Ordem: **preparatória, divulgação do edital, propostas e lances, julgamento, habilitação, recursal e homologação**.',
            'Julga-se primeiro e só depois se conferem os documentos. A habilitação **pode** ser antecipada com ato motivado **e** previsão no edital.',
            'Se o edital previr, a Administração pode pedir **amostra ou prova de conceito** (um teste) do licitante **provisoriamente vencedor**.',
            'A forma é de preferência eletrônica; a presencial precisa de motivo, com sessão em ata e gravada.'),
          pare: {
            p: 'O setor quer exigir amostra de todos os licitantes durante o julgamento. Pode?',
            r: 'Não. No julgamento, a amostra fica restrita ao provisoriamente vencedor (arts. 17, § 3º, e 41, parágrafo único).',
          },
        },
        {
          id: 'escolha', titulo: '4. Que caminho usar', artigos: 'arts. 28, 74, 75 e 78',
          texto: 'Primeiro pergunte se há o que disputar. Há cinco modalidades e não se pode criar nem combinar (art. 28). Procedimentos auxiliares (credenciamento, pré-qualificação, manifestação de interesse, **registro de preços** e registro cadastral) ajudam, mas **não são modalidades** (art. 78).',
          quadro: {
            cab: ['Necessidade', 'Caminho'],
            linhas: [
              ['bem ou serviço comum', 'pregão'],
              ['obra ou serviço especial', 'concorrência'],
              ['trabalho técnico ou artístico com prêmio', 'concurso'],
              ['vender bem', 'leilão'],
              ['solução que o órgão não sabe definir', 'diálogo competitivo (restrito)'],
              ['competição impossível', 'inexigibilidade'],
              ['competição possível, mas a lei libera', 'dispensa'],
            ],
          },
          pare: {
            p: 'A urgência de um reparo torna a licitação inexigível?',
            r: 'Não. Emergência é caso de dispensa (art. 75, VIII): há quem dispute, mas a lei libera.',
          },
        },
        {
          id: 'encerramento', titulo: '5. O fim: o que a autoridade pode fazer', artigos: 'art. 71',
          texto: L(
            'Depois de julgamento, habilitação e recursos, o processo sobe à autoridade superior. São quatro saídas, no quadro da lei abaixo.',
            'Ilegalidade **com** conserto: volta para saneamento. **Sem** conserto: anulação. **Conveniência**, por fato novo comprovado: revogação. Tudo certo: adjudicação e homologação.',
            'Antes de anular **ou** revogar, os interessados devem ser ouvidos. Quem anula aponta os atos viciados e manda apurar a responsabilidade.'),
          lei: [{ ref: 'Art. 71', texto: '... a autoridade superior, que poderá: I - determinar o retorno dos autos para **saneamento** de irregularidades; II - **revogar** a licitação por motivo de **conveniência e oportunidade**; III - proceder à **anulação** ..., sempre que presente **ilegalidade insanável**; IV - **adjudicar** o objeto e **homologar** a licitação.' }],
          pare: {
            p: 'O corte do orçamento, anunciado depois do edital, torna a compra inoportuna. Anula ou revoga?',
            r: 'Revoga: não há ilegalidade, há fato superveniente comprovado (art. 71, § 2º), ouvidos os interessados.',
          },
        },
      ],
      vizinho: 'O detalhe de agentes, modalidades e contratação direta está nas entradas de Legislação sobre a Lei 14.133. Aqui o foco é o **caminho do processo**. Dispensa e inexigibilidade também passam por controle jurídico, salvo hipóteses que a autoridade jurídica dispense.',
      caso: { titulo: 'No IF: cadeiras para as salas novas', passos: [
        'A coordenação envia a demanda: 200 cadeiras. O setor confere se está no plano anual.',
        'O estudo técnico compara comprar, reformar e aderir a uma ata existente. Decide comprar por registro de preços.',
        'O termo de referência descreve a cadeira por padrões de mercado, sem marca: é bem comum, **pregão**.',
        'O jurídico analisa, o edital é divulgado, vêm propostas e lances.',
        'A primeira colocada envia amostra, como previa o edital. Aprovada, confere-se a habilitação.',
        'Armadilha: alguém propõe homologar antes de julgar o recurso de uma concorrente. A ordem é recurso **antes** da homologação.',
      ] },
      banca: [
        ['anular ↔ revogar', 'ilegalidade insanável ↔ fato novo e conveniência.'],
        ['"revogar sem ouvir ninguém"', 'falso: há manifestação prévia nos dois casos.'],
        ['julgamento ↔ habilitação', 'na regra, o preço vem antes dos documentos.'],
        ['modalidade ↔ procedimento auxiliar', 'registro de preços e credenciamento são auxiliares.'],
        ['termo de referência ↔ projeto básico', 'bens e serviços ↔ obras.'],
        ['"vantajoso é o menor preço"', 'incompleto: conta o ciclo de vida.'],
      ],
      macete: '**Ilegal se anula, inoportuno se revoga, consertável se saneia.**',
      checagem: [
        { tipo: 'escolha', p: 'Quem responde pela governança das contratações?', alts: ['a alta administração do órgão', 'o pregoeiro', 'o fiscal do contrato', 'o licitante vencedor'], porque: 'Art. 11, parágrafo único.', secao: 'objetivos' },
        { tipo: 'vf', p: 'O parecer jurídico faz controle prévio de legalidade ao fim da fase preparatória.', certa: true, porque: 'Art. 53.', secao: 'preparatoria' },
        { tipo: 'completar', p: 'Na ordem normal, depois da habilitação vem a fase ___.', alts: ['recursal', 'de julgamento', 'preparatória', 'de divulgação do edital'], porque: 'Art. 17: habilitação, recursal, homologação.', secao: 'rito' },
        { tipo: 'vf', p: 'O credenciamento é a sexta modalidade de licitação.', certa: false, porque: 'É procedimento auxiliar (art. 78); as modalidades são cinco.', secao: 'escolha' },
        { tipo: 'escolha', p: 'Descoberto vício insanável depois dos recursos, a autoridade deve:', alts: ['anular, ouvindo antes os interessados', 'revogar, por conveniência', 'homologar e apurar depois', 'devolver para saneamento'], porque: 'Art. 71, III e § 3º.', secao: 'encerramento' },
        { tipo: 'escolha', p: 'Indicar marca no edital de bens é:', alts: ['exceção, com justificativa formal', 'regra, para garantir qualidade', 'proibido em qualquer hipótese', 'escolha livre do requisitante'], porque: 'Art. 41, I.', secao: 'preparatoria' },
      ],
      mapa: {
        'ges-compras-1': 'escolha', 'ges-compras-2': 'rito', 'ges-compras-3': 'objetivos', 'ges-compras-4': 'escolha',
        'ges-compras-n1': 'escolha', 'ges-compras-n2': 'encerramento', 'ges-compras-n3': 'rito', 'ges-compras-n4': 'escolha', 'ges-compras-n5': 'escolha',
      },
      ligacoes: ['leg-14133-gerais', 'leg-14133-mod', 'leg-14133-inex', 'ges-pregao'],
    },
    'ges-pregao': {
      fichas: ['ges-pregao'],
      titulo: 'Pregão eletrônico (Decreto 10.024/2019)',
      edital: 'Específicas 402, item 20: ... Lei Federal nº 14.133/21 e Decreto Federal nº 10.024/2019',
      cargos: ['402'],
      tipo: 'lei',
      minutos: 9,
      conferido: 'planalto.gov.br em 2026-12-22 (Decreto 10.024 e Lei 14.133)',
      naProva: 'Prazos, quem decide (pregoeiro ou autoridade), o que o pregão não alcança e os modos de disputa.',
      antes: [
        'Dá para contratar a construção de um bloco por pregão eletrônico?',
        'Quem perdeu o pregão pode pensar três dias antes de dizer que vai recorrer?',
      ],
      ideia: 'Pregão é a disputa por **lances** para comprar **bens e serviços comuns**; no eletrônico, tudo passa pelo sistema, conduzido pelo **pregoeiro**.',
      esquema: L(
        'Aviso no Diário Oficial e no site',
        '  ► esclarecimento/impugnação (até 3 dias úteis antes)',
        '  ► propostas + documentos pelo sistema (mínimo 8 dias úteis)',
        '  ► lances ► negociação ► julgamento ► habilitação ► vencedor',
        '  ► intenção de recorrer (imediata) ► razões (3 dias)',
        '  ► adjudicação ► homologação'),
      termos: [
        ['Pregoeiro', 'o servidor que conduz a sessão do pregão.'],
        ['Lance', 'nova oferta, menor (ou com desconto maior), feita durante a disputa.'],
        ['Impugnar', 'contestar o edital, apontando algo errado.'],
        ['SICAF', 'cadastro federal de fornecedores, onde já ficam documentos.'],
        ['Contrarrazões', 'a resposta das outras empresas ao recurso.'],
        ['Decadência', 'perda do direito por não agir na hora.'],
        ['Certame', 'a licitação em andamento.'],
      ],
      secoes: [
        {
          id: 'alcance', titulo: '1. Para que serve e para que não serve', artigos: 'arts. 1º, 3º, 4º e 7º',
          texto: L(
            'O decreto vale para a administração federal e torna o pregão eletrônico **obrigatório** na administração direta, autarquias, fundações e fundos especiais. O presencial é exceção justificada.',
            '**Bem ou serviço comum:** padrões de desempenho e qualidade definidos objetivamente pelo edital, com especificações usuais de mercado. Inclui **serviço comum de engenharia**.',
            '**Não se aplica** a: **obras**; **locações imobiliárias e alienações** (vendas); **bens e serviços especiais**, inclusive de engenharia.',
            'Critérios de julgamento: **menor preço** ou **maior desconto**.',
            'Atenção à data: o decreto regulamentou a lei antiga do pregão (10.520), já revogada. O edital do concurso o cita. Se a questão nomear o decreto, responda por ele; se nomear a Lei 14.133, pela lei.'),
          pare: {
            p: 'Alugar um galpão para o almoxarifado e pintar as paredes do bloco: qual deles pode ir por pregão?',
            r: 'Só a pintura, como serviço comum de engenharia. Locação imobiliária está fora (art. 4º).',
          },
        },
        {
          id: 'atores', titulo: '2. Quem faz o quê', artigos: 'arts. 13, 16 e 17',
          texto: L(
            'O pregoeiro e a equipe de apoio são **servidores do órgão** que licita; a **maioria** da equipe é de cargo efetivo.',
            'O pregoeiro conduz a sessão, **decide impugnações e esclarecimentos**, julga proposta e habilitação, conserta falhas que não mudam a substância e recebe os recursos.'),
          quadro: {
            cab: ['Ato', 'Sem recurso', 'Com recurso mantido'],
            linhas: [
              ['Decide o recurso', 'não há', 'autoridade competente'],
              ['Adjudica', 'pregoeiro', 'autoridade competente'],
              ['Homologa', 'autoridade competente', 'autoridade competente'],
            ],
          },
          pare: {
            p: 'Ninguém recorreu. O pregoeiro pode homologar?',
            r: 'Não. Ele adjudica e propõe a homologação; quem homologa é a autoridade competente (arts. 45 e 46).',
          },
        },
        {
          id: 'prazos', titulo: '3. Antes da sessão', artigos: 'arts. 20 a 26',
          texto: L(
            'A fase externa começa com o **aviso no Diário Oficial da União e no site** do órgão.',
            '- **Esclarecimento e impugnação:** até **3 dias úteis** antes da sessão; resposta em **2 dias úteis**. A impugnação **não suspende** a licitação, salvo decisão motivada.',
            '- **Propostas e habilitação:** prazo mínimo de **8 dias úteis** da publicação do aviso.',
            '- O envio é **exclusivamente pelo sistema**, até a abertura da sessão. Até lá, dá para retirar ou trocar.'),
          lei: [{ ref: 'Art. 24', texto: '**Qualquer pessoa** poderá impugnar os termos do edital do pregão, por meio eletrônico, na forma prevista no edital, até **três dias úteis** anteriores à data fixada para abertura da sessão pública.' }],
          pare: {
            p: 'Um professor que não representa empresa nenhuma acha o edital restritivo. Pode impugnar?',
            r: 'Pode: qualquer pessoa, até 3 dias úteis antes da sessão (art. 24).',
          },
        },
        {
          id: 'lances', titulo: '4. Os lances', artigos: 'arts. 30 a 33',
          texto: L(
            'O licitante só oferece valor **melhor que o seu último lance**. Não valem lances iguais: fica o primeiro registrado. Todos veem o **menor valor**, sem saber de quem é.'),
          quadro: {
            cab: ['', 'Aberto', 'Aberto e fechado'],
            linhas: [
              ['Etapa inicial', '10 minutos', '15 minutos'],
              ['Depois', 'prorroga 2 minutos se houver lance nos 2 últimos', 'aviso de fechamento e até 10 minutos aleatórios'],
              ['Final', 'encerra quando ninguém mais oferta', 'lance fechado, em até 5 minutos'],
              ['Quem vai ao final', 'todos seguem', 'o melhor e os que estão até 10% acima'],
            ],
          },
          pare: {
            p: 'No modo aberto e fechado, só o primeiro e um concorrente estão na faixa de 10%. Quem mais pode dar o lance final?',
            r: 'Faltando o mínimo de três, entram os melhores seguintes, até o máximo de três (art. 33, § 3º).',
          },
        },
        {
          id: 'julgamento', titulo: '5. Depois dos lances', artigos: 'arts. 38, 39 e 43',
          texto: L(
            'O pregoeiro **deve** enviar contraproposta ao melhor colocado para tentar melhorar o preço, sem mudar as condições do edital. O vencedor provisório manda a proposta ajustada em prazo de **no mínimo 2 horas**.',
            'Depois, examina a proposta (objeto e preço máximo) e **verifica a habilitação**, em regra pelo SICAF. Se falhar, passa ao próximo da fila. Atendido o edital, declara o vencedor.'),
          pare: {
            p: 'O primeiro colocado está com certidão irregular. O pregão é cancelado?',
            r: 'Não. O pregoeiro examina a proposta seguinte, na ordem de classificação (art. 43, § 4º).',
          },
        },
        {
          id: 'recurso', titulo: '6. Recurso', artigos: 'art. 44',
          texto: L(
            'Declarado o vencedor, quem quiser recorrer manifesta a intenção **de imediato**, no sistema, no prazo dado na sessão. Depois tem **3 dias** para as razões; os outros, **3 dias** para contrarrazões.',
            'Sem a manifestação imediata, há **decadência** e o pregoeiro adjudica.',
            'Na Lei 14.133, o desenho é parecido: intenção imediata e razões em **3 dias úteis** (art. 165).'),
          pare: {
            p: 'A empresa ficou calada na sessão e protocola recurso dois dias depois. Vale?',
            r: 'Não. Faltou a intenção imediata; perdeu o direito (art. 44, § 3º).',
          },
        },
      ],
      vizinho: '**Dispensa eletrônica** é contratação direta com disputa simplificada no sistema; não é pregão. No **registro de preços**, o pregão forma uma ata para compras futuras.',
      caso: { titulo: 'No IF: pregão de material de limpeza', passos: [
        'O setor junta estudo, termo de referência, planilha de preço, edital e parecer jurídico.',
        'Publica o aviso em 3 de março no Diário Oficial e no site. A sessão é marcada respeitando ao menos 8 dias úteis.',
        'Uma empresa pede esclarecimento a tempo; o pregoeiro responde em 2 dias úteis, e a resposta vincula todos.',
        'Após os lances, o pregoeiro negocia. Armadilha: a empresa propõe baixar o preço se puder entregar em prazo maior. **Não pode**: condição diferente do edital.',
        'Verificada a habilitação, declara o vencedor. Ninguém manifesta intenção de recorrer: o pregoeiro adjudica.',
        'A autoridade homologa e o contrato é assinado.',
      ] },
      banca: [
        ['"o pregão vale para obra simples"', 'falso: obra está fora.'],
        ['3 dias úteis ↔ 2 dias úteis', 'pedir (impugnar, esclarecer) ↔ responder.'],
        ['intenção ↔ razões', 'imediata ↔ 3 dias.'],
        ['10 minutos ↔ 15 minutos', 'aberto ↔ aberto e fechado.'],
        ['pregoeiro ↔ autoridade', 'adjudica sem recurso ↔ homologa sempre.'],
        ['"documentos por e-mail"', 'falso: só pelo sistema.'],
      ],
      macete: '**3 para pedir, 8 para propor, 3 para recorrer.**',
      checagem: [
        { tipo: 'escolha', p: 'Fica fora do pregão eletrônico do Decreto 10.024:', alts: ['construção de um prédio', 'compra de resmas', 'serviço de limpeza', 'serviço comum de engenharia'], porque: 'Obras estão excluídas (art. 4º, I).', secao: 'alcance' },
        { tipo: 'vf', p: 'A equipe de apoio pode ser formada só por pessoas de fora do órgão.', certa: false, porque: 'São servidores do órgão, na maioria efetivos (art. 16).', secao: 'atores' },
        { tipo: 'completar', p: 'O prazo para propostas e documentos não pode ser inferior a ___ dias úteis.', alts: ['oito', 'três', 'cinco', 'quinze'], porque: 'Art. 25.', secao: 'prazos' },
        { tipo: 'escolha', p: 'No modo aberto, a prorrogação automática ocorre quando há lance:', alts: ['nos dois últimos minutos', 'nos cinco últimos minutos', 'igual ao menor valor', 'do primeiro colocado, apenas'], porque: 'Prorroga por 2 minutos, sucessivamente (art. 32).', secao: 'lances' },
        { tipo: 'vf', p: 'O pregoeiro pode negociar condições diferentes do edital se o preço cair.', certa: false, porque: 'É vedado (art. 38).', secao: 'julgamento' },
        { tipo: 'escolha', p: 'Sem manifestação imediata da intenção de recorrer, o licitante:', alts: ['perde o direito de recorrer', 'ainda tem 3 dias para isso', 'recorre direto à autoridade', 'tem o pregão suspenso em seu favor'], porque: 'Art. 44, § 3º: decadência.', secao: 'recurso' },
      ],
      mapa: {
        'ges-pregao-1': 'alcance', 'ges-pregao-2': 'julgamento', 'ges-pregao-3': 'alcance', 'ges-pregao-4': 'prazos',
        'ges-pregao-n1': 'recurso', 'ges-pregao-n2': 'lances', 'ges-pregao-n3': 'atores', 'ges-pregao-n4': 'prazos',
      },
      ligacoes: ['ges-compras', 'leg-14133-mod', 'leg-14133-gerais'],
    },
    'ges-contratos': {
      fichas: ['ges-contratos', 'adm-fiscalizacao'],
      titulo: 'Gestão e fiscalização de contratos',
      edital: 'Específicas 402, item 21: Gestão e fiscalização de contratos; Específicas 305, item 6: acompanhamento da execução contratual e recebimento',
      cargos: ['402', '305'],
      tipo: 'lei-extensa',
      minutos: 13,
      conferido: 'Lei 14.133 e Decreto 11.246 (com alterações do Decreto 13.031/2026) no planalto.gov.br em 2026-12-22',
      naProva: 'O que o fiscal faz num caso, os limites de 25% e 50%, quem recebe o objeto e o alcance de cada sanção. Se preferir, leia em 2 sessões: seções 1 a 4 e 5 a 7.',
      antes: [
        'Se o órgão fiscaliza o contrato, a empresa passa a responder menos pelos danos?',
        'Numa reforma, a Administração pode cortar metade dos serviços sem acordo?',
      ],
      ideia: 'Assinado o contrato, a Administração **acompanha, registra e cobra**: o fiscal olha de perto, o gestor coordena, e mudanças, recebimento e punição seguem regras.',
      esquema: L(
        'Contrato assinado ► gestor e fiscais designados ► execução',
        '  fiscal: anota ► manda corrigir ► leva acima o que não pode decidir',
        '  mudança: aditivo (limites) | simples registro: apostila',
        '  fim: recebimento provisório ► definitivo ► pagamento',
        '  falha da empresa: advertência | multa | impedimento | inidoneidade'),
      termos: [
        ['Preposto', 'o representante da empresa no local do serviço.'],
        ['Unilateral', 'decidido só pela Administração, sem precisar do acordo da empresa.'],
        ['Aditivo', 'documento que altera o contrato.'],
        ['Apostila', 'anotação simples no contrato, para o que não é alteração.'],
        ['Equilíbrio econômico-financeiro', 'a proporção combinada entre o que a empresa faz e o que recebe.'],
        ['A suas expensas', 'por conta própria, pagando do próprio bolso.'],
        ['Inexecução', 'não cumprir o contrato, no todo ou em parte.'],
      ],
      secoes: [
        {
          id: 'instrumento', titulo: '1. Contrato, poderes e duração', artigos: 'arts. 95, 98, 104, 106 e 107',
          texto: L(
            'O **termo de contrato** é obrigatório, mas pode ser trocado por outro instrumento (nota de empenho, ordem de serviço) na **dispensa por valor** e nas **compras de entrega imediata e integral**, sem obrigação futura (art. 95).',
            'A lei dá à Administração prerrogativas (art. 104): **modificar** e **extinguir** unilateralmente, **fiscalizar**, **punir** e, em casos de risco, **ocupar** bens e usar pessoal ligados ao contrato. As cláusulas econômico-financeiras não mudam sem a concordância do contratado.',
            'A **garantia**, quando exigida, vai até 5% do valor inicial, podendo chegar a 10% com justificativa (art. 98).',
            'Também há regras de forma: o **contrato verbal é nulo**, salvo pequenas compras ou serviços de pronto pagamento (até R$ 13.098,41 em 2026). Todo contrato traz, entre outras cláusulas, objeto, preço, reajuste, prazos, **crédito orçamentário** e sanções (arts. 92 e 95, § 2º).',
            'Serviços e fornecimentos **contínuos** (necessidade permanente, como limpeza) podem ser contratados por até **5 anos** e prorrogados até o máximo de **10** (arts. 106 e 107).'),
          pare: {
            p: 'O campus compra 30 cadeiras com entrega única e sem assistência futura. Precisa de termo de contrato?',
            r: 'Não necessariamente: compra com entrega imediata e integral permite outro instrumento, como a nota de empenho (art. 95, II).',
          },
        },
        {
          id: 'designacao', titulo: '2. Gestor e fiscal', artigos: 'arts. 7º e 117; Decreto 11.246',
          texto: L(
            'São designados agentes, de preferência do **quadro permanente**, com atribuição ou formação compatível e **sem parentesco até o 3º grau** com contratado habitual. Vale a **segregação de funções**: não acumular tarefas sujeitas a risco.',
            'No **Decreto 11.246**, quem vai ser gestor ou fiscal é avisado antes da designação. Na escolha, pesam o cargo, a complexidade, a quantidade de contratos por pessoa e a capacidade (art. 8º).',
            'No decreto federal, o encargo de gestor ou fiscal **não pode ser recusado**; se faltar capacidade técnica, o servidor comunica o superior (art. 11).'),
          quadro: {
            cab: ['Papel', 'Faz o quê'],
            linhas: [
              ['Gestor', 'coordena a fiscalização, cuida de prorrogação, alteração, pagamento e sanção'],
              ['Fiscal técnico', 'confere quantidade, qualidade, prazo e modo'],
              ['Fiscal administrativo', 'confere habilitação, obrigações trabalhistas e fiscais, prazos e garantias'],
              ['Fiscal setorial', 'acompanha quando o serviço ocorre em vários locais'],
            ],
          },
          pare: {
            p: 'Um servidor diz que não aceita ser fiscal porque "não é obrigado". Está certo?',
            r: 'Não. O encargo não pode ser recusado; limitações técnicas devem ser comunicadas ao superior (Decreto 11.246, art. 11).',
          },
        },
        {
          id: 'fiscal', titulo: '3. O dever do fiscal', artigos: 'art. 117',
          texto: L(
            'A execução é acompanhada por **um ou mais fiscais especialmente designados**, ou substitutos. O fiscal:',
            '- **anota em registro próprio todas as ocorrências** e manda regularizar faltas e defeitos;',
            '- **informa os superiores, em tempo hábil**, o que passa da sua competência;',
            '- conta com o **jurídico e o controle interno** para tirar dúvidas.',
            'Na prática, o registro é a prova: data, o que houve, o que se pediu e o prazo dado. Sem registro, fica difícil punir a empresa ou defender o próprio fiscal.',
            'Pode haver **terceiros** contratados para ajudar. Eles respondem de forma **objetiva** (sem discutir culpa) pela verdade das informações, assinam sigilo e **não exercem atribuição exclusiva** de fiscal. O fiscal **continua responsável**, nos limites das informações recebidas.'),
          lei: [
            { ref: 'Art. 117, § 1º', texto: 'O fiscal do contrato anotará em registro próprio **todas as ocorrências** relacionadas à execução do contrato, **determinando o que for necessário** para a regularização das faltas ou dos defeitos observados.' },
            { ref: 'Art. 117, § 2º', texto: 'O fiscal do contrato informará a seus superiores, **em tempo hábil** para a adoção das medidas convenientes, a situação que demandar decisão ou providência que ultrapasse sua competência.' },
          ],
          pare: {
            p: 'A empresa corrigiu a falha na mesma hora, após conversa. O fiscal ainda registra?',
            r: 'Sim. A lei manda anotar todas as ocorrências (art. 117, § 1º).',
          },
        },
        {
          id: 'contratado', titulo: '4. As obrigações da empresa', artigos: 'arts. 118 a 121',
          texto: L(
            '- Manter **preposto aceito pela Administração** no local da obra ou serviço.',
            '- **Reparar, corrigir ou substituir, a suas expensas**, o que tiver defeito.',
            '- **Responder pelos danos** à Administração ou a terceiros; a fiscalização **não exclui nem reduz** essa responsabilidade.',
            '- Pagar encargos trabalhistas, previdenciários, fiscais e comerciais. Se não pagar, a dívida **em regra não passa** à Administração.',
            'A exceção é o serviço contínuo com **dedicação exclusiva de mão de obra** (empregados à disposição do órgão): a Administração responde **solidariamente** pelos encargos **previdenciários** e **subsidiariamente** (só depois da empresa) pelos **trabalhistas**, se houver **falha na fiscalização** (art. 121, § 2º).'),
          pare: {
            p: 'Um empregado da limpeza ficou sem salário, e o órgão nunca conferiu os comprovantes. O órgão pode responder?',
            r: 'Pode, de forma subsidiária, por ser dedicação exclusiva e haver falha na fiscalização (art. 121, § 2º).',
          },
        },
        {
          id: 'alteracoes', titulo: '5. Alterar o contrato', artigos: 'arts. 124 a 126, 130, 132 e 136',
          texto: L(
            '**Unilateralmente**, a Administração muda o projeto ou a quantidade. **Só por acordo** mudam garantia, regime de execução, forma de pagamento e o reequilíbrio por fato imprevisível.',
            'Exemplo do limite: contrato de R$ 200 mil permite acréscimo ou supressão de até R$ 50 mil; em reforma, o acréscimo vai a R$ 100 mil, mas a supressão segue em R$ 50 mil.',
            'A mudança unilateral **não pode transfigurar o objeto** e, se mexer nos encargos, o **equilíbrio** é restabelecido **no mesmo termo aditivo**.',
            'Em regra, a empresa só executa o novo depois do aditivo; na urgência justificada, formaliza-se em até **1 mês**.',
            '**Apostila** basta para reajuste previsto, atualização por atraso, mudança de nome da empresa e empenho.'),
          lei: [{ ref: 'Art. 125', texto: '... acréscimos ou supressões de até **25%** do valor inicial atualizado do contrato ... e, no caso de reforma de edifício ou de equipamento, o limite para os **acréscimos** será de **50%**.' }],
          pare: {
            p: 'A empresa mudou de razão social. É aditivo?',
            r: 'Não: basta apostila, porque não há alteração do contrato (art. 136, III).',
          },
        },
        {
          id: 'recebimento', titulo: '6. Recebimento', artigos: 'art. 140; Decreto 11.246, art. 25',
          texto: L(
            '**Obras e serviços:** provisório pelo **responsável pelo acompanhamento e fiscalização**; definitivo por **servidor ou comissão designada**. **Compras:** o provisório é sumário, com conferência depois; o definitivo, igual.',
            'No decreto federal, o provisório cabe aos fiscais, e o definitivo ao **gestor** ou à comissão.',
            'O objeto em desacordo **pode ser rejeitado** no todo ou em parte. Receber não apaga a responsabilidade pela solidez e segurança. Em **obra**, a empresa responde objetivamente por no mínimo **5 anos** (art. 140, § 6º).'),
          pare: {
            p: 'A obra foi recebida definitivamente e, no ano seguinte, a laje infiltra. A empresa está livre?',
            r: 'Não. Responde pela solidez e funcionalidade por no mínimo 5 anos (art. 140, § 6º).',
          },
        },
        {
          id: 'sancoes', titulo: '7. Sanções', artigos: 'arts. 156 e 158',
          texto: L(
            '**Advertência** só vale para inexecução **parcial** sem gravidade maior. A **multa** vai de **0,5% a 30%** do contrato, para qualquer infração, e pode **somar** com as outras. Punir não dispensa **reparar o dano**.',
            'Na dosagem, contam a gravidade, o caso concreto, agravantes e atenuantes, o dano e o programa de integridade da empresa (art. 156, § 1º).',
            'Impedimento e inidoneidade exigem processo por comissão de **2 ou mais servidores estáveis**, com **15 dias úteis** de defesa.'),
          quadro: {
            cab: ['', 'Impedimento', 'Inidoneidade'],
            linhas: [
              ['Alcance', 'só o ente que puniu', 'todos os entes'],
              ['Prazo', 'até 3 anos', 'de 3 a 6 anos'],
              ['Gravidade', 'média', 'alta: fraude, declaração falsa, corrupção'],
            ],
          },
          pare: {
            p: 'O Instituto Federal (União) impede uma empresa por 2 anos. Ela pode contratar com a prefeitura?',
            r: 'Pode: o impedimento vale no ente que puniu, a União. A inidoneidade alcançaria todos (art. 156, §§ 4º e 5º).',
          },
        },
      ],
      vizinho: '**Extinção** do contrato (art. 137) não é sanção: tem motivos próprios, como descumprimento, falência ou interesse público, sempre com contraditório e ampla defesa.',
      caso: { titulo: 'No IF: a reforma do laboratório', passos: [
        'Contrato de reforma de R$ 600 mil. Saem as portarias do gestor e dos fiscais.',
        'O fiscal técnico vê piso diferente do especificado: anota e manda trocar, por conta da empresa.',
        'Surge infiltração que pede reforço na parede. O fiscal não decide sozinho: informa o gestor a tempo.',
        'O reforço vira acréscimo de R$ 210 mil, dentro dos 50% da reforma (R$ 300 mil), com aditivo.',
        'Armadilha: a direção quer compensar cortando R$ 200 mil de outros itens. A supressão unilateral vai só até 25% (R$ 150 mil).',
        'Concluída a obra, há recebimento provisório pelo fiscal e definitivo pelo gestor ou comissão.',
      ] },
      banca: [
        ['gestor ↔ fiscal', 'coordena ↔ acompanha de perto.'],
        ['"a fiscalização reduz a culpa da empresa"', 'falso (art. 120).'],
        ['25% ↔ 50%', 'regra, para mais e para menos ↔ só acréscimo em reforma.'],
        ['aditivo ↔ apostila', 'altera ↔ só registra.'],
        ['provisório ↔ definitivo', 'quem fiscaliza ↔ servidor ou comissão designada.'],
        ['impedimento ↔ inidoneidade', 'um ente, até 3 anos ↔ todos, 3 a 6.'],
        ['"o terceiro contratado assume o lugar do fiscal"', 'falso: só assiste.'],
      ],
      macete: '**Fiscal: anota, manda corrigir, avisa o chefe.**',
      checagem: [
        { tipo: 'escolha', p: 'A situação que passa da competência do fiscal deve ser:', alts: ['informada aos superiores em tempo hábil', 'resolvida por ele e registrada depois', 'negociada só com o preposto', 'anotada para o fim do contrato'], porque: 'Art. 117, § 2º.', secao: 'fiscal' },
        { tipo: 'vf', p: 'Numa reforma, supressões unilaterais podem chegar a 50%.', certa: false, porque: 'Os 50% valem para acréscimos; a supressão segue em 25% (art. 125).', secao: 'alteracoes' },
        { tipo: 'completar', p: 'A multa não pode ser inferior a ___ nem superior a 30% do valor do contrato.', alts: ['0,5%', '2%', '5%', '10%'], porque: 'Art. 156, § 3º.', secao: 'sancoes' },
        { tipo: 'escolha', p: 'Contrato de R$ 300 mil, fornecimento comum. O acréscimo unilateral máximo é de:', alts: ['R$ 75 mil', 'R$ 150 mil', 'R$ 60 mil', 'R$ 90 mil'], porque: '25% de 300 mil = 75 mil (art. 125).', secao: 'alteracoes' },
        { tipo: 'vf', p: 'A empresa responde pelos danos a terceiros mesmo que a execução tenha sido fiscalizada.', certa: true, porque: 'Art. 120.', secao: 'contratado' },
        { tipo: 'escolha', p: 'O recebimento definitivo, segundo a Lei 14.133, cabe a:', alts: ['servidor ou comissão designada pela autoridade', 'preposto da empresa', 'qualquer servidor do setor', 'empresa contratada para apoiar o fiscal'], porque: 'Art. 140.', secao: 'recebimento' },
      ],
      mapa: {
        'ges-contratos-1': 'alteracoes', 'ges-contratos-2': 'alteracoes', 'ges-contratos-3': 'fiscal', 'ges-contratos-4': 'alteracoes',
        'ges-contratos-n1': 'alteracoes', 'ges-contratos-n2': 'alteracoes', 'ges-contratos-n3': 'sancoes', 'ges-contratos-n4': 'recebimento',
        'adm-fiscalizacao-1': 'fiscal', 'adm-fiscalizacao-2': 'fiscal', 'adm-fiscalizacao-3': 'fiscal', 'adm-fiscalizacao-4': 'fiscal',
        'adm-fiscalizacao-n1': 'contratado', 'adm-fiscalizacao-n2': 'fiscal', 'adm-fiscalizacao-n3': 'fiscal', 'adm-fiscalizacao-n4': 'designacao',
      },
      ligacoes: ['leg-14133-gerais', 'adm-recebimento', 'adm-contratacao', 'ges-compras'],
    },
    'adm-contratacao': {
      fichas: ['adm-contratacao'],
      titulo: 'Planejamento da contratação: do pedido ao edital',
      edital: 'Específicas 305, item 6: noções de planejamento das contratações; Específicas 402, item 20: termo de referência e projeto básico',
      cargos: ['305', '402'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'A descrição de um documento pedindo o nome dele: estudo, termo de referência, projeto básico ou executivo.',
      antes: [
        'Se há dinheiro no orçamento, o órgão pode pular o planejamento?',
        'Qual vem primeiro: o estudo da solução ou o termo de referência?',
      ],
      ideia: 'Antes de publicar qualquer edital, o órgão precisa saber **qual é o problema, qual a melhor solução, o que exatamente vai contratar e quanto deve custar**.',
      esquema: L(
        'Pedido do setor (formalização de demanda) ► plano de contratações anual',
        '  ► estudo técnico preliminar (problema e solução)',
        '      ├─ bens e serviços ► termo de referência',
        '      └─ obras ........... ► anteprojeto / projeto básico ► projeto executivo',
        '  ► orçamento estimado + análise de riscos ► edital'),
      termos: [
        ['Demanda', 'o pedido do setor que precisa de um bem, serviço ou obra.'],
        ['ETP', 'estudo técnico preliminar: o estudo que compara soluções.'],
        ['TR', 'termo de referência: a descrição completa do que se vai contratar (bens e serviços).'],
        ['Estimativa de preço', 'quanto o mercado cobra, apurado antes da disputa.'],
        ['Riscos', 'o que pode dar errado na licitação ou na execução.'],
        ['Ciclo de vida', 'tudo desde a compra até o descarte: uso, manutenção, consumo.'],
      ],
      secoes: [
        {
          id: 'plano', titulo: '1. O plano anual e a fase preparatória', artigos: 'arts. 12, VII, e 18',
          texto: L(
            'A partir dos pedidos dos setores, pode-se elaborar o **plano de contratações anual**, para **racionalizar** as compras, alinhar ao planejamento estratégico e **subsidiar as leis orçamentárias**. Ele é **divulgado ao público** em site oficial (art. 12, § 1º).',
            'A **fase preparatória** é caracterizada pelo **planejamento**. Ela se compatibiliza com o plano anual, quando houver, e com o orçamento.',
            'Nela entram, entre outros: necessidade, objeto, condições de execução e pagamento, orçamento estimado, edital, minuta do contrato, escolha da modalidade e do critério e **análise de riscos** (art. 18).'),
          pare: {
            p: 'A verba da biblioteca chegou em novembro e precisa ser usada logo. Dá para publicar o edital sem estudo?',
            r: 'Não. Ter orçamento não substitui o planejamento, que caracteriza a fase preparatória (art. 18).',
          },
        },
        {
          id: 'etp', titulo: '2. Estudo técnico preliminar', artigos: 'arts. 6º, XX, e 18, §§ 1º e 2º',
          texto: L(
            'É a **primeira etapa** do planejamento: mostra o interesse público e a **melhor solução**, e dá base ao anteprojeto, ao termo de referência ou ao projeto básico, se a contratação for viável.',
            'A lei lista treze elementos possíveis. **Cinco são obrigatórios** (os demais podem faltar, com justificativa):',
            '- descrição da necessidade;',
            '- estimativa das quantidades;',
            '- estimativa do valor;',
            '- justificativa para parcelar ou não;',
            '- conclusão sobre a adequação da contratação.',
            'Também aparece no estudo o **levantamento de mercado**: que alternativas existem (comprar, alugar, consertar) e por que escolher uma.'),
          pare: {
            p: 'O estudo para trocar os projetores não diz quantos são necessários nem explica a falta. Está válido?',
            r: 'Não. A estimativa de quantidades está entre os elementos obrigatórios (art. 18, § 2º).',
          },
        },
        {
          id: 'documentos', titulo: '3. Termo de referência e projetos', artigos: 'art. 6º, XXIII a XXVI',
          texto: 'O nome depende do **que** se contrata e do **nível de detalhe**. Em serviço comum de engenharia, se não houver prejuízo, o termo de referência ou o projeto básico pode bastar, dispensados os projetos (art. 18, § 3º).',
          quadro: {
            cab: ['Documento', 'Para quê'],
            linhas: [
              ['Termo de referência', 'bens e serviços: objeto, quantidades, prazo, execução, gestão, medição, pagamento, seleção, preço e orçamento'],
              ['Anteprojeto', 'subsídios para elaborar o projeto básico'],
              ['Projeto básico', 'define e dimensiona a obra ou serviço e permite avaliar custo e prazo'],
              ['Projeto executivo', 'detalha o básico para a execução completa da obra'],
            ],
          },
          lei: [{ ref: 'Art. 6º, XXVI', texto: 'projeto executivo: conjunto de elementos necessários e suficientes à **execução completa** da obra, com o detalhamento das soluções previstas no projeto básico ...' }],
          pare: {
            p: 'Um documento descreve como a limpeza será fiscalizada, medida e paga. Qual é?',
            r: 'O termo de referência, que traz o modelo de gestão e os critérios de medição e pagamento (art. 6º, XXIII).',
          },
        },
        {
          id: 'preco', titulo: '4. Quanto custa', artigos: 'art. 23',
          texto: L(
            'O valor estimado deve ser **compatível com o mercado**, considerando quantidades e economia de escala (comprar mais costuma baratear).',
            'Para bens e serviços, os parâmetros podem ser usados juntos ou separados:',
            '- painel ou banco de preços do PNCP;',
            '- contratações públicas parecidas, do último **1 ano**;',
            '- mídia especializada, tabelas e sites, com data e hora do acesso;',
            '- cotação com **no mínimo 3 fornecedores**, justificada a escolha, com orçamentos de no máximo **6 meses**;',
            '- base nacional de notas fiscais eletrônicas.',
            'O orçamento é feito **antes** da disputa: sem ele não há como saber se uma proposta está cara demais.'),
          pare: {
            p: 'O setor usou o orçamento de um único fornecedor, amigo da casa. Atende à lei?',
            r: 'Não. Na cotação direta são no mínimo 3, com justificativa da escolha (art. 23, § 1º, IV).',
          },
        },
      ],
      vizinho: 'O **fiscal** e o **gestor** atuam na execução, mas o planejamento já os prepara: o termo de referência descreve como o contrato será acompanhado, e o estudo aponta a capacitação necessária.',
      caso: { titulo: 'No IF: a água que acaba nos bebedouros', passos: [
        'A direção de ensino registra a demanda: falta água gelada em três blocos.',
        'O estudo compara comprar bebedouros, alugar ou consertar os antigos, com quantidades e custo de manutenção.',
        'Conclui pela compra com instalação. Antes, confere se a rede de água e de energia aguenta.',
        'O termo de referência descreve capacidade, garantia, local de entrega e recebimento, sem marca.',
        'O preço é estimado com contratações de outros órgãos e cotações. Armadilha: copiar o catálogo de um vendedor como se fosse o termo.',
        'Com riscos analisados e orçamento conferido, o edital segue ao jurídico.',
      ] },
      banca: [
        ['ETP ↔ TR', 'qual a melhor solução ↔ o que exatamente contratar.'],
        ['projeto básico ↔ executivo', 'define e dimensiona ↔ detalha para executar.'],
        ['"o termo de referência serve para obras"', 'como regra, é de bens e serviços.'],
        ['"o plano anual é sigiloso"', 'falso: é divulgado.'],
        ['"orçamento só depois das propostas"', 'falso: é da fase preparatória (pode ficar sigiloso, o que é outra coisa).'],
      ],
      macete: '**ETP pergunta "qual saída?"; TR responde "compre isto, assim".**',
      checagem: [
        { tipo: 'escolha', p: 'A primeira etapa do planejamento de uma contratação é constituída pelo:', alts: ['estudo técnico preliminar', 'termo de referência', 'projeto executivo', 'parecer jurídico'], porque: 'Art. 6º, XX.', secao: 'etp' },
        { tipo: 'vf', p: 'O plano de contratações anual deve ficar disponível ao público.', certa: true, porque: 'Art. 12, § 1º.', secao: 'plano' },
        { tipo: 'completar', p: 'Na pesquisa direta, são necessários no mínimo ___ fornecedores.', alts: ['três', 'dois', 'cinco', 'quatro'], porque: 'Art. 23, § 1º, IV.', secao: 'preco' },
        { tipo: 'escolha', p: 'Dimensionar a obra e permitir avaliar custo e prazo é função do:', alts: ['projeto básico', 'termo de referência', 'estudo técnico preliminar', 'plano anual'], porque: 'Art. 6º, XXV.', secao: 'documentos' },
        { tipo: 'vf', p: 'A análise de riscos só começa depois de assinado o contrato.', certa: false, porque: 'Ela integra a fase preparatória (art. 18, X).', secao: 'plano' },
        { tipo: 'escolha', p: 'Pode faltar no estudo, se houver justificativa:', alts: ['descrição de impactos ambientais', 'descrição da necessidade', 'estimativa do valor', 'conclusão sobre a adequação'], porque: 'Impactos não estão entre os cinco obrigatórios (art. 18, § 2º).', secao: 'etp' },
      ],
      mapa: {
        'adm-contratacao-1': 'etp', 'adm-contratacao-2': 'documentos', 'adm-contratacao-3': 'plano', 'adm-contratacao-4': 'plano',
        'adm-contratacao-n1': 'documentos', 'adm-contratacao-n2': 'etp', 'adm-contratacao-n3': 'plano', 'adm-contratacao-n4': 'documentos',
      },
      ligacoes: ['adm-contratacao-direta', 'ges-compras', 'leg-14133-gerais'],
    },
    'adm-contratacao-direta': {
      fichas: ['adm-contratacao-direta'],
      titulo: 'Qual caminho de compra: pregão, contratação direta ou registro de preços',
      edital: 'Específicas 305, item 6: procedimentos de aquisição de bens e serviços, conforme a Lei nº 14.133/2021',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 8,
      conferido: 'planalto.gov.br em 2026-12-22 (Lei 14.133 e Decreto 12.807/2025)',
      naProva: 'Um caso de compra pedindo o instrumento: pregão, dispensa, inexigibilidade ou registro de preços.',
      antes: [
        'Numa emergência, com várias empresas disponíveis, a licitação é inexigível?',
        'Quem registra preços é obrigado a comprar tudo?',
      ],
      ideia: 'Escolha o caminho por três perguntas: **dá para competir? a lei libera? a compra vai se repetir?**',
      esquema: L(
        'Dá para competir?',
        '├─ não ► inexigibilidade (art. 74)',
        '└─ sim ► a lei libera? (art. 75) ── sim ► dispensa',
        '          └─ não ► licitar: comum = pregão | obra/especial = concorrência',
        'Compra repetida e quantidade incerta? ► registro de preços (ata)'),
      termos: [
        ['Contratação direta', 'contratar sem licitação: dispensa ou inexigibilidade.'],
        ['Dispensa eletrônica', 'disputa simples no sistema para compras diretas de menor valor.'],
        ['Ata de registro de preços', 'documento que guarda preços e fornecedores para pedidos futuros.'],
        ['Órgão gerenciador', 'quem faz a licitação do registro e administra a ata.'],
        ['Adesão ("carona")', 'órgão que não participou usa a ata de outro.'],
        ['Vigência', 'o período em que o documento vale.'],
      ],
      secoes: [
        {
          id: 'modalidade', titulo: '1. Se vai licitar: qual modalidade', artigos: 'arts. 6º e 28',
          texto: 'A modalidade sai do **objeto**, não do valor.',
          quadro: {
            cab: ['Modalidade', 'Para quê', 'Critério'],
            linhas: [
              ['Pregão (obrigatório)', 'bens e serviços comuns', 'menor preço ou maior desconto'],
              ['Concorrência', 'obras, engenharia, bens e serviços especiais', 'preço, técnica, desconto, retorno econômico'],
              ['Concurso', 'trabalho técnico, científico ou artístico', 'melhor técnica ou conteúdo artístico'],
              ['Leilão', 'vender bens', 'maior lance'],
              ['Diálogo competitivo', 'solução que o órgão não sabe especificar', 'definido no edital'],
            ],
          },
          pare: {
            p: 'O campus quer contratar vigilância, descrita por padrões usuais de mercado, de valor alto. Qual modalidade?',
            r: 'Pregão: serviço comum, qualquer que seja o valor (art. 6º, XLI).',
          },
        },
        {
          id: 'direta', titulo: '2. Dispensa ou inexigibilidade', artigos: 'arts. 74 e 75',
          texto: L(
            '**Inexigível:** a competição é **inviável**: fornecedor exclusivo, artista consagrado, serviço técnico especializado de notória especialização, imóvel singular, credenciamento.',
            '**Dispensável:** daria para competir, mas a lei libera. Na rotina, os casos mais comuns são o **pequeno valor** (em 2026, menos de R$ 65.492,11 em compras e outros serviços; menos de R$ 130.984,20 em engenharia e manutenção de veículos), a **licitação deserta ou fracassada** e a **emergência**.',
            'Dispensa por valor é de preferência precedida de **aviso no site por no mínimo 3 dias úteis**, para receber propostas (art. 75, § 3º).',
            'Publicidade e divulgação **não** entram por inexigibilidade.'),
          pare: {
            p: 'O setor vai dispensar por valor e já tem um orçamento. Pode assinar no mesmo dia, sem divulgar nada?',
            r: 'O aviso de 3 dias úteis é a regra preferencial (art. 75, § 3º), e o ato da contratação tem de ser divulgado (art. 72, parágrafo único).',
          },
        },
        {
          id: 'emergencia', titulo: '3. Emergência e o processo', artigos: 'arts. 72 e 75, VIII',
          texto: L(
            'Na **emergência ou calamidade**, contrata-se **somente o necessário** para afastar o risco, em parcelas que terminem em até **1 ano** da ocorrência. **Vedadas** a prorrogação e a recontratação da empresa já contratada por esse motivo.',
            'Contratação direta não é contratação sem papel: demanda, estimativa e **justificativa de preço**, razão da escolha, habilitação, previsão orçamentária, pareceres quando for o caso e **autorização** da autoridade (art. 72).'),
          lei: [{ ref: 'Art. 75, VIII', texto: '... nos casos de **emergência ou de calamidade pública** ... e somente para aquisição dos bens necessários ao atendimento da situação ... no prazo máximo de **1 (um) ano** ..., **vedadas a prorrogação** dos respectivos contratos e a recontratação ...' }],
          pare: {
            p: 'Queimou o quadro elétrico. Pode-se aproveitar o contrato emergencial para trocar a iluminação de todo o campus?',
            r: 'Não. Só o necessário à emergência; o resto se planeja e licita (art. 75, VIII).',
          },
        },
        {
          id: 'registro', titulo: '4. Registro de preços', artigos: 'arts. 6º, XLV, e 82 a 86',
          texto: L(
            'Serve para compras **repetidas** ou de quantidade **incerta**. Faz-se por **pregão, concorrência ou contratação direta**. É **procedimento auxiliar**, não modalidade.',
            'A ata vale **1 ano**, prorrogável por igual período se o preço continuar vantajoso (art. 84).',
            'Ela **obriga o fornecedor** a entregar nas condições registradas, mas **não obriga a Administração** a comprar (art. 83).',
            'Outro órgão pode aderir (carona) com justificativa, preço compatível e aceite do gerenciador e do fornecedor: até **50%** por órgão e **o dobro** no total das adesões (art. 86).',
            'Órgão **federal não adere** a ata estadual, distrital ou municipal (§ 8º).'),
          pare: {
            p: 'O Instituto Federal quer aderir à ata de uma prefeitura com preço ótimo. Pode?',
            r: 'Não. Órgãos federais não aderem a atas estaduais, distritais ou municipais (art. 86, § 8º).',
          },
        },
      ],
      vizinho: 'Os casos de inexigibilidade e de dispensa, um a um, estão na entrada de Legislação sobre contratação direta. **Credenciamento** chama todos os interessados que aceitem as condições; não escolhe um vencedor.',
      caso: { titulo: 'No IF: três pedidos numa segunda-feira', passos: [
        'Toner, usado o ano todo em vários setores: registro de preços por pregão.',
        'Manutenção de um microscópio que só o fabricante faz, com atestado de exclusividade: inexigibilidade.',
        'Uma compra pequena de extensões elétricas, R$ 3 mil: verificar a soma do ano no mesmo ramo; cabendo no limite, dispensa com aviso.',
        'Armadilha: dividir o toner em várias dispensas para fugir do pregão. O limite considera o total da unidade no ano.',
        'Cada caminho vira processo, com preço justificado e autorização.',
      ] },
      banca: [
        ['inviável ↔ liberada', 'inexigibilidade ↔ dispensa.'],
        ['emergência', 'é dispensa, nunca inexigibilidade.'],
        ['"a ata obriga a Administração a comprar"', 'falso: obriga o fornecedor.'],
        ['"registro de preços é modalidade"', 'falso: procedimento auxiliar.'],
        ['pregão ↔ concorrência', 'comum ↔ obra e especial.'],
        ['pregão: critério', 'menor preço ou maior desconto, sem técnica.'],
      ],
      macete: '**Um só fornece: inexigível. Vários, mas a lei solta: dispensa. Compro sempre: ata.**',
      checagem: [
        { tipo: 'escolha', p: 'Contratar artista consagrado pela crítica, sem licitação, é:', alts: ['inexigibilidade', 'dispensa por valor', 'concurso', 'registro de preços'], porque: 'Art. 74, II: competição inviável.', secao: 'direta' },
        { tipo: 'vf', p: 'O pregão admite o critério de técnica e preço.', certa: false, porque: 'Só menor preço ou maior desconto (art. 6º, XLI).', secao: 'modalidade' },
        { tipo: 'completar', p: 'A ata de registro de preços vale ___, prorrogável por igual período.', alts: ['1 ano', '6 meses', '2 anos', '5 anos'], porque: 'Art. 84.', secao: 'registro' },
        { tipo: 'vf', p: 'O contrato de emergência pode ser prorrogado se o problema persistir.', certa: false, porque: 'A lei veda a prorrogação (art. 75, VIII).', secao: 'emergencia' },
        { tipo: 'escolha', p: 'Compra repetida, em quantidade que só se conhece ao longo do ano, pede:', alts: ['registro de preços', 'inexigibilidade', 'leilão', 'diálogo competitivo'], porque: 'Preços registrados para contratações futuras (art. 6º, XLV).', secao: 'registro' },
        { tipo: 'escolha', p: 'Não pode faltar no processo de contratação direta:', alts: ['justificativa de preço', 'sessão de lances presencial', 'comissão de três membros', 'edital no Diário Oficial'], porque: 'Art. 72, VII.', secao: 'emergencia' },
      ],
      mapa: {
        'adm-contratacao-direta-1': 'modalidade', 'adm-contratacao-direta-2': 'direta', 'adm-contratacao-direta-3': 'modalidade', 'adm-contratacao-direta-4': 'direta',
        'adm-contratacao-direta-n1': 'direta', 'adm-contratacao-direta-n2': 'emergencia', 'adm-contratacao-direta-n3': 'registro', 'adm-contratacao-direta-n4': 'modalidade',
      },
      ligacoes: ['leg-14133-inex', 'leg-14133-mod', 'adm-contratacao', 'ges-compras'],
    },
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
