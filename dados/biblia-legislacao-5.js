// Bíblia: entradas de leitura por assunto (lote 5: acessibilidade, Libras, ECA). Formato em .superpowers/revisao/guia-biblia.md.
// Artigos conferidos no planalto.gov.br em 22/12/2026, salvo o marcado com [não conferido].
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'leg-acess': {
      fichas: ['leg-acess'],
      titulo: 'Acessibilidade: os conceitos da Lei Brasileira de Inclusão',
      edital: 'Legislação, item 11: Acessibilidade (Lei 13.146/2015, arts. 2º a 9º)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 6,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Definições trocadas entre si: desenho universal, tecnologia assistiva, adaptação razoável e os tipos de barreira.',
      antes: [
        'Quem decide se alguém tem deficiência olha só o laudo do médico?',
        'Uma pessoa com o braço engessado pode ter algum direito de acessibilidade?',
      ],
      ideia: 'A **Lei Brasileira de Inclusão (LBI)** diz que a deficiência nasce do encontro entre um impedimento da pessoa e as **barreiras** à sua volta; por isso o dever é retirar as barreiras.',
      esquema: L(
        'impedimento de longo prazo + barreiras = participação obstruída',
        'Como se remove a barreira:',
        '  ├─ desenho universal: já nasce servindo a todos',
        '  ├─ tecnologia assistiva: apoio para a pessoa',
        '  └─ adaptação razoável: ajuste pedido no caso concreto',
        'Negar adaptação ou tecnologia assistiva = discriminação'),
      termos: [
        ['Impedimento', 'uma limitação no corpo, na mente ou nos sentidos.'],
        ['Barreira', 'qualquer coisa ou atitude que atrapalhe a pessoa de participar.'],
        ['Biopsicossocial', 'que olha o corpo, a cabeça e o ambiente social, e não só a doença.'],
        ['Ônus desproporcional', 'custo ou esforço exagerado para quem tem de fazer o ajuste.'],
        ['Ação afirmativa', 'vantagem criada para compensar desigualdade, como a reserva de vagas.'],
        ['Capacidade civil', 'poder de decidir e assinar por si os atos da própria vida.'],
      ],
      secoes: [
        {
          id: 'conceito', titulo: '1. Quem é pessoa com deficiência', artigos: 'art. 2º',
          texto: L(
            'São três peças, todas cobradas: impedimento de **longo prazo**; de natureza **física, mental, intelectual ou sensorial**; que, **em interação com barreiras**, pode obstruir a participação plena e efetiva na sociedade, em igualdade com os demais.',
            'Troca típica da banca: "curto prazo" ou "temporário" no lugar de "longo prazo".',
            'A avaliação, **quando necessária**, é **biopsicossocial** e feita por equipe **multiprofissional e interdisciplinar** (várias profissões trabalhando juntas). Ela considera:',
            '- os impedimentos nas funções e estruturas do corpo;',
            '- os fatores socioambientais, psicológicos e pessoais;',
            '- a limitação no desempenho de atividades;',
            '- a restrição de participação.',
            'O exame médico faz **parte** dessa avaliação, mas não é ela inteira.'),
          pare: {
            p: 'Um edital interno diz: "a deficiência será comprovada exclusivamente por perícia médica". O que está errado, pela LBI?',
            r: 'A avaliação é biopsicossocial, por equipe multiprofissional e interdisciplinar, e considera também o ambiente e a participação (art. 2º, § 1º).',
          },
        },
        {
          id: 'pares', titulo: '2. Os quatro nomes que a banca embaralha', artigos: 'art. 3º, I, II, III, VI e IX',
          texto: L(
            '**Acessibilidade** é o objetivo: poder usar espaços, transportes, informação e comunicação com **segurança e autonomia**, na cidade ou no campo. Os outros três do quadro são caminhos.',
            'Atenção: o desenho universal **não dispensa** a tecnologia assistiva; a lei diz que ele a **inclui**.',
            '**Mobilidade reduzida** é dificuldade de movimentação **permanente ou temporária**, por qualquer motivo. A lei cita: idoso, gestante, lactante (quem amamenta), pessoa com criança de colo e obeso. Ela reduz a mobilidade, a flexibilidade, a coordenação motora ou a percepção.'),
          quadro: {
            cab: ['Nome', 'Para quem', 'Quando', 'Exemplo'],
            linhas: [
              ['Desenho universal', 'todas as pessoas', 'desde o projeto', 'porta larga e automática'],
              ['Tecnologia assistiva (ajuda técnica)', 'PcD ou mobilidade reduzida', 'quando a pessoa precisa de apoio', 'lupa eletrônica'],
              ['Adaptação razoável', 'PcD, no caso concreto', 'depois de requerida', 'trocar a sala de uma turma para o térreo'],
            ],
          },
          pare: {
            p: 'Um campus compra uma cadeira de rodas motorizada para um servidor e, em outra obra, projeta balcões em duas alturas para qualquer público. Qual nome vai em cada caso?',
            r: 'Cadeira: tecnologia assistiva, apoio a uma pessoa. Balcão pensado para todos desde o projeto: desenho universal (art. 3º).',
          },
        },
        {
          id: 'barreiras', titulo: '3. As seis barreiras', artigos: 'art. 3º, IV',
          texto: L(
            'Barreira é entrave, obstáculo, **atitude ou comportamento**. Não precisa ser de concreto. O critério para classificar é **onde** ela está.',
            'O par mais trocado é urbanística × arquitetônica: rua e praça de um lado, prédio do outro. Arquitetônica vale para edifício **público e privado**.'),
          quadro: {
            cab: ['Barreira', 'Onde ou o quê'],
            linhas: [
              ['urbanística', 'vias e espaços públicos e privados abertos ao público ou de uso coletivo'],
              ['arquitetônica', 'edifícios públicos e privados'],
              ['nos transportes', 'sistemas e meios de transporte'],
              ['nas comunicações e informação', 'o que dificulta expressar ou receber mensagem'],
              ['atitudinal', 'atitude ou comportamento que prejudica a participação'],
              ['tecnológica', 'o que dificulta o acesso às tecnologias'],
            ],
          },
          pare: {
            p: 'Um chefe nunca passa tarefa importante ao servidor surdo porque "vai dar trabalho explicar". Que barreira é essa?',
            r: 'Atitudinal: é um comportamento que prejudica a participação em igualdade (art. 3º, IV, e).',
          },
        },
        {
          id: 'direitos', titulo: '4. Igualdade, capacidade e prioridade', artigos: 'arts. 4º, 6º e 9º',
          texto: L(
            '- **Discriminação** é distinção, restrição ou exclusão, **por ação ou omissão**, com o **propósito ou o efeito** de prejudicar direitos. Inclui recusar adaptação razoável ou tecnologia assistiva. Logo, não precisa de intenção: basta o efeito.',
            '- A pessoa com deficiência **não está obrigada** a usar o benefício da ação afirmativa.',
            '- A deficiência **não afeta a plena capacidade civil**: ela pode casar, ter união estável, decidir sobre filhos, conservar a fertilidade, e exercer guarda, tutela, curatela e adoção.',
            '- **Atendimento prioritário** (art. 9º): socorro, atendimento ao público, transporte, informação, **restituição do imposto de renda** e andamento de processos judiciais e administrativos.',
            '- O acompanhante ou atendente pessoal aproveita a prioridade, **menos** na restituição do imposto de renda e nos processos.',
            '- Em emergência, a prioridade segue o protocolo médico.'),
          lei: [
            { ref: 'Art. 9º, § 1º', texto: 'Os direitos previstos neste artigo são **extensivos** ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal, **exceto** quanto ao disposto nos incisos **VI e VII** deste artigo.' },
          ],
          pare: {
            p: 'A mãe que acompanha um aluno com deficiência pede que o processo administrativo dela, sobre outro assunto, passe na frente. Pode?',
            r: 'Não por esse motivo: a prioridade de tramitação não se estende ao acompanhante (art. 9º, § 1º).',
          },
        },
      ],
      vizinho: 'A ficha vizinha, das Leis 10.048 e 10.098, cuida de fila, vagas e obras. Aqui estão os conceitos da LBI; lá, a lista de quem tem prioridade inclui também doadores de sangue.',
      caso: {
        titulo: 'Aluno com baixa visão no técnico',
        passos: [
          'Um aluno pede provas com letra ampliada e um programa que amplia a tela.',
          'Ele tem impedimento sensorial de longo prazo; a letra miúda é barreira na informação.',
          'O programa é tecnologia assistiva; mudar o formato da prova a pedido é adaptação razoável.',
          'Armadilha: um setor responde que "a regra é igual para todos". Recusar adaptação ou tecnologia é discriminação (art. 4º, § 1º).',
          'Armadilha 2: exigir que ele entre por cota para ter o apoio. O apoio não depende disso, e ninguém é obrigado a usar ação afirmativa.',
        ],
      },
      banca: [
        ['longo prazo ↔ curto prazo', 'só o longo prazo caracteriza a deficiência'],
        ['desenho universal ↔ adaptação razoável', 'para todos desde o início × ajuste num caso concreto'],
        ['biopsicossocial ↔ médica', '"avaliação exclusivamente médica" é falsa'],
        ['urbanística ↔ arquitetônica', 'rua × prédio'],
      ],
      macete: '**Universal** = antes e para todos. **Assistiva** = junto da pessoa. **Razoável** = a pedido, sem custo exagerado.',
      checagem: [
        { tipo: 'escolha', p: 'Um guarda-corpo, um piso e uma sinalização planejados desde o início para qualquer usuário, sem versão especial, seguem o conceito de:', alts: ['desenho universal', 'adaptação razoável', 'tecnologia assistiva', 'ação afirmativa'], porque: 'Desenho universal dispensa adaptação ou projeto específico (art. 3º, II).', secao: 'pares' },
        { tipo: 'vf', p: 'Só existe discriminação se houver intenção de prejudicar a pessoa com deficiência.', certa: false, porque: 'Basta o propósito OU o efeito de prejudicar, por ação ou omissão (art. 4º, § 1º).', secao: 'direitos' },
        { tipo: 'completar', p: 'O impedimento que define a pessoa com deficiência é de ____ prazo.', alts: ['longo', 'curto', 'qualquer', 'médio'], porque: 'A lei fala em impedimento de longo prazo (art. 2º).', secao: 'conceito' },
        { tipo: 'escolha', p: 'Um site de matrícula que o leitor de tela não consegue ler traz principalmente barreira:', alts: ['nas comunicações e na informação', 'arquitetônica', 'urbanística', 'nos transportes'], porque: 'O que dificulta receber informação por sistema é barreira de comunicação e informação (art. 3º, IV, d).', secao: 'barreiras' },
        { tipo: 'vf', p: 'Uma pessoa com a perna imobilizada por dois meses pode ser considerada pessoa com mobilidade reduzida.', certa: true, porque: 'A dificuldade pode ser temporária e por qualquer motivo (art. 3º, IX).', secao: 'pares' },
        { tipo: 'vf', p: 'A pessoa com deficiência intelectual perde, só por isso, o direito de decidir se quer casar.', certa: false, porque: 'A deficiência não afeta a plena capacidade civil (art. 6º).', secao: 'direitos' },
      ],
      mapa: {
        'leg-acess-1': 'pares', 'leg-acess-2': 'pares', 'leg-acess-3': 'conceito', 'leg-acess-4': 'conceito',
        'leg-acess-n1': 'direitos', 'leg-acess-n2': 'direitos', 'leg-acess-n3': 'pares', 'leg-acess-n4': 'barreiras',
      },
      ligacoes: ['leg-acess-leis', 'leg-libras'],
    },
    'leg-acess-leis': {
      fichas: ['leg-acess-leis'],
      titulo: 'Prioridade no atendimento, vagas e obras acessíveis',
      edital: 'Legislação, item 11: Acessibilidade (Leis 10.048 e 10.098/2000; Decreto 5.296/2004)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Lista de quem tem prioridade, idade do idoso, porcentagens de vagas e o par rua × prédio.',
      antes: [
        'Doador de sangue pode passar na frente na fila?',
        'Quantas vagas reservadas um estacionamento com 30 vagas precisa ter?',
      ],
      ideia: 'A **Lei 10.048** diz **quem é atendido primeiro**; a **Lei 10.098** diz **como remover barreiras**; o **Decreto 5.296** regulamenta (detalha como cumprir) as duas.',
      esquema: L(
        'Lei 10.048/2000 ──► prioridade: fila, assentos, bancos',
        'Lei 10.098/2000 ──► barreiras: rua, prédio, transporte, comunicação',
        'Decreto 5.296/2004 ──► regulamenta as duas',
        '  ├─ tratamento diferenciado e atendimento imediato',
        '  └─ curso só abre com escola acessível'),
      termos: [
        ['Regulamentar', 'explicar em detalhe como uma lei será cumprida.'],
        ['Lactante', 'quem está amamentando.'],
        ['TEA (transtorno do espectro autista)', 'o nome que a lei usa para o autismo.'],
        ['Logradouro', 'rua, praça, calçada: espaço público de circulação.'],
        ['Mobiliário urbano', 'objetos postos na rua: semáforo, poste, lixeira, banco.'],
        ['Concessionária', 'empresa que presta serviço público por contrato com o governo.'],
      ],
      secoes: [
        {
          id: 'quem', titulo: '1. Quem tem prioridade', artigos: 'Lei 10.048, art. 1º',
          texto: L(
            'A lista atual tem nove grupos (alguns dividem a mesma linha abaixo):',
            '- pessoas com deficiência, com TEA e com mobilidade reduzida;',
            '- idosos com **60 anos ou mais**;',
            '- gestantes, lactantes e pessoas com criança de colo;',
            '- obesos;',
            '- **doadores de sangue**.',
            'O doador é o caso especial: só é atendido **depois de todos os outros** da lista e precisa de comprovante de doação, **válido por 120 dias**.',
            '**Acompanhantes e atendentes pessoais** são atendidos **junto** com o titular da prioridade.',
            'Cuidado: a redação antiga falava em 65 anos. Hoje são 60.'),
          lei: [
            { ref: 'Art. 1º, § 2º', texto: 'Os doadores de sangue terão direito a atendimento prioritário **após todos os demais** beneficiados [...], mediante apresentação de comprovante de doação, com validade de **120 (cento e vinte) dias**.' },
          ],
          pare: {
            p: 'Na fila da reitoria estão um doador com comprovante de 5 meses atrás e um homem de 61 anos. Quem tem prioridade?',
            r: 'Só o de 61 anos. O comprovante do doador passou dos 120 dias (art. 1º, § 2º).',
          },
        },
        {
          id: 'como', titulo: '2. Como se dá a prioridade', artigos: 'Lei 10.048, arts. 1º a 3º; Decreto 5.296, art. 6º',
          texto: L(
            '- Repartições públicas e concessionárias de serviços públicos: **atendimento prioritário**, com serviços individualizados, **tratamento diferenciado** e **atendimento imediato**.',
            '- **Instituições financeiras** também são obrigadas.',
            '- Pode haver guichê próprio. **Se não houver**, a pessoa é atendida logo depois que terminar o atendimento em andamento, **antes de qualquer outra**. "Imediato" não é interromper quem está sendo atendido.',
            '- Tratamento diferenciado inclui, entre outros: assentos preferenciais sinalizados; **mobiliário de atendimento adaptado à altura de quem usa cadeira de rodas**; intérprete ou pessoa capacitada em Libras; entrada de cão-guia, com a carteira de vacina do animal atualizada.',
            '- Na **emergência de saúde**, a prioridade depende da **avaliação médica** da gravidade.',
            '- No transporte coletivo há **assentos reservados e identificados** (art. 3º). A lista desse artigo não traz obesos nem doadores.'),
          pare: {
            p: 'Numa agência bancária sem caixa exclusivo, o caixa está no meio de um atendimento quando chega uma mulher com bebê no colo. Ela entra em qual momento?',
            r: 'Assim que o atendimento em curso acabar, antes de todos os demais (art. 1º, § 4º).',
          },
        },
        {
          id: 'barreiras', titulo: '3. Barreiras e obras', artigos: 'Lei 10.098, arts. 2º, 6º, 11, 17 e 18',
          texto: L(
            'A Lei 10.098 cuida de vias, mobiliário urbano, construção e reforma de edifícios, transporte e comunicação. Não é só "lei de prédio".',
            '- Prédio público ou privado de **uso coletivo**: ao menos **um acesso** sem barreiras, **um itinerário** acessível ligando as dependências e **um banheiro** acessível.',
            '- Banheiros químicos em evento: **10%** acessíveis, com pelo menos **1**.',
            '- O poder público deve eliminar barreiras de comunicação e formar intérpretes de braile, de linguagem de sinais e guias-intérpretes.'),
          quadro: {
            cab: ['Barreira', 'Onde'],
            linhas: [
              ['urbanística', 'vias e espaços públicos e privados abertos ao público ou de uso coletivo'],
              ['arquitetônica', 'edifícios públicos e privados'],
              ['nos transportes', 'sistemas e meios de transporte'],
              ['nas comunicações e informação', 'o que dificulta expressar ou receber mensagens e informações'],
            ],
          },
          pare: {
            p: 'Buraco na calçada e porta estreita da sala de aula: que barreira é cada um?',
            r: 'Calçada é via: urbanística. Porta está no edifício: arquitetônica (art. 2º, II).',
          },
        },
        {
          id: 'vagas', titulo: '4. Vagas e escolas', artigos: 'Lei 10.098, art. 7º; Decreto 5.296, arts. 24 e 25',
          texto: L(
            '**Vagas:** pelo menos **2%** do total, **no mínimo uma**, sinalizadas e perto do acesso de pedestres. A Lei 10.098 fala em veículos que transportem pessoa com deficiência **com dificuldade de locomoção**; o Decreto, em deficiência **física ou visual**.',
            'Conta: 2% de 400 = 8. Em 30 vagas, 2% dá 0,6: vale o mínimo de **1**.',
            '**Escolas** de qualquer nível, públicas ou privadas, devem dar acesso a **todos os ambientes**: salas, bibliotecas, auditórios, ginásios, laboratórios, lazer e sanitários.',
            'Para **autorizar, abrir ou renovar curso**, a instituição tem de **comprovar** três coisas:',
            '- cumpre as regras de acessibilidade (obras, urbanismo, comunicação e informação);',
            '- oferece ajudas técnicas a alunos, professores, servidores e empregados com deficiência ou mobilidade reduzida;',
            '- tem norma interna contra a discriminação, **com sanções**.'),
          lei: [
            { ref: 'Lei 10.098, art. 7º, parágrafo único', texto: 'As vagas [...] deverão ser em número equivalente a **dois por cento** do total, garantida, **no mínimo, uma** vaga [...].' },
          ],
          pare: {
            p: 'Um instituto quer renovar um curso. A biblioteca é acessível, mas não há regra interna sobre discriminação. Ele comprova o exigido?',
            r: 'Não. O ordenamento interno precisa ter normas contra a discriminação, com sanções (Decreto 5.296, art. 24, § 1º, III).',
          },
        },
      ],
      vizinho: 'A LBI (Lei 13.146) traz os conceitos e cita ainda barreiras atitudinais e tecnológicas. O Decreto 5.296 é anterior a ela e **não** a regulamenta: regulamenta as Leis 10.048 e 10.098.',
      caso: {
        titulo: 'Semana acadêmica no campus',
        passos: [
          'A comissão vai montar tendas na praça interna e alugar 30 banheiros químicos.',
          'Banheiros: 10% de 30 = 3 unidades acessíveis. Se os 10% dessem menos de 1, ainda assim haveria 1.',
          'No credenciamento, idosos, gestantes e pessoas com TEA passam na frente, com os acompanhantes.',
          'Um doador de sangue mostra comprovante válido: tem prioridade, mas depois dos demais beneficiados.',
          'Armadilha: a comissão acha que sem guichê próprio não há prioridade. Há: atende-se logo após o atendimento em curso.',
        ],
      },
      banca: [
        ['60 ↔ 65', 'idade do idoso na Lei 10.048 é 60'],
        ['2% ↔ 5%', 'vagas para PcD: 2%; 5% é o mínimo de brinquedos adaptados nos parques'],
        ['urbanística ↔ arquitetônica', 'rua × edifício; a frase falsa põe "vias" na arquitetônica'],
        ['"instituições financeiras estão dispensadas"', 'falso: a prioridade é assegurada em todas'],
      ],
      macete: '**10.048** = quem passa primeiro. **10.098** = o que precisa ser quebrado ou construído.',
      checagem: [
        { tipo: 'escolha', p: 'Um estacionamento público de 250 vagas reserva a pessoas com dificuldade de locomoção, no mínimo:', alts: ['5', '2', '10', '13'], porque: '2% de 250 = 5 (Lei 10.098, art. 7º).', secao: 'vagas' },
        { tipo: 'vf', p: 'Quem acompanha uma pessoa idosa é atendido junto com ela.', certa: true, porque: 'Acompanhantes e atendentes pessoais são atendidos junta e acessoriamente (Lei 10.048, art. 1º, § 1º).', secao: 'quem' },
        { tipo: 'completar', p: 'O comprovante de doação de sangue vale ____ dias para a prioridade.', alts: ['120', '90', '60', '180'], porque: 'A validade é de 120 dias (art. 1º, § 2º).', secao: 'quem' },
        { tipo: 'vf', p: 'Sem guichê exclusivo, a pessoa com prioridade espera a fila normal.', certa: false, porque: 'É atendida logo após o atendimento em andamento, antes de qualquer outra (art. 1º, § 4º).', secao: 'como' },
        { tipo: 'escolha', p: 'Um poste instalado no meio da calçada cria barreira:', alts: ['urbanística', 'arquitetônica', 'nos transportes', 'nas comunicações e na informação'], porque: 'Está em via pública (Lei 10.098, art. 2º, II, a).', secao: 'barreiras' },
        { tipo: 'vf', p: 'Uma faculdade privada está fora da exigência de acessibilidade para abrir curso.', certa: false, porque: 'Vale para estabelecimentos de qualquer nível, públicos ou privados (Decreto 5.296, art. 24).', secao: 'vagas' },
      ],
      mapa: {
        'leg-acess-leis-1': 'quem', 'leg-acess-leis-2': 'vagas', 'leg-acess-leis-3': 'quem', 'leg-acess-leis-4': 'barreiras',
        'leg-acess-leis-n1': 'como', 'leg-acess-leis-n2': 'vagas', 'leg-acess-leis-n3': 'como', 'leg-acess-leis-n4': 'barreiras',
      },
      ligacoes: ['leg-acess', 'leg-libras'],
    },
    'leg-libras': {
      fichas: ['leg-libras'],
      titulo: 'Libras: o que a Lei 10.436 reconhece',
      edital: 'Legislação, item 12: Libras (Lei 10.436/2002 e Decreto 5.626/2005)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 6,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: '"Meio legal" trocado por "língua oficial", a natureza visual-motora e a regra de que Libras não substitui o português escrito.',
      antes: [
        'A Libras é a língua oficial do Brasil ao lado do português?',
        'Um surdo que usa Libras precisa aprender a escrever em português?',
      ],
      ideia: 'A Libras é uma **língua com gramática própria**, das comunidades surdas, reconhecida como **meio legal de comunicação e expressão**, sem substituir o português **escrito**.',
      esquema: L(
        'Lei 10.436/2002 (curta, 5 artigos)',
        '  ├─ o que é: visual-motora, gramática própria',
        '  ├─ poder público e concessionárias: apoiar e difundir',
        '  ├─ saúde: atendimento adequado',
        '  ├─ ensino: Educação Especial, Fonoaudiologia, Magistério',
        '  └─ limite: não substitui o português escrito',
        'Decreto 5.626/2005 detalha a lei'),
      termos: [
        ['Visual-motora', 'recebida pelos olhos e produzida por movimentos das mãos, do rosto e do corpo.'],
        ['Gramática própria', 'regras próprias de formar sinais e frases, diferentes das do português.'],
        ['Meio legal de comunicação', 'forma de se comunicar que a lei reconhece e manda respeitar.'],
        ['Concessionária', 'empresa que presta serviço público por contrato com o governo.'],
        ['Magistério', 'a profissão de professor.'],
        ['Pessoa surda', 'no decreto, quem, por ter perda auditiva, entende o mundo por experiências visuais e se manifesta principalmente pela Libras.'],
      ],
      secoes: [
        {
          id: 'conceito', titulo: '1. O que a lei reconhece', artigos: 'Lei 10.436, art. 1º',
          texto: L(
            'O art. 1º reconhece a Libras, **e outros recursos de expressão a ela associados**, como **meio legal de comunicação e expressão**.',
            'A banca troca essa expressão por "língua oficial", "idioma nacional" ou "código auxiliar". A Constituição diz que o idioma oficial é o português (art. 13); a lei da Libras não mudou isso.',
            'Libras também não é português soletrado nem mímica: tem **estrutura gramatical própria** e serve para transmitir ideias e fatos. Nasce das **comunidades de pessoas surdas do Brasil**.'),
          lei: [
            { ref: 'Art. 1º, parágrafo único', texto: 'Entende-se como [...] Libras a forma de comunicação e expressão, em que o sistema lingüístico de natureza **visual-motora**, com estrutura gramatical **própria**, constituem um sistema lingüístico de transmissão de idéias e fatos, oriundos de comunidades de pessoas **surdas do Brasil**.' },
          ],
          pare: {
            p: 'Um folder de evento diz: "Libras, o segundo idioma oficial do país, é a versão em sinais do português". Quais são os dois erros?',
            r: 'A lei a reconhece como meio legal de comunicação e expressão, não como idioma oficial; e ela tem gramática própria, não é versão do português (art. 1º).',
          },
        },
        {
          id: 'deveres', titulo: '2. Quem tem de fazer o quê', artigos: 'Lei 10.436, arts. 2º a 4º; Decreto 5.626, art. 26',
          texto: L(
            '- **Poder público em geral e concessionárias de serviços públicos:** garantir formas institucionalizadas (organizadas e permanentes) de **apoiar o uso e a difusão** da Libras.',
            '- **Saúde pública** (instituições e concessionárias): atendimento e tratamento adequados às pessoas com deficiência auditiva.',
            '- **Sistemas de ensino** federal, estaduais, municipais e do DF: incluir o ensino de Libras nos cursos de **Educação Especial, Fonoaudiologia e Magistério**, nos níveis médio e superior.',
            'O Decreto pôs número nisso: órgãos da administração federal, concessionárias e o poder público devem ter **no mínimo 5%** de servidores ou empregados com **capacitação básica** em Libras. Podem também contratar intérpretes ou usar central de intermediação (atendimento presencial ou por vídeo).'),
          pare: {
            p: 'Um órgão federal tem 200 servidores. Quantos, no mínimo, precisam de capacitação básica em Libras?',
            r: '10, que são 5% de 200 (Decreto 5.626, art. 26, § 1º).',
          },
        },
        {
          id: 'escrita', titulo: '3. O português escrito continua', artigos: 'Lei 10.436, art. 4º, parágrafo único; Decreto 5.626, art. 14',
          texto: L(
            'A frase exata: a Libras **não poderá substituir a modalidade escrita** da língua portuguesa. Guarde o adjetivo **escrita**: a lei não exige português falado.',
            'Para o surdo, a Libras é o caminho principal e o português escrito é **segunda língua**. Por isso o Decreto manda as instituições federais de ensino:',
            '- ensinar Libras e português como segunda língua desde a **educação infantil**;',
            '- corrigir provas escritas com critérios de quem aprende segunda língua, **valorizando o sentido** (aspecto semântico) e reconhecendo as marcas próprias na forma;',
            '- ter mecanismos alternativos para avaliar o que o aluno expressa em Libras, registrado em vídeo ou outro meio.',
            'Isso não dispensa o português escrito: muda o jeito de avaliar.'),
          quadro: {
            cab: ['', 'Libras', 'Português'],
            linhas: [
              ['Natureza', 'visual-motora', 'oral e escrita'],
              ['Para o surdo', 'principal forma de comunicação', 'segunda língua, na escrita'],
              ['Substitui o outro?', 'não substitui a escrita', 'continua exigido na escrita'],
            ],
          },
          pare: {
            p: 'Um aluno surdo pede para nunca escrever em português, só gravar vídeos em Libras. A lei permite?',
            r: 'Não como substituição: a Libras não substitui a modalidade escrita do português (art. 4º, parágrafo único). O vídeo é mecanismo de avaliação previsto, com a escrita mantida.',
          },
        },
      ],
      vizinho: 'A disciplina de Libras nos cursos, o professor, o intérprete e a escola bilíngue são detalhados na ficha do Decreto 5.626. A LBI cita a Libras entre as formas de comunicação (art. 3º, V).',
      caso: {
        titulo: 'Atendimento na secretaria de um campus',
        passos: [
          'Uma candidata surda chega à secretaria para fazer a matrícula e se comunica em Libras.',
          'A instituição federal deve apoiar o uso da Libras e ter gente capacitada: ao menos 5% com formação básica.',
          'O atendente tenta só falar mais alto. Não resolve: a comunicação dela é visual.',
          'O setor chama um intérprete ou a central de intermediação por vídeo.',
          'Armadilha: o formulário escrito continua em português, pois a Libras não substitui a escrita; o que se oferece é apoio para entender e preencher.',
        ],
      },
      banca: [
        ['meio legal ↔ língua oficial', 'a lei diz meio legal de comunicação e expressão'],
        ['visual-motora ↔ oral-auditiva', 'oral-auditiva é o português falado'],
        ['gramática própria ↔ do português', 'a frase falsa diz que Libras deriva do português'],
        ['não substitui a escrita ↔ pode substituir', 'o erro vem escondido numa alternativa longa'],
      ],
      macete: '**VMP:** visual-motora, meio legal, própria gramática. E a escrita do português fica.',
      checagem: [
        { tipo: 'escolha', p: 'Na Lei 10.436, a Libras aparece como:', alts: ['meio legal de comunicação e expressão', 'idioma oficial do país', 'recurso provisório de alfabetização', 'representação manual do português'], porque: 'O art. 1º usa "meio legal de comunicação e expressão".', secao: 'conceito' },
        { tipo: 'vf', p: 'A Libras segue a mesma gramática do português, trocando palavras por sinais.', certa: false, porque: 'Tem estrutura gramatical própria (art. 1º, parágrafo único).', secao: 'conceito' },
        { tipo: 'completar', p: 'A Libras não poderá substituir a modalidade ____ da língua portuguesa.', alts: ['escrita', 'falada', 'culta', 'literária'], porque: 'A ressalva é sobre a escrita (art. 4º, parágrafo único).', secao: 'escrita' },
        { tipo: 'escolha', p: 'Uma fundação federal com 80 empregados precisa capacitar em Libras básica, no mínimo:', alts: ['4', '8', '2', '16'], porque: '5% de 80 = 4 (Decreto 5.626, art. 26, § 1º).', secao: 'deveres' },
        { tipo: 'vf', p: 'O dever de apoiar a difusão da Libras alcança empresas concessionárias de serviços públicos.', certa: true, porque: 'Poder público e concessionárias (art. 2º).', secao: 'deveres' },
        { tipo: 'vf', p: 'Na correção de prova escrita de aluno surdo, o decreto manda valorizar o sentido do texto.', certa: true, porque: 'Valoriza o aspecto semântico, pois o português é segunda língua (Decreto 5.626, art. 14, § 1º, VI).', secao: 'escrita' },
      ],
      mapa: {
        'leg-libras-1': 'conceito', 'leg-libras-2': 'conceito', 'leg-libras-3': 'conceito', 'leg-libras-4': 'escrita',
        'leg-libras-n1': 'deveres', 'leg-libras-n2': 'escrita', 'leg-libras-n3': 'deveres', 'leg-libras-n4': 'conceito',
      },
      ligacoes: ['leg-libras-decreto', 'leg-acess'],
    },
    'leg-libras-decreto': {
      fichas: ['leg-libras-decreto'],
      titulo: 'Decreto 5.626: Libras no ensino',
      edital: 'Legislação, item 12: Libras (Decreto 5.626/2005)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Obrigatória × optativa, a formação de professor × intérprete e o dever da instituição federal de ter intérprete.',
      antes: [
        'Num curso de Administração, a disciplina de Libras é obrigatória?',
        'Professor de Libras e intérprete de Libras têm a mesma formação?',
      ],
      ideia: 'O decreto transforma o reconhecimento da Libras em **tarefas concretas** das escolas: disciplina nos cursos, formação de professores e intérpretes e educação bilíngue.',
      esquema: L(
        'Disciplina de Libras',
        '  ├─ obrigatória: formação de professores e Fonoaudiologia',
        '  └─ optativa: demais superiores e educação profissional',
        'Quem ensina: Letras: Libras (ou Pedagogia/normal nos anos iniciais)',
        'Quem traduz: Tradução e Interpretação (nível superior)',
        'Instituição federal: intérprete + educação bilíngue'),
      termos: [
        ['Disciplina optativa', 'a que o aluno escolhe fazer ou não.'],
        ['Licenciatura', 'curso superior que forma professor.'],
        ['Tradutor e intérprete', 'quem passa o conteúdo de uma língua para a outra; não é o professor.'],
        ['Educação bilíngue', 'ensino em duas línguas: Libras e português escrito.'],
        ['Decibel (dB)', 'unidade que mede a intensidade do som.'],
        ['Audiograma', 'gráfico do exame que mede o quanto a pessoa ouve.'],
      ],
      secoes: [
        {
          id: 'surdez', titulo: '1. Surdo e deficiência auditiva', artigos: 'art. 2º',
          texto: L(
            'O decreto dá duas definições diferentes:',
            '- **Pessoa surda:** por ter perda auditiva, compreende e interage com o mundo por **experiências visuais**, manifestando sua cultura principalmente pela Libras. É um conceito **cultural**, sem número.',
            '- **Deficiência auditiva:** é a medida no exame. Perda **bilateral** (nos dois ouvidos), **parcial ou total**, de **41 dB ou mais**, aferida por audiograma nas frequências de 500, 1.000, 2.000 e 3.000 Hz.',
            'A banca troca três pontos: "unilateral" por "bilateral", outro número no lugar de 41 e "apenas total" no lugar de "parcial ou total".'),
          lei: [
            { ref: 'Art. 2º, parágrafo único', texto: 'Considera-se deficiência auditiva a perda **bilateral**, parcial ou total, de **quarenta e um decibéis (dB) ou mais**, aferida por audiograma nas freqüências de 500Hz, 1.000Hz, 2.000Hz e 3.000Hz.' },
          ],
          pare: {
            p: 'Um laudo mostra perda total em um ouvido e audição normal no outro. Encaixa na definição do decreto?',
            r: 'Não: a definição exige perda bilateral (art. 2º, parágrafo único).',
          },
        },
        {
          id: 'disciplina', titulo: '2. Obrigatória ou optativa', artigos: 'art. 3º',
          texto: L(
            '**Obrigatória** na formação de professores para o magistério, em nível médio e superior, e em **Fonoaudiologia**, em instituições públicas e privadas.',
            'Contam como formação de professores: **todas as licenciaturas**, o curso normal de nível médio, o normal superior, **Pedagogia** e Educação Especial.',
            '**Optativa** nos demais cursos superiores e na educação profissional. "Optativa" não é "proibida": a instituição oferece, o aluno escolhe.'),
          quadro: {
            cab: ['Curso', 'Libras'],
            linhas: [
              ['Licenciatura em Matemática', 'obrigatória'],
              ['Pedagogia e Fonoaudiologia', 'obrigatória'],
              ['Bacharelado em Administração', 'optativa'],
              ['Técnico (educação profissional)', 'optativa'],
            ],
          },
          pare: {
            p: 'Um instituto abre uma licenciatura em Química e um tecnólogo em Logística. Como entra a Libras em cada um?',
            r: 'Obrigatória na licenciatura; optativa no tecnólogo (art. 3º).',
          },
        },
        {
          id: 'profissionais', titulo: '3. Professor e intérprete', artigos: 'arts. 4º, 5º, 17 e 21',
          texto: L(
            '**Professor de Libras** nos anos finais do fundamental, no médio e no superior: licenciatura plena em **Letras: Libras** ou **Letras: Libras/Língua Portuguesa como segunda língua**.',
            'Na educação infantil e nos anos iniciais: **Pedagogia ou normal superior** bilíngue; admite-se como mínimo o normal de nível médio bilíngue. Pessoas surdas têm **prioridade** nesses cursos de formação.',
            '**Tradutor e intérprete:** curso superior de **Tradução e Interpretação**, com habilitação em Libras e Língua Portuguesa.',
            'As instituições federais de ensino, básico e superior, **devem** ter intérprete no quadro. Ele atua:',
            '- nos **processos seletivos**;',
            '- nas **salas de aula**, em todas as atividades;',
            '- no apoio à acessibilidade aos serviços e atividades-fim.',
            'O decreto previu formações alternativas por dez anos a partir de 2005 (arts. 7º, 18 e 19). Regras posteriores sobre a profissão de intérprete não entram aqui **[não conferido]**.'),
          pare: {
            p: 'O intérprete de um campus só quer atender em sala e recusa o dia da prova de seleção. O decreto apoia a recusa?',
            r: 'Não: os processos seletivos são a primeira atuação listada (art. 21, § 1º, I).',
          },
        },
        {
          id: 'bilingue', titulo: '4. O dever da instituição federal', artigos: 'arts. 14, 22 e 23',
          texto: L(
            'O art. 14 usa "obrigatoriamente": garantir ao surdo acesso à comunicação, à informação e à educação nas **seleções**, atividades e conteúdos, da educação infantil à superior. Deve haver professor ou instrutor de Libras, intérprete, professor de português como segunda língua e professor da turma que conheça a realidade linguística do aluno.',
            '**Escola ou classe bilíngue:** Libras e a modalidade **escrita** do português são as línguas de instrução em **todo** o processo. É aberta a **surdos e ouvintes**.',
            '- Educação infantil e anos iniciais: escolas e classes bilíngues com professores bilíngues.',
            '- Anos finais, médio e profissional: escolas bilíngues ou comuns, com **intérpretes**.',
            'O atendimento especializado, como sala de recursos, ocorre em **turno diferente** do das aulas.',
            'O art. 23 ainda exige intérprete em sala e em outros espaços, além de equipamentos e tecnologias de apoio.'),
          pare: {
            p: 'A coordenação do integrado marca a sala de recursos no horário da aula de Física para "não cansar" o aluno surdo. Está certo?',
            r: 'Não: o atendimento é no contraturno, para o aluno não perder aula (arts. 14, § 1º, IV, e 22, § 2º).',
          },
        },
      ],
      vizinho: 'A Lei 10.436 é a mãe deste decreto: nela estão o "meio legal de comunicação", a natureza visual-motora e a regra de que a Libras não substitui o português escrito.',
      caso: {
        titulo: 'Seleção com candidato surdo',
        passos: [
          'Um campus abre processo seletivo para o técnico em Informática e um candidato surdo se inscreve.',
          'A instituição federal deve garantir acesso já na seleção (art. 14).',
          'Escala-se o tradutor e intérprete de Libras do quadro para o dia (art. 21).',
          'Aprovado, ele terá intérprete em sala e atendimento especializado no contraturno.',
          'Armadilha: alguém diz que "Libras é optativa no técnico, então intérprete também é". A disciplina é optativa; o intérprete é dever.',
        ],
      },
      banca: [
        ['obrigatória ↔ optativa', 'licenciaturas e Fonoaudiologia × os demais'],
        ['Letras: Libras ↔ Tradução e Interpretação', 'quem ensina × quem traduz'],
        ['surdos e ouvintes ↔ só surdos', 'a escola bilíngue do art. 22 é aberta aos dois'],
        ['41 dB ↔ outro número', 'e sempre bilateral'],
      ],
      macete: '**Quem vai ensinar (ou é fono) estuda Libras por obrigação; o resto, por opção.**',
      checagem: [
        { tipo: 'escolha', p: 'A disciplina de Libras é obrigatória em:', alts: ['licenciatura em História', 'bacharelado em Direito', 'curso técnico em Edificações', 'tecnólogo em Gestão Pública'], porque: 'Só a formação de professores e a Fonoaudiologia (art. 3º).', secao: 'disciplina' },
        { tipo: 'completar', p: 'Há deficiência auditiva com perda bilateral de ____ dB ou mais.', alts: ['41', '21', '61', '81'], porque: '41 dB ou mais, aferidos por audiograma (art. 2º, parágrafo único).', secao: 'surdez' },
        { tipo: 'vf', p: 'O professor de Libras do ensino médio se forma no curso de Tradução e Interpretação.', certa: false, porque: 'Professor: Letras: Libras. Tradução e Interpretação forma o intérprete (arts. 4º e 17).', secao: 'profissionais' },
        { tipo: 'vf', p: 'Uma classe bilíngue pode receber alunos ouvintes.', certa: true, porque: 'É aberta a surdos e ouvintes (art. 22).', secao: 'bilingue' },
        { tipo: 'vf', p: 'Nas instituições federais, o intérprete de Libras também atua nos processos seletivos.', certa: true, porque: 'Art. 21, § 1º, I.', secao: 'profissionais' },
        { tipo: 'escolha', p: 'Na escola bilíngue do decreto, as línguas de instrução são a Libras e:', alts: ['o português escrito', 'o português falado', 'o inglês escrito', 'o português sinalizado'], porque: 'A modalidade escrita da língua portuguesa (art. 22, § 1º).', secao: 'bilingue' },
      ],
      mapa: {
        'leg-libras-decreto-1': 'disciplina', 'leg-libras-decreto-2': 'disciplina', 'leg-libras-decreto-3': 'surdez', 'leg-libras-decreto-4': 'profissionais',
        'leg-libras-decreto-n1': 'profissionais', 'leg-libras-decreto-n2': 'bilingue', 'leg-libras-decreto-n3': 'bilingue', 'leg-libras-decreto-n4': 'disciplina',
      },
      ligacoes: ['leg-libras', 'leg-acess'],
    },
    'leg-eca': {
      fichas: ['leg-eca'],
      titulo: 'ECA: quem é quem e o direito à educação',
      edital: 'Legislação, item 14: ECA (Lei 8.069/1990, arts. 2º, 4º, 53 a 56, 60 e 67)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Idades, quem pode contestar a nota, o que a escola comunica ao Conselho Tutelar e o horário do trabalho noturno.',
      antes: [
        'Quem tem 12 anos completos é criança ou adolescente?',
        'Um aluno menor de idade pode recorrer de uma nota sem os pais?',
      ],
      ideia: 'O **Estatuto da Criança e do Adolescente (ECA)** trata criança e adolescente como **titulares de direitos**, com **absoluta prioridade**, e dá deveres à família, à sociedade, ao Estado e à escola.',
      esquema: L(
        '0 ────── 12 ────── 18 ──── 21',
        ' criança   adolescente   só nos casos expressos em lei',
        'Escola:',
        '  ├─ aluno: respeito, contestar nota, grêmio, vaga perto de casa',
        '  ├─ pais: conhecer o processo pedagógico',
        '  └─ direção: comunicar o Conselho Tutelar'),
      termos: [
        ['Incompletos', 'antes de fazer o aniversário daquela idade.'],
        ['Absoluta prioridade', 'vem na frente dos outros interesses na hora de proteger, atender e gastar.'],
        ['Primazia', 'o direito de ser o primeiro.'],
        ['Instâncias escolares superiores', 'quem está acima do professor: coordenação, colegiado, direção.'],
        ['Conselho Tutelar', 'órgão do município que zela pelos direitos de crianças e adolescentes.'],
        ['Aprendiz', 'jovem em contrato de trabalho com formação profissional.'],
      ],
      secoes: [
        {
          id: 'idades', titulo: '1. As idades', artigos: 'art. 2º',
          texto: L(
            '- **Criança:** até **12 anos incompletos**.',
            '- **Adolescente:** entre **12 e 18 anos**.',
            '- **18 a 21:** o ECA vale **excepcionalmente**, só nos **casos expressos em lei**.',
            'No dia em que faz 12 anos, a pessoa deixa de ser criança. A banca gosta de escrever "até 12 anos completos" ou "o ECA se aplica sempre até os 21".'),
          lei: [
            { ref: 'Art. 2º', texto: 'Considera-se criança [...] a pessoa até **doze anos de idade incompletos**, e adolescente aquela entre doze e dezoito [...]. Parágrafo único. Nos casos **expressos em lei**, aplica-se **excepcionalmente** este Estatuto às pessoas entre dezoito e **vinte e um** anos [...].' },
          ],
          pare: {
            p: 'Um estudante fez 12 anos ontem. E outro tem 19. Como o ECA trata cada um?',
            r: 'O primeiro já é adolescente. O segundo é adulto; o ECA só o alcança em caso expresso em lei (art. 2º).',
          },
        },
        {
          id: 'prioridade', titulo: '2. Absoluta prioridade', artigos: 'art. 4º',
          texto: L(
            'É dever da **família, comunidade, sociedade e poder público** garantir, com absoluta prioridade, direitos como vida, saúde, alimentação, educação, esporte, lazer, profissionalização, cultura, dignidade, respeito, liberdade, natureza (incluída em 2026) e convivência familiar e comunitária.',
            'A prioridade compreende quatro coisas:',
            '- **primazia** de receber proteção e socorro em quaisquer circunstâncias;',
            '- **precedência** de atendimento nos serviços públicos ou de relevância pública;',
            '- **preferência** na formulação e execução das políticas sociais públicas;',
            '- **destinação privilegiada** de recursos públicos para infância e juventude.',
            'Não é só saúde: alcança fila, plano e orçamento.'),
          pare: {
            p: 'Um município diz que a prioridade do ECA é só no pronto-socorro, e não no orçamento. Procede?',
            r: 'Não: ela inclui destinação privilegiada de recursos e preferência nas políticas sociais (art. 4º).',
          },
        },
        {
          id: 'escola', titulo: '3. Direitos na escola', artigos: 'arts. 53 e 54',
          texto: L(
            'Ao **aluno** o art. 53 assegura:',
            '- igualdade de condições para entrar e permanecer na escola;',
            '- ser respeitado pelos educadores;',
            '- **contestar critérios avaliativos**, podendo recorrer às instâncias escolares superiores;',
            '- organizar e participar de **entidades estudantis**;',
            '- escola pública e gratuita **próxima de sua residência**, com vaga na mesma escola para **irmãos** na mesma etapa ou ciclo da educação básica.',
            'Aos **pais ou responsáveis**: ter ciência do processo pedagógico e **participar** da definição das propostas educacionais.',
            'O **Estado** assegura educação básica obrigatória e gratuita dos **4 aos 17 anos** e atendimento especializado a quem tem deficiência, **preferencialmente na rede regular** (art. 54). Falta ou oferta irregular do ensino obrigatório responsabiliza a autoridade competente.'),
          pare: {
            p: 'Uma direção só aceita pedido de revisão de prova assinado pelos pais de um aluno de 14 anos. O que diz o ECA?',
            r: 'Contestar critérios avaliativos é direito da própria criança ou adolescente (art. 53, III). Os pais têm outro: conhecer o processo pedagógico.',
          },
        },
        {
          id: 'deveres', titulo: '4. Comunicação e trabalho', artigos: 'arts. 56, 60 e 67',
          texto: L(
            'O **Conselho Tutelar**, que recebe o aviso, é **permanente e autônomo** e **não julga** (art. 131).',
            'Dirigentes de escolas de **educação básica** comunicam a ele:',
            '- **maus-tratos** envolvendo alunos;',
            '- **faltas injustificadas** repetidas e **evasão**, depois de **esgotados os recursos escolares**;',
            '- **elevados níveis de repetência**;',
            '- **negligência, abuso ou abandono**.',
            'Repare: a condição "esgotados os recursos da escola" vale para faltas e evasão, não para maus-tratos.',
            '**Trabalho:** proibido antes dos **14 anos**, salvo como aprendiz (art. 60). **Atenção:** a Constituição (art. 7º, XXXIII, com a Emenda 20/1998) subiu esse limite: nenhum trabalho antes dos **16 anos**, salvo como aprendiz **a partir dos 14**. Se a questão citar "segundo o ECA", vale a letra do art. 60; se falar em regra atual ou na Constituição, vale 16. Ao adolescente empregado, aprendiz, em regime familiar, aluno de escola técnica ou assistido em entidade, é vedado o trabalho **noturno (22h às 5h)**, perigoso, insalubre (que faz mal à saúde) ou penoso, em local prejudicial à formação, ou em horário que impeça frequentar a escola (art. 67).'),
          pare: {
            p: 'Um aluno do integrado começou a faltar muito. A escola liga para o Conselho Tutelar no primeiro dia. É o momento?',
            r: 'Ainda não: antes a escola esgota os próprios recursos, como falar com aluno e família (art. 56, II).',
          },
        },
      ],
      vizinho: 'Castigo físico, direito ao respeito e o funcionamento do Conselho Tutelar estão na ficha seguinte. Aqui o Conselho aparece só como destino do aviso da escola.',
      caso: {
        titulo: 'Conselho de classe no técnico integrado',
        passos: [
          'Uma turma tem repetência muito alta em duas disciplinas e um aluno de 15 anos sumiu há semanas.',
          'Repetência elevada: a direção comunica o Conselho Tutelar.',
          'Sumiço: primeiro a escola tenta contato e apoio; esgotado isso, comunica.',
          'Uma aluna contesta o critério de nota: ela mesma pode pedir revisão e recorrer acima do professor.',
          'Armadilha: propõem encaixá-la num estágio das 20h às 23h. Depois das 22h é noturno, vedado ao adolescente.',
        ],
      },
      banca: [
        ['incompletos ↔ completos', 'criança vai até 12 incompletos'],
        ['aluno ↔ pais', 'aluno contesta nota; pais conhecem o processo pedagógico'],
        ['22h ↔ 20h', 'noturno no ECA é das 22h às 5h'],
        ['esgotados os recursos ↔ de imediato', 'a condição é das faltas e da evasão'],
      ],
      macete: '**12 vira adolescente, 18 vira adulto, 21 é o teto da exceção.**',
      checagem: [
        { tipo: 'escolha', p: 'Uma pessoa de 11 anos e 11 meses é, para o ECA:', alts: ['criança', 'adolescente', 'jovem adulto', 'menor aprendiz'], porque: 'Criança é quem tem até 12 anos incompletos (art. 2º).', secao: 'idades' },
        { tipo: 'vf', p: 'O ECA pode, em casos expressos em lei, alcançar uma pessoa de 20 anos.', certa: true, porque: 'Aplicação excepcional entre 18 e 21 (art. 2º, parágrafo único).', secao: 'idades' },
        { tipo: 'vf', p: 'A preferência na execução das políticas sociais faz parte da absoluta prioridade.', certa: true, porque: 'Preferência na formulação e na execução (art. 4º).', secao: 'prioridade' },
        { tipo: 'completar', p: 'Irmãos na mesma etapa da educação básica têm garantia de vaga no mesmo ____.', alts: ['estabelecimento', 'turno', 'município', 'professor'], porque: 'Mesmo estabelecimento (art. 53, V).', secao: 'escola' },
        { tipo: 'escolha', p: 'Qual situação a escola só comunica depois de esgotar os próprios recursos?', alts: ['faltas injustificadas repetidas', 'maus-tratos contra aluno', 'repetência elevada', 'abuso contra aluno'], porque: 'A condição está no inciso das faltas e da evasão (art. 56, II).', secao: 'deveres' },
        { tipo: 'vf', p: 'Aluno de escola técnica com 17 anos pode fazer trabalho noturno.', certa: false, porque: 'O art. 67 inclui o aluno de escola técnica na proibição.', secao: 'deveres' },
      ],
      mapa: {
        'leg-eca-1': 'idades', 'leg-eca-2': 'escola', 'leg-eca-3': 'idades', 'leg-eca-4': 'escola',
        'leg-eca-n1': 'deveres', 'leg-eca-n2': 'deveres', 'leg-eca-n3': 'deveres', 'leg-eca-n4': 'prioridade',
      },
      ligacoes: ['leg-eca-conselho'],
    },
    'leg-eca-conselho': {
      fichas: ['leg-eca-conselho'],
      titulo: 'ECA: respeito, castigo físico e Conselho Tutelar',
      edital: 'Legislação, item 14: ECA (Lei 8.069/1990, arts. 13, 16 a 18-B e 131 a 137)',
      cargos: ['402', '305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Suspeita × confirmação, números do Conselho (5 membros, 4 anos, mais de 21) e quem pode rever a decisão dele.',
      antes: [
        'A escola precisa ter certeza do mau-trato para avisar alguém?',
        'O prefeito manda no Conselho Tutelar?',
      ],
      ideia: 'Criança e adolescente têm direito a ser educados **sem violência nem humilhação**, e o **Conselho Tutelar**, escolhido pela população, zela por esses direitos sem ser juiz.',
      esquema: L(
        'Suspeita ou confirmação de maus-tratos',
        '  └─► Conselho Tutelar (obrigatório)',
        '        ├─ atende e aconselha, requisita serviços',
        '        ├─ aplica medidas a quem usou castigo',
        '        └─ descumpriram? representa ao juiz',
        'Quem revê a decisão do Conselho: só o juiz'),
      termos: [
        ['Inviolabilidade', 'o que não pode ser ferido ou invadido.'],
        ['Degradante', 'que rebaixa a pessoa, tira a dignidade.'],
        ['Não jurisdicional', 'não é do Judiciário: não julga como um juiz.'],
        ['Requisitar', 'exigir com força de ordem, e não apenas pedir.'],
        ['Representar', 'levar o caso formalmente a uma autoridade pedindo providência.'],
        ['Recondução', 'continuar no cargo por mais um mandato.'],
        ['Idoneidade moral', 'ter boa conduta, sem fatos que desabonem.'],
      ],
      secoes: [
        {
          id: 'liberdade', titulo: '1. Liberdade e respeito', artigos: 'arts. 16 a 18',
          texto: L(
            'O direito à **liberdade** compreende:',
            '- ir, vir e estar em espaços públicos, ressalvadas as restrições legais;',
            '- opinião e expressão; crença e culto;',
            '- brincar, praticar esportes e divertir-se;',
            '- participar da vida familiar e comunitária, sem discriminação;',
            '- participar da vida política, **na forma da lei**;',
            '- buscar refúgio, auxílio e orientação.',
            'O direito ao **respeito** é a inviolabilidade da integridade **física, psíquica e moral**: imagem, identidade, autonomia, valores, ideias, crenças, espaços e **objetos pessoais**.',
            '**Dever de todos** (não só dos pais): protegê-los de tratamento desumano, violento, aterrorizante, vexatório ou constrangedor (art. 18).',
            'A banca troca os dois: põe "imagem e objetos pessoais" na liberdade, ou "brincar" no respeito.'),
          pare: {
            p: 'Um inspetor abre a mochila de um aluno na frente da turma e mostra o diário dele. Qual direito está em jogo?',
            r: 'O respeito: abrange a preservação dos objetos pessoais e da integridade moral (art. 17), além do dever de evitar constrangimento (art. 18).',
          },
        },
        {
          id: 'castigo', titulo: '2. Castigo e comunicação', artigos: 'arts. 13, 18-A e 18-B',
          texto: L(
            'É proibido usar castigo físico ou tratamento cruel como correção, disciplina, educação **ou qualquer outro pretexto**: vale para pais, família, responsáveis, agentes públicos e qualquer cuidador.',
            '- **Castigo físico:** uso da força, com fim de punir ou disciplinar, que cause **sofrimento físico ou lesão**.',
            '- **Tratamento cruel ou degradante:** conduta que **humilhe, ameace gravemente ou ridicularize**. Não precisa tocar.',
            'As medidas a quem faz isso são aplicadas pelo **Conselho Tutelar**, conforme a gravidade: encaminhar a programa de proteção à família, a tratamento psicológico ou psiquiátrico ou a cursos; obrigar a levar a criança a tratamento especializado; **advertência**; garantir tratamento à vítima.'),
          lei: [
            { ref: 'Art. 13', texto: 'Os casos de **suspeita ou confirmação** de castigo físico, de tratamento cruel ou degradante e de maus-tratos contra criança ou adolescente serão **obrigatoriamente** comunicados ao **Conselho Tutelar** da respectiva localidade [...].' },
          ],
          pare: {
            p: 'Um treinador nunca encosta nos atletas, mas apelida de "lesma" o menino de 13 anos que chega por último, diante de todos. O ECA alcança?',
            r: 'Sim: ridicularizar e humilhar é tratamento cruel ou degradante (art. 18-A). A suspeita já deve ser comunicada ao Conselho Tutelar (art. 13).',
          },
        },
        {
          id: 'conselho', titulo: '3. O Conselho Tutelar', artigos: 'arts. 131 a 135',
          texto: L(
            'Órgão **permanente e autônomo, não jurisdicional**, encarregado pela sociedade de zelar pelos direitos. Integra a administração pública local.',
            'Os membros têm cobertura previdenciária, férias com 1/3, licença-maternidade e paternidade e gratificação natalina; a remuneração é tratada em lei municipal. Exercer a função é serviço público relevante e gera **presunção de idoneidade moral**.'),
          quadro: {
            cab: ['Item', 'Regra'],
            linhas: [
              ['Quantos', 'no mínimo 1 por município e por Região Administrativa do DF'],
              ['Membros', '5, escolhidos pela população local'],
              ['Mandato', '4 anos, permitida recondução por novos processos de escolha'],
              ['Candidato', 'idoneidade moral, mais de 21 anos, morar no município'],
            ],
          },
          pare: {
            p: 'Uma pessoa de exatos 21 anos, de boa conduta, mora na cidade vizinha e quer se candidatar. Pode?',
            r: 'Não: a idade precisa ser superior a 21 anos e a residência, no município (art. 133).',
          },
        },
        {
          id: 'atribuicoes', titulo: '4. O que ele faz e quem o revê', artigos: 'arts. 136 e 137',
          texto: L(
            '- Atende crianças e adolescentes em situação de risco ou autores de ato infracional nos casos da lei; atende e aconselha os pais.',
            '- **Requisita** serviços de saúde, educação, assistência social, previdência, trabalho e segurança.',
            '- Descumpriram sem justificativa? **Representa ao juiz**.',
            '- Leva ao **Ministério Público** notícia de crime ou infração contra a criança.',
            '- Requisita certidões de nascimento e óbito; expede notificações; ajuda o Executivo local no orçamento.',
            '- Se entender necessário afastar a criança da família, **comunica imediatamente o Ministério Público**, com os motivos.',
            '**Só o juiz** revê as decisões do Conselho, a pedido de quem tenha **legítimo interesse**. Nem prefeito, nem secretário, nem câmara.'),
          pare: {
            p: 'Um secretário municipal anula por portaria uma decisão do Conselho Tutelar. Vale?',
            r: 'Não: a decisão só pode ser revista pela autoridade judiciária, a pedido de quem tenha legítimo interesse (art. 137).',
          },
        },
      ],
      vizinho: 'A comunicação que a escola faz sobre faltas, evasão e repetência está na ficha anterior (art. 56). Aqui o foco é a violência e o próprio Conselho.',
      caso: {
        titulo: 'Relato na assistência estudantil',
        passos: [
          'Uma aluna de 16 anos conta à assistente de alunos que o padrasto a ameaça e a xinga na frente de visitas.',
          'Humilhar e ameaçar gravemente é tratamento cruel ou degradante, mesmo sem agressão física.',
          'A equipe não investiga por conta própria para "ter certeza": suspeita já se comunica ao Conselho Tutelar.',
          'O Conselho ouve, aconselha e pode requisitar atendimento psicológico na rede pública.',
          'Armadilha: a mãe diz que vai "recorrer ao prefeito". Quem revê decisão do Conselho é o juiz.',
        ],
      },
      banca: [
        ['suspeita ou confirmação ↔ só confirmação', 'basta a suspeita'],
        ['5 membros, 4 anos ↔ 3 membros, 2 anos', 'números trocados'],
        ['superior a 21 ↔ a partir de 18', 'idade do candidato'],
        ['juiz ↔ prefeito', 'só a autoridade judiciária revê'],
      ],
      macete: '**5 membros, 4 anos, mais de 21.**',
      checagem: [
        { tipo: 'vf', p: 'Uma suspeita de maus-tratos, ainda sem prova, já obriga a comunicação ao Conselho Tutelar.', certa: true, porque: 'Suspeita ou confirmação (art. 13).', secao: 'castigo' },
        { tipo: 'escolha', p: 'Faz parte do direito à liberdade:', alts: ['buscar refúgio, auxílio e orientação', 'preservar os objetos pessoais', 'preservar a imagem', 'preservar a identidade'], porque: 'Refúgio está no art. 16; os outros três estão no respeito (art. 17).', secao: 'liberdade' },
        { tipo: 'completar', p: 'Cada Conselho Tutelar é composto de ____ membros.', alts: ['5', '3', '7', '9'], porque: 'Cinco, com mandato de 4 anos (art. 132).', secao: 'conselho' },
        { tipo: 'vf', p: 'O Conselho Tutelar integra o Poder Judiciário.', certa: false, porque: 'É não jurisdicional e integra a administração pública local (arts. 131 e 132).', secao: 'conselho' },
        { tipo: 'escolha', p: 'Quem pode rever uma decisão do Conselho Tutelar?', alts: ['a autoridade judiciária', 'o prefeito', 'o secretário de assistência social', 'a câmara municipal'], porque: 'Só o juiz, a pedido de quem tenha legítimo interesse (art. 137).', secao: 'atribuicoes' },
        { tipo: 'vf', p: 'Para afastar a criança da família por decisão própria, basta o Conselho avisar a escola.', certa: false, porque: 'Entendendo necessário o afastamento, comunica imediatamente o Ministério Público (art. 136, parágrafo único).', secao: 'atribuicoes' },
      ],
      mapa: {
        'leg-eca-conselho-1': 'castigo', 'leg-eca-conselho-2': 'castigo', 'leg-eca-conselho-3': 'conselho', 'leg-eca-conselho-4': 'atribuicoes',
        'leg-eca-conselho-n1': 'liberdade', 'leg-eca-conselho-n2': 'atribuicoes', 'leg-eca-conselho-n3': 'conselho', 'leg-eca-conselho-n4': 'castigo',
      },
      ligacoes: ['leg-eca'],
    },
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
