// Bíblia: leituras de Conhecimentos Educacionais (cargo 423). Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Leis conferidas no planalto.gov.br (Decreto 12.603/2025 em 24/12/2026); autores escritos de memória, pelo consenso dos manuais.
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'edu-didatica': {
      fichas: ['edu-didatica', 'edu-planejamento', 'edu-metodologias'],
      titulo: 'Didática, planejamento e metodologias na EPT',
      edital: 'Conhecimentos Educacionais, itens 1, 2 e 10: didática, prática docente e metodologias na EPT.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 8,
      conferido: 'Libâneo, Candau, Freire, Bacich e Moran, escritos de memória; Lei 11.788/2008 (estágio), em 2026-12-24',
      naProva: 'Reduzir a Didática a técnica; tratar o plano como rígido; confundir sala invertida com aula tradicional; trocar os limites de jornada do estágio.',
      antes: [
        'A Didática é só um conjunto de técnicas para dar aula?',
        'Um estudante de curso técnico pode estagiar 8 horas por dia em período de aulas?',
      ],
      ideia: 'Didática é **pensar o ensino inteiro**: para que, o quê, como e como saber se deu certo. Na EPT, isso inclui unir teoria e prática o tempo todo.',
      termos: [
        ['Didática', 'teoria do ensino: estuda objetivos, conteúdos, métodos, meios e avaliação e suas relações.'],
        ['Didática instrumental', 'a que reduz o ensino à técnica, criticada por Candau.'],
        ['Didática fundamental', 'a que articula as dimensões humana, técnica e político-social.'],
        ['Metodologias ativas', 'estratégias que põem o estudante como protagonista.'],
        ['Projeto integrador', 'trabalho que reúne várias disciplinas em torno de um problema real.'],
        ['Estágio', 'ato educativo escolar supervisionado (Lei 11.788/2008).'],
      ],
      secoes: [
        {
          id: 'didatica', titulo: '1. O que é Didática',
          texto: L(
            'Para **Libâneo**, a Didática medeia as bases teóricas da educação e a prática do professor. Seus componentes (objetivos, conteúdos, métodos, meios, avaliação) se determinam uns aos outros.',
            '**Comenius**, na Didática Magna (século XVII), propôs "ensinar tudo a todos": é a obra fundadora.',
            '**Candau** critica a didática **instrumental** (só técnica) e propõe a **fundamental**: humana (relação), técnica (organização) e político-social (para que e para quem).'),
          pare: { p: 'Uma professora só pensa em técnicas de apresentação. Que didática é essa, para Candau?', r: 'Instrumental: ignora as dimensões humana e político-social.' },
        },
        {
          id: 'planejamento', titulo: '2. Planejamento e prática crítica',
          texto: L(
            'Níveis: do sistema, da instituição (projeto pedagógico), do currículo, de ensino (disciplina) e de aula. Cada um detalha o anterior.',
            'O plano é **guia flexível**: revê-se conforme a turma responde. Rigidez é defeito, não virtude.',
            'Para **Freire** (Pedagogia da Autonomia), ensinar exige reflexão crítica sobre a prática, respeito aos saberes dos educandos e "não é transferir conhecimento".'),
          pare: { p: 'Aprovado o plano de ensino, ele não pode mais mudar?', r: 'Pode e deve: o plano se ajusta à realidade da turma.' },
        },
        {
          id: 'ativas', titulo: '3. Metodologias ativas',
          quadro: {
            cab: ['Estratégia', 'Como funciona'],
            linhas: [
              ['**Sala de aula invertida**', 'estudo prévio em casa; a aula é para aplicar e discutir'],
              ['**Aprendizagem baseada em problemas**', 'o problema vem antes da teoria'],
              ['**Aprendizagem por projetos**', 'um produto real organiza o estudo'],
              ['**Instrução por pares**', 'alunos discutem testes conceituais entre si (Mazur)'],
              ['**Estudo de caso / simulação**', 'situações reais ou controladas para analisar e praticar'],
            ],
          },
          texto: L(
            'Ativa não significa "o professor some": ele planeja mais, escolhe o material e media as discussões.'),
          pare: { p: 'Na sala invertida, onde fica a exposição do conteúdo?', r: 'Antes da aula, no estudo prévio. A aula vira espaço de atividade.' },
        },
        {
          id: 'ept', titulo: '4. Prática profissional e estágio na EPT',
          texto: L(
            'Nas diretrizes da EPT, a prática profissional é **intrínseca ao currículo**: laboratórios, oficinas, visitas técnicas, projetos integradores e estágio, ao longo do curso, não só no fim.',
            '**Estágio** (Lei 11.788/2008): obrigatório ou não, conforme o projeto do curso; exige termo de compromisso, orientador e supervisor; não gera vínculo de emprego se cumpridos os requisitos.',
            'Jornada: até **6 h/dia e 30 h/semana** para superior, educação profissional de nível médio e ensino médio regular; até **4 h/dia e 20 h/semana** para educação especial e anos finais do fundamental na EJA.'),
          pare: { p: 'Qual o limite de jornada do estagiário de curso técnico de nível médio?', r: '6 horas diárias e 30 semanais.' },
        },
      ],
      vizinho: '**Metodologia ativa** é a estratégia de ensino; **avaliação formativa** é o acompanhamento durante o processo. Andam juntas, mas são coisas diferentes.',
      caso: {
        titulo: 'Um professor planeja a disciplina de Gestão da Produção',
        passos: [
          'Define objetivos, conteúdos, métodos e avaliação, ligados entre si.',
          'Pede leitura e vídeo antes de cada aula: sala invertida.',
          'Em sala, os grupos resolvem um caso real de uma fábrica da região.',
          'No fim do bimestre, várias disciplinas fazem um projeto integrador com uma cooperativa.',
          'Na metade do semestre, percebe dificuldade da turma e reajusta o plano.',
          'Armadilha: manter o plano "porque foi aprovado".',
          'Os alunos que estagiam cumprem até 6 h diárias, com termo de compromisso.',
        ],
      },
      banca: [
        ['Instrumental ↔ fundamental', 'só técnica × humana, técnica e político-social.'],
        ['Didática Magna', 'Comenius, "ensinar tudo a todos".'],
        ['Plano', 'flexível, não camisa de força.'],
        ['Sala invertida', 'conteúdo antes, aplicação na aula.'],
        ['Estágio na EPT de nível médio', '6 h/dia e 30 h/semana.'],
      ],
      macete: 'Didática responde a **quatro perguntas**: para quê, o quê, como e como sei que aprendeu.',
      checagem: [
        { tipo: 'vf', p: 'Para Freire, ensinar é transferir conhecimento.', certa: false, porque: 'Ensinar é criar possibilidades para a produção do conhecimento.', secao: 'planejamento' },
        { tipo: 'escolha', p: 'A obra Didática Magna é de:', alts: ['Comenius', 'Libâneo', 'Candau', 'Freire'], porque: 'Comenius, século XVII.', secao: 'didatica' },
        { tipo: 'completar', p: 'Na aprendizagem baseada em problemas, o ______ vem antes da teoria.', alts: ['problema', 'exame', 'resumo', 'livro-texto'], porque: 'O problema puxa a busca pelo conhecimento.', secao: 'ativas' },
        { tipo: 'vf', p: 'O estágio, cumpridos os requisitos legais, não cria vínculo de emprego.', certa: true, porque: 'Art. 3º da Lei 11.788/2008.', secao: 'ept' },
        { tipo: 'escolha', p: 'A dimensão da didática que pergunta "para que e para quem ensinar" é a:', alts: ['político-social', 'técnica', 'instrumental', 'administrativa'], porque: 'É a dimensão que trata dos fins.', secao: 'didatica' },
        { tipo: 'escolha', p: 'Na EPT, a prática profissional deve:', alts: ['atravessar todo o curso', 'ficar só no estágio final', 'ser opcional e extracurricular', 'substituir as aulas teóricas'], porque: 'É intrínseca ao currículo.', secao: 'ept' },
      ],
      mapa: {
        'edu-didatica-1': 'didatica', 'edu-didatica-2': 'didatica', 'edu-didatica-3': 'didatica', 'edu-didatica-4': 'didatica',
        'edu-planejamento-1': 'ativas', 'edu-planejamento-2': 'ativas', 'edu-planejamento-3': 'planejamento', 'edu-planejamento-4': 'planejamento',
        'edu-metodologias-1': 'ept', 'edu-metodologias-2': 'ativas', 'edu-metodologias-3': 'ept', 'edu-metodologias-4': 'ept',
      },
      ligacoes: ['edu-avaliacao', 'edu-curriculo'],
    },

    'edu-aprendizagem': {
      fichas: ['edu-avaliacao', 'edu-relacao'],
      titulo: 'Avaliação e relação professor-aluno',
      edital: 'Conhecimentos Educacionais, itens 3 e 4: avaliação na EPT; relação professor-aluno.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 8,
      conferido: 'LDB art. 24, V, conferida no planalto.gov.br; Luckesi, Hoffmann, Freire, Vygotsky, Ausubel e Piaget, de memória, em 2026-12-24',
      naProva: 'Trocar formativa por diagnóstica; inverter qualitativo e quantitativo na LDB; achar que Luckesi iguala avaliar e examinar; confundir ZDP com subsunçor.',
      antes: [
        'Uma atividade no primeiro dia, sem nota, para saber o que a turma já sabe, é avaliação de que tipo?',
        'Para Vygotsky, o ensino deve focar o que o aluno já faz sozinho?',
      ],
      ideia: 'Avaliar e mediar são a mesma atitude vista de dois lados: **descobrir onde o aluno está** para ajudá-lo a ir além.',
      termos: [
        ['Avaliação diagnóstica', 'no início, para conhecer os saberes prévios.'],
        ['Avaliação formativa', 'durante, para regular o ensino e dar retorno.'],
        ['Avaliação somativa', 'no fim, para verificar o resultado de uma etapa.'],
        ['Educação bancária', 'o professor deposita conteúdos em alunos passivos (Freire).'],
        ['ZDP', 'distância entre o que o aluno faz sozinho e o que faz com ajuda (Vygotsky).'],
        ['Subsunçor', 'conhecimento prévio em que o novo se ancora (Ausubel).'],
      ],
      secoes: [
        {
          id: 'funcoes', titulo: '1. Funções da avaliação',
          quadro: {
            cab: ['Função', 'Quando', 'Para quê'],
            linhas: [
              ['**Diagnóstica**', 'início', 'saber de onde se parte'],
              ['**Formativa**', 'durante', 'regular o ensino, dar retorno'],
              ['**Somativa**', 'fim da etapa', 'verificar e registrar o resultado'],
            ],
          },
          texto: L(
            'A mesma prova pode cumprir funções diferentes; o que define é o **uso** que se faz do resultado.'),
          pare: { p: 'Um questionário no meio da unidade, com comentários para cada aluno, tem que função?', r: 'Formativa: acompanha e orienta durante o processo.' },
        },
        {
          id: 'lei', titulo: '2. O que diz a LDB e o que dizem os autores',
          texto: L(
            '**LDB, art. 24, V, a:** avaliação **contínua e cumulativa**, com **prevalência dos aspectos qualitativos sobre os quantitativos** e dos resultados **ao longo do período** sobre os de eventuais provas finais.',
            '**Luckesi** opõe **examinar** (classificar, aprovar ou reprovar, excluir) a **avaliar** (diagnosticar para decidir e incluir).',
            '**Hoffmann** propõe a **avaliação mediadora**: acompanhar, dialogar e intervir.',
            'Na **EPT**, avaliar articula teoria e prática, saber e saber fazer, na perspectiva da formação humana integral e omnilateral.'),
          pare: { p: 'Pela LDB, valem mais as provas finais ou os resultados ao longo do período?', r: 'Os resultados ao longo do período.' },
        },
        {
          id: 'freire', titulo: '3. Freire: bancária × problematizadora',
          texto: L(
            'Na **educação bancária**, o professor sabe e deposita; o aluno não sabe e recebe.',
            'Na **problematizadora**, o diálogo parte da realidade dos educandos; educador e educando aprendem juntos e leem criticamente o mundo.',
            'Mediação docente e respeito à diversidade: o professor reconhece os saberes que o aluno traz do trabalho e da vida.'),
          pare: { p: 'O professor parte do que os alunos vivem no trabalho e dialoga. Bancária ou problematizadora?', r: 'Problematizadora.' },
        },
        {
          id: 'teorias', titulo: '4. Vygotsky, Piaget e Ausubel',
          texto: L(
            '**Vygotsky:** a aprendizagem é social e mediada (por pessoas e instrumentos). A **ZDP** fica entre o nível real (faz sozinho) e o potencial (faz com ajuda). É ali que o ensino rende.',
            '**Piaget:** o sujeito constrói o conhecimento por **assimilação** (encaixa o novo nos esquemas), **acomodação** (muda os esquemas) e **equilibração**. Propôs estágios de desenvolvimento.',
            '**Ausubel:** aprendizagem **significativa** ancora o novo nos subsunçores; a **mecânica** decora sem relação. O que o aluno já sabe é o fator mais importante.'),
          pare: { p: 'Decorar uma fórmula sem relacioná-la a nada é aprendizagem significativa?', r: 'Não. É mecânica.' },
        },
      ],
      vizinho: '**Avaliação somativa** não é sinônimo de **classificatória**: somativa diz quando (no fim); classificatória diz o uso (ranquear e excluir).',
      caso: {
        titulo: 'Uma professora de técnico em Logística avalia a turma',
        passos: [
          'Primeiro dia: atividade sem nota para conhecer o que já sabem (diagnóstica).',
          'Descobre que vários alunos já trabalham em armazéns e parte dessas experiências (problematizadora).',
          'Durante a unidade, dá retorno escrito a cada exercício (formativa).',
          'Quem ainda não monta o inventário sozinho consegue com a ajuda de um colega: está na ZDP.',
          'Armadilha: decidir a nota só pela prova final, contra a LDB.',
          'No fim, uma situação-problema real verifica o resultado (somativa).',
          'A nota considera o percurso, com prevalência do qualitativo.',
        ],
      },
      banca: [
        ['Diagnóstica ↔ formativa', 'início × durante.'],
        ['LDB', 'qualitativo prevalece sobre quantitativo.'],
        ['Avaliar ↔ examinar', 'incluir × classificar (Luckesi).'],
        ['Bancária ↔ problematizadora', 'depósito × diálogo.'],
        ['ZDP ↔ subsunçor', 'Vygotsky × Ausubel.'],
      ],
      macete: 'Avaliação tem **hora e uso**: antes para conhecer, durante para ajustar, depois para fechar.',
      checagem: [
        { tipo: 'escolha', p: 'A avaliação para conhecer os saberes prévios é a:', alts: ['diagnóstica', 'somativa', 'formativa', 'classificatória'], porque: 'É feita no início.', secao: 'funcoes' },
        { tipo: 'vf', p: 'A LDB manda que os aspectos quantitativos prevaleçam sobre os qualitativos.', certa: false, porque: 'É o contrário.', secao: 'lei' },
        { tipo: 'completar', p: 'Para Vygotsky, a zona de desenvolvimento ______ está entre o nível real e o potencial.', alts: ['proximal', 'final', 'operatório', 'concreto'], porque: 'Zona de desenvolvimento proximal.', secao: 'teorias' },
        { tipo: 'escolha', p: 'Avaliação mediadora é associada a:', alts: ['Jussara Hoffmann', 'Skinner', 'Tyler', 'Comenius'], porque: 'Proposta de Hoffmann.', secao: 'lei' },
        { tipo: 'vf', p: 'Na educação problematizadora, educador e educando aprendem juntos.', certa: true, porque: 'É a proposta dialógica de Freire.', secao: 'freire' },
        { tipo: 'escolha', p: 'Modificar um esquema mental para dar conta do novo é, para Piaget:', alts: ['acomodação', 'assimilação', 'subsunção', 'mediação'], porque: 'A assimilação encaixa; a acomodação muda o esquema.', secao: 'teorias' },
      ],
      mapa: {
        'edu-avaliacao-1': 'funcoes', 'edu-avaliacao-2': 'funcoes', 'edu-avaliacao-3': 'lei', 'edu-avaliacao-4': 'lei',
        'edu-relacao-1': 'teorias', 'edu-relacao-2': 'freire', 'edu-relacao-3': 'teorias', 'edu-relacao-4': 'freire',
      },
      ligacoes: ['edu-didatica', 'edu-tendencias'],
    },

    'edu-ept': {
      fichas: ['edu-fundamentos', 'edu-historia', 'edu-formas'],
      titulo: 'EPT: fundamentos, história e formas de oferta',
      edital: 'Conhecimentos Educacionais, itens 6 e 7: EPT, constituição histórica, fundamentos e bases legais.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 9,
      conferido: 'LDB arts. 36-B, 36-C e 39 e Lei 11.892 art. 8º conferidos no planalto.gov.br; Saviani, Frigotto, Ciavatta e Ramos, de memória, em 2026-12-24',
      naProva: 'Ler "trabalho como princípio educativo" ao pé da letra; confundir politecnia com muitas técnicas; trocar os decretos 2.208 e 5.154; trocar integrada e concomitante; inverter 50% e 20%.',
      antes: [
        'Trabalho como princípio educativo é pôr o aluno para trabalhar?',
        'Em 1998, uma escola federal podia oferecer técnico integrado ao ensino médio?',
      ],
      ideia: 'A EPT brasileira nasceu **dual** (escola de pensar para uns, de fazer para outros). Os fundamentos atuais propõem o contrário: **formação humana integral**, unindo trabalho, ciência, tecnologia e cultura.',
      termos: [
        ['Trabalho como princípio educativo', 'o trabalho, como produção da existência humana, é base da formação.'],
        ['Omnilateralidade', 'desenvolvimento de todas as dimensões humanas.'],
        ['Politecnia', 'domínio dos fundamentos científicos das técnicas.'],
        ['Dualidade estrutural', 'escola propedêutica para elites e profissional para trabalhadores.'],
        ['Forma integrada', 'mesma instituição, matrícula única.'],
        ['Forma subsequente', 'para quem já concluiu o ensino médio.'],
      ],
      secoes: [
        {
          id: 'fundamentos', titulo: '1. Fundamentos: trabalho, omnilateralidade, politecnia',
          texto: L(
            '**Trabalho como princípio educativo** (Saviani, apoiado em Marx e Gramsci): o ser humano se faz trabalhando, transformando a natureza. Por isso o trabalho organiza a formação. **Não** é pôr o aluno para trabalhar nem treiná-lo para um posto.',
            '**Omnilateral** é formar a pessoa inteira (intelectual, física, ética, estética, política); **unilateral** é formar só a mão de obra.',
            '**Politecnia** é entender os princípios que sustentam as técnicas, não somar técnicas.',
            '**Formação humana integral** (Frigotto, Ciavatta, Ramos): articular trabalho, ciência, tecnologia e cultura, superando a dualidade.'),
          pare: { p: 'Um curso que ensina a operar uma máquina sem explicar seus princípios realiza a politecnia?', r: 'Não. Isso é adestramento; politecnia exige os fundamentos.' },
        },
        {
          id: 'historia', titulo: '2. Linha do tempo',
          quadro: {
            cab: ['Ano', 'Marco'],
            linhas: [
              ['**1909**', 'Decreto 7.566: 19 Escolas de Aprendizes Artífices (Nilo Peçanha), para "desfavorecidos da fortuna"'],
              ['**1942**', 'Reforma Capanema (Leis Orgânicas) e criação do Senai'],
              ['**1959**', 'Escolas Técnicas Federais, como autarquias'],
              ['**1971**', 'Lei 5.692: profissionalização compulsória no 2º grau'],
              ['**1978**', 'primeiros CEFETs'],
              ['**1997**', 'Decreto 2.208: separa ensino médio e técnico'],
              ['**2004**', 'Decreto 5.154: volta o integrado'],
              ['**2008**', 'Lei 11.741 (EPT na LDB) e Lei 11.892 (Institutos Federais)'],
            ],
          },
          texto: L(
            'O caráter assistencialista do começo mostra a dualidade: a escola profissional era para os pobres.'),
          pare: { p: 'Qual decreto separou o ensino médio do técnico?', r: 'O 2.208/1997. O 5.154/2004 desfez a separação.' },
        },
        {
          id: 'formas', titulo: '3. Formas de oferta e cursos',
          texto: L(
            '**LDB, art. 36-B:** a técnica de nível médio é **articulada** com o ensino médio ou **subsequente** (para quem já o concluiu).',
            '**Art. 36-C:** a articulada é **integrada** (mesma instituição, **matrícula única**) ou **concomitante** (matrículas distintas, na mesma ou em outra instituição).',
            '**Art. 39, § 2º:** cursos de formação inicial e continuada (qualificação), técnica de nível médio e tecnológica de graduação e pós-graduação.',
            '**Lei 11.892, art. 8º:** os IFs garantem no mínimo **50%** das vagas para técnico de nível médio (prioritariamente integrado) e **20%** para licenciaturas.'),
          pare: { p: 'Matrículas distintas, mesmo na mesma escola: integrada ou concomitante?', r: 'Concomitante. Integrada exige matrícula única.' },
        },
      ],
      vizinho: '**Politecnia** não é **polivalência**: polivalente faz várias tarefas; politécnico entende os fundamentos científicos do que faz.',
      caso: {
        titulo: 'Um campus revê a oferta de cursos',
        passos: [
          'O conselho relembra a origem: Escolas de Aprendizes Artífices, de 1909, para os pobres.',
          'Propõe superar a dualidade com o técnico integrado, matrícula única.',
          'Para trabalhadores que já têm ensino médio, abre técnico subsequente.',
          'Armadilha: chamar de integrado um curso com duas matrículas; é concomitante.',
          'O plano garante metade das vagas para técnico de nível médio e um quinto para licenciaturas.',
          'O projeto do curso prevê explicar os fundamentos das técnicas: politecnia.',
          'As disciplinas articulam trabalho, ciência, tecnologia e cultura.',
        ],
      },
      banca: [
        ['Trabalho como princípio educativo', 'fundamento da formação, não emprego do aluno.'],
        ['Politecnia', 'fundamentos, não soma de técnicas.'],
        ['2.208 ↔ 5.154', 'separa × reintegra.'],
        ['Integrada ↔ concomitante', 'matrícula única × matrículas distintas.'],
        ['IFs: 50% e 20%', 'técnico × licenciatura.'],
      ],
      macete: 'Decretos em ordem alfabética do sentido: **2**.208 **d**ivide, **5**.154 **s**oma de volta.',
      checagem: [
        { tipo: 'escolha', p: 'As Escolas de Aprendizes Artífices foram criadas em:', alts: ['1909', '1942', '1959', '2008'], porque: 'Decreto 7.566/1909.', secao: 'historia' },
        { tipo: 'vf', p: 'Na forma integrada, o aluno tem matrícula única.', certa: true, porque: 'Art. 36-C, I.', secao: 'formas' },
        { tipo: 'completar', p: 'A formação ______ desenvolve todas as dimensões humanas.', alts: ['omnilateral', 'unilateral', 'propedêutica', 'tecnicista'], porque: 'Omni = todos.', secao: 'fundamentos' },
        { tipo: 'escolha', p: 'A Lei 5.692/1971:', alts: ['tornou compulsória a profissionalização no 2º grau', 'criou os IFs', 'separou médio e técnico', 'criou o Senai'], porque: 'Profissionalização obrigatória.', secao: 'historia' },
        { tipo: 'vf', p: 'Os IFs devem garantir no mínimo 20% das vagas para técnico de nível médio.', certa: false, porque: 'São 50% para técnico; 20% é para licenciaturas.', secao: 'formas' },
        { tipo: 'escolha', p: 'Dualidade estrutural é:', alts: ['escola de elite separada da escola para trabalhadores', 'a união entre teoria e prática', 'o currículo integrado', 'a escola unitária'], porque: 'É a divisão que os fundamentos querem superar.', secao: 'fundamentos' },
      ],
      mapa: {
        'edu-fundamentos-1': 'fundamentos', 'edu-fundamentos-2': 'fundamentos', 'edu-fundamentos-3': 'fundamentos', 'edu-fundamentos-4': 'fundamentos',
        'edu-historia-1': 'historia', 'edu-historia-2': 'historia', 'edu-historia-3': 'historia', 'edu-historia-4': 'historia',
        'edu-formas-1': 'formas', 'edu-formas-2': 'formas', 'edu-formas-3': 'formas', 'edu-formas-4': 'formas',
      },
      ligacoes: ['leg-if', 'leg-ldb', 'edu-curriculo'],
    },

    'edu-ensino-pesquisa-extensao': {
      fichas: ['edu-indissociabilidade', 'edu-extensao', 'edu-pnept'],
      titulo: 'Ensino, pesquisa e extensão, curricularização e PNEPT',
      edital: 'Conhecimentos Educacionais, itens 8, 11 e 12: indissociabilidade, PNEPT e curricularização da extensão.',
      cargos: ['423'],
      tipo: 'lei',
      minutos: 9,
      conferido: 'CF art. 207, Lei 11.892 arts. 6º e 7º e Decreto 12.603/2025 conferidos no planalto.gov.br em 24/12/2026; Resolução CNE/CES 7/2018 de memória',
      naProva: 'Pôr a extensão fora da matriz; trocar 10% por outro percentual; achar que a PNEPT é lei; dizer que o Sinaept substitui o Sinaes; separar extensão de ensino.',
      antes: [
        'Qual o percentual mínimo de extensão na carga horária da graduação?',
        'Quem coordena o sistema de avaliação criado pela PNEPT?',
      ],
      ideia: 'Ensino, pesquisa e extensão são **uma coisa só vista de três lados**: aprender, investigar e devolver à sociedade, em diálogo.',
      termos: [
        ['Indissociabilidade', 'ensino, pesquisa e extensão não se separam (CF, art. 207).'],
        ['Pesquisa aplicada', 'investigação voltada a problemas concretos, ênfase dos IFs.'],
        ['Extensão', 'interação transformadora e dialógica entre instituição e sociedade.'],
        ['Curricularização', 'pôr a extensão dentro da matriz curricular, com carga horária própria.'],
        ['PNEPT', 'Política Nacional de EPT, instituída pelo Decreto 12.603/2025.'],
        ['Sinaept', 'Sistema Nacional de Avaliação da EPT, coordenado pelo Inep.'],
      ],
      secoes: [
        {
          id: 'indissociabilidade', titulo: '1. O princípio e os Institutos Federais',
          lei: [
            { ref: 'CF/88, art. 207', texto: 'As universidades gozam de autonomia didático-científica, administrativa e de gestão financeira e patrimonial, e obedecerão ao princípio de indissociabilidade entre ensino, pesquisa e extensão.' },
          ],
          texto: L(
            'Nos IFs, a Lei 11.892 manda realizar e estimular a **pesquisa aplicada**, a produção cultural, o empreendedorismo, o cooperativismo e o desenvolvimento científico e tecnológico, e desenvolver **extensão** articulada com o mundo do trabalho e os segmentos sociais (arts. 6º e 7º).',
            'A PNEPT amplia o princípio: **ensino, pesquisa, extensão e inovação**.'),
          pare: { p: 'A pesquisa nos IFs é restrita à pós-graduação?', r: 'Não. Atravessa todos os níveis, com ênfase na pesquisa aplicada.' },
        },
        {
          id: 'extensao', titulo: '2. Curricularização da extensão',
          texto: L(
            '**Resolução CNE/CES 7/2018:** a extensão integra a matriz curricular e é processo interdisciplinar, político educacional, cultural, científico e tecnológico, de interação transformadora com a sociedade.',
            'Mínimo de **10% da carga horária curricular** dos cursos de **graduação** (estratégia 12.7 do PNE 2014-2024).',
            'Modalidades: **programas, projetos, cursos e oficinas, eventos e prestação de serviços**.',
            'O estudante é **protagonista**. **Freire** ("Extensão ou Comunicação?") critica a extensão como transmissão de mão única, que chama de invasão cultural; propõe a comunicação dialógica.'),
          pare: { p: 'Uma palestra em que a instituição "leva o saber" sem ouvir a comunidade é o modelo defendido?', r: 'Não. É a extensão de mão única criticada por Freire.' },
        },
        {
          id: 'pnept', titulo: '3. PNEPT: Decreto 12.603/2025',
          texto: L(
            'A **Lei 14.645/2023** alterou a LDB e previu a política; o **Decreto 12.603/2025** instituiu a **PNEPT**, articulada com o **PNE**, e o **Sinaept**.',
            'Princípios (art. 2º), entre eles: indissociabilidade entre ensino, pesquisa, extensão e inovação; **centralidade do trabalho como princípio educativo**; integração de ciência, tecnologia, desenvolvimento sustentável e cultura; indissociabilidade entre teoria e prática; respeito às diferenças regionais, culturais, étnico-raciais e de gênero; transparência e governança democrática; autonomia da instituição.',
            'Diretrizes (art. 3º), entre elas: **acesso, permanência e êxito**; itinerários formativos diversificados; economias circular, verde e criativa; **verticalização**; **formação digital**; **interiorização** da oferta.'),
          pare: { p: 'A PNEPT foi instituída por lei ou por decreto?', r: 'Por decreto, o 12.603/2025, que regulamentou o previsto na Lei 14.645/2023.' },
        },
        {
          id: 'sinaept', titulo: '4. Sinaept e catálogos',
          texto: L(
            'O **Sinaept** orienta a aferição da qualidade de instituições e cursos de EPT. O **Inep** coordena sua implementação (art. 18).',
            'Dimensões (art. 19): condições de oferta; estatísticas de oferta, fluxo e rendimento; avaliação de conhecimentos e habilidades práticas; articulação com o mundo do trabalho; **acompanhamento dos egressos**.',
            'Os catálogos nacionais de cursos técnicos e de cursos superiores de tecnologia organizam a oferta por eixos (art. 12).',
            'O Sinaept é da EPT; não substitui o **Sinaes**, da educação superior.'),
          pare: { p: 'O Sinaept é coordenado pelo Ministério do Trabalho?', r: 'Não. Pelo Inep.' },
        },
      ],
      vizinho: '**Extensão** não é **estágio**: estágio é ato educativo com termo de compromisso numa concedente; extensão é ação com a comunidade, que pode ou não envolver prestação de serviço.',
      caso: {
        titulo: 'Um curso de tecnologia curriculariza a extensão',
        passos: [
          'O projeto do curso reserva 10% da carga horária para extensão.',
          'Os alunos montam com pescadores oficinas de conservação do pescado.',
          'Antes, ouvem os saberes da comunidade: diálogo, não invasão cultural.',
          'Do problema nasce uma pesquisa aplicada sobre embalagens.',
          'Armadilha: lançar essas horas como "atividade complementar fora da matriz".',
          'A ação segue a PNEPT: trabalho como princípio educativo e respeito às diferenças.',
          'O Sinaept, pelo Inep, acompanha mais tarde a inserção dos egressos.',
        ],
      },
      banca: [
        ['Art. 207', 'ensino, pesquisa e extensão indissociáveis.'],
        ['Curricularização', 'mínimo de 10% na graduação.'],
        ['PNEPT', 'Decreto 12.603/2025.'],
        ['Sinaept', 'coordenado pelo Inep; não substitui o Sinaes.'],
        ['Princípio 1 da PNEPT', 'acrescenta a inovação.'],
      ],
      macete: 'Extensão é **mão dupla**: se só a instituição fala, não é extensão, é aula fora da sala.',
      checagem: [
        { tipo: 'escolha', p: 'O percentual mínimo de extensão na carga horária da graduação é:', alts: ['10%', '20%', '5%', '50%'], porque: 'Resolução CNE/CES 7/2018.', secao: 'extensao' },
        { tipo: 'vf', p: 'A PNEPT é articulada com o Plano Nacional de Educação.', certa: true, porque: 'Art. 1º do Decreto 12.603/2025.', secao: 'pnept' },
        { tipo: 'completar', p: 'O Sinaept tem implementação coordenada pelo ______.', alts: ['Inep', 'CNE', 'Ministério do Trabalho', 'Capes'], porque: 'Art. 18.', secao: 'sinaept' },
        { tipo: 'escolha', p: 'É diretriz da PNEPT:', alts: ['interiorização da oferta', 'separação entre teoria e prática', 'prioridade da pesquisa básica', 'extinção dos itinerários formativos'], porque: 'Art. 3º, VIII.', secao: 'pnept' },
        { tipo: 'vf', p: 'A indissociabilidade entre ensino, pesquisa e extensão está no art. 207 da Constituição.', certa: true, porque: 'É o texto do artigo.', secao: 'indissociabilidade' },
        { tipo: 'escolha', p: 'Freire critica a extensão entendida como:', alts: ['transmissão de mão única', 'diálogo com a comunidade', 'pesquisa aplicada', 'interação transformadora'], porque: 'Chama de invasão cultural.', secao: 'extensao' },
      ],
      mapa: {
        'edu-indissociabilidade-1': 'indissociabilidade', 'edu-indissociabilidade-2': 'indissociabilidade', 'edu-indissociabilidade-3': 'indissociabilidade', 'edu-indissociabilidade-4': 'indissociabilidade',
        'edu-extensao-1': 'extensao', 'edu-extensao-2': 'extensao', 'edu-extensao-3': 'extensao', 'edu-extensao-4': 'extensao',
        'edu-pnept-1': 'pnept', 'edu-pnept-2': 'pnept', 'edu-pnept-3': 'sinaept', 'edu-pnept-4': 'pnept',
      },
      ligacoes: ['leg-if', 'edu-fundamentos'],
    },

    'edu-curriculo': {
      fichas: ['edu-curriculo', 'edu-interdisciplinaridade', 'edu-tendencias'],
      titulo: 'Currículo, interdisciplinaridade e tendências pedagógicas',
      edital: 'Conhecimentos Educacionais, itens 9, 13 e 14: currículo integrado, interdisciplinaridade e tendências pedagógicas.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 9,
      conferido: 'Ramos, Silva, Sacristán, Japiassu, Fazenda, Libâneo e Saviani, escritos de memória em 2026-12-24',
      naProva: 'Chamar justaposição de integração; trocar multi por inter; classificar a Escola Nova como progressista; atribuir eficiência às teorias críticas.',
      antes: [
        'Disciplinas gerais de manhã e técnicas à tarde, sem planejamento comum, formam um currículo integrado?',
        'A pedagogia "renovada progressivista" é uma tendência progressista?',
      ],
      ideia: 'Currículo nunca é neutro: **o que se ensina, como se junta e para quê** revela uma concepção de educação, e a banca quer que você reconheça qual.',
      termos: [
        ['Currículo oculto', 'normas e valores aprendidos sem estar declarados.'],
        ['Currículo integrado', 'articula formação geral e técnica em torno de trabalho, ciência, tecnologia e cultura.'],
        ['Multidisciplinaridade', 'disciplinas lado a lado, sem cooperação.'],
        ['Interdisciplinaridade', 'troca real de conceitos e métodos, com coordenação comum.'],
        ['Tendência liberal', 'educação que prepara o indivíduo para a sociedade como ela é.'],
        ['Tendência progressista', 'educação ligada à crítica e à transformação social.'],
      ],
      secoes: [
        {
          id: 'curriculo', titulo: '1. Currículo: tipos e teorias',
          texto: L(
            '**Formal** (prescrito, no papel), **real** (o que acontece na sala), **oculto** (o que se aprende sem estar dito: obediência, silêncio, quem fala).',
            'Teorias: **tradicionais** (Bobbitt, Tyler): eficiência, objetivos mensuráveis. **Críticas** (Apple, Giroux, Bourdieu): ideologia, poder, reprodução. **Pós-críticas**: identidade, diferença, gênero, raça, multiculturalismo.',
            '**Currículo integrado** (Ramos, Ciavatta, Frigotto): integra formação geral e técnica a partir do trabalho, da ciência, da tecnologia e da cultura. Justapor disciplinas **não é** integrar.'),
          pare: { p: 'Organizar o currículo por objetivos mensuráveis é traço de qual teoria?', r: 'Tradicional (Tyler).' },
        },
        {
          id: 'inter', titulo: '2. Multi, pluri, inter e trans',
          quadro: {
            cab: ['Nível', 'Ideia'],
            linhas: [
              ['**Multi**', 'várias disciplinas sobre um tema, lado a lado, sem cooperação'],
              ['**Pluri**', 'justaposição com alguma cooperação, sem coordenação comum'],
              ['**Inter**', 'troca de conceitos e métodos, coordenação comum'],
              ['**Trans**', 'ultrapassa as fronteiras das disciplinas'],
            ],
          },
          texto: L(
            'A interdisciplinaridade **não elimina** as disciplinas; faz com que dialoguem. Para **Ivani Fazenda**, é também atitude do professor: abertura e parceria. **Japiassu** é referência pioneira no Brasil.'),
          pare: { p: 'Cada professor fala de energia na sua aula, sem combinar nada. Que nível?', r: 'Multidisciplinaridade.' },
        },
        {
          id: 'tendencias', titulo: '3. Tendências pedagógicas (Libâneo)',
          quadro: {
            cab: ['Grupo', 'Tendência', 'Marca'],
            linhas: [
              ['Liberal', '**Tradicional**', 'professor e conteúdo no centro, exposição'],
              ['Liberal', '**Renovada progressivista**', 'Escola Nova, Dewey, aprender fazendo'],
              ['Liberal', '**Renovada não diretiva**', 'Rogers, professor facilitador'],
              ['Liberal', '**Tecnicista**', 'behaviorismo, instrução programada, eficiência'],
              ['Progressista', '**Libertadora**', 'Freire, temas geradores, diálogo'],
              ['Progressista', '**Libertária**', 'autogestão, antiautoritarismo'],
              ['Progressista', '**Crítico-social dos conteúdos**', 'conteúdos como instrumento de emancipação'],
            ],
          },
          texto: L(
            'Atenção: a **renovada progressivista é liberal**, apesar do nome.',
            '**Saviani** propõe a **pedagogia histórico-crítica**: prática social inicial, problematização, instrumentalização, catarse e prática social final.',
            'O **tecnicismo** marcou os anos 1970, junto com a Lei 5.692/1971: o professor vira executor de manuais, e o aluno, receptor de passos curtos com reforço imediato.',
            'Na **não diretiva**, de Rogers, o centro é o aluno e sua autorrealização; o professor apenas facilita. Na **tradicional**, o centro é o professor que expõe e o conteúdo que se repete.'),
          pare: { p: 'Temas geradores e círculos de cultura são de qual tendência?', r: 'Libertadora, de Paulo Freire.' },
        },
      ],
      vizinho: '**Interdisciplinaridade** é um modo de relacionar disciplinas; **currículo integrado** é uma proposta de formação inteira. A primeira ajuda a realizar a segunda.',
      caso: {
        titulo: 'Uma coordenação reescreve o projeto de um técnico integrado',
        passos: [
          'Hoje, gerais de manhã e técnicas à tarde, sem conversa: justaposição.',
          'Armadilha: chamar isso de currículo integrado só porque a matrícula é única.',
          'A equipe escolhe eixos de trabalho, ciência, tecnologia e cultura.',
          'Física e Mecânica planejam juntas a unidade de máquinas: interdisciplinaridade.',
          'Discute-se o currículo oculto das regras de sala que silenciam as alunas.',
          'Opta-se pela histórica-crítica: partir da prática social da região.',
          'O tecnicismo das apostilas de passos curtos é abandonado.',
        ],
      },
      banca: [
        ['Justaposição ↔ integração', 'lado a lado × articulado.'],
        ['Multi ↔ inter', 'sem troca × com troca.'],
        ['Renovada progressivista', 'é liberal.'],
        ['Tradicional ↔ crítica (currículo)', 'eficiência × poder e ideologia.'],
        ['Libertadora', 'Freire, temas geradores.'],
      ],
      macete: 'Para tendência, procure o **centro da aula**: professor (tradicional), aluno (renovada), técnica (tecnicista), realidade social (progressistas).',
      checagem: [
        { tipo: 'escolha', p: 'O currículo oculto é:', alts: ['o que se aprende sem estar declarado', 'o currículo prescrito', 'a ementa da disciplina', 'o currículo integrado'], porque: 'Normas e valores implícitos.', secao: 'curriculo' },
        { tipo: 'vf', p: 'A interdisciplinaridade exige abolir as disciplinas.', certa: false, porque: 'Ela faz as disciplinas dialogarem.', secao: 'inter' },
        { tipo: 'completar', p: 'A tendência ______ é de base behaviorista.', alts: ['tecnicista', 'libertadora', 'libertária', 'não diretiva'], porque: 'Instrução programada e reforço.', secao: 'tendencias' },
        { tipo: 'escolha', p: 'A pedagogia histórico-crítica é de:', alts: ['Dermeval Saviani', 'Carl Rogers', 'John Dewey', 'Ralph Tyler'], porque: 'Saviani.', secao: 'tendencias' },
        { tipo: 'vf', p: 'Para Libâneo, a Escola Nova é uma tendência liberal.', certa: true, porque: 'Renovada progressivista, entre as liberais.', secao: 'tendencias' },
        { tipo: 'escolha', p: 'Ideologia, poder e reprodução são temas das teorias de currículo:', alts: ['críticas', 'tradicionais', 'tecnicistas', 'não diretivas'], porque: 'Apple, Giroux, Bourdieu.', secao: 'curriculo' },
      ],
      mapa: {
        'edu-curriculo-1': 'curriculo', 'edu-curriculo-2': 'curriculo', 'edu-curriculo-3': 'curriculo', 'edu-curriculo-4': 'curriculo',
        'edu-interdisciplinaridade-1': 'inter', 'edu-interdisciplinaridade-2': 'inter', 'edu-interdisciplinaridade-3': 'inter', 'edu-interdisciplinaridade-4': 'inter',
        'edu-tendencias-1': 'tendencias', 'edu-tendencias-2': 'tendencias', 'edu-tendencias-3': 'tendencias', 'edu-tendencias-4': 'tendencias',
      },
      ligacoes: ['ges-ppp', 'edu-fundamentos'],
    },

    'edu-diversidade': {
      fichas: ['edu-inclusao', 'edu-etnico', 'edu-tdic'],
      titulo: 'Inclusão, relações étnico-raciais e de gênero, e tecnologias digitais',
      edital: 'Conhecimentos Educacionais, itens 5, 15 e 17: tecnologias e IA; educação inclusiva; relações étnico-raciais e de gênero.',
      cargos: ['423'],
      tipo: 'conceito',
      minutos: 9,
      conferido: 'LDB arts. 26-A e 79-B, Leis 12.764/2012, 13.146/2015, 14.533/2023 e 14.759/2023 no planalto.gov.br; Política de 2008 e TPACK/SAMR de memória, em 2026-12-24',
      naProva: 'Tratar o AEE como substitutivo; confundir integração e inclusão; esquecer os indígenas na Lei 11.645; restringir o art. 26-A às públicas; achar que tecnologia garante aprendizagem.',
      antes: [
        'O atendimento educacional especializado pode substituir a turma comum?',
        'A história afro-brasileira e indígena é tema só da disciplina de história?',
      ],
      ideia: 'Diversidade é ponto de partida, não exceção: a escola **muda para que todos aprendam**, e a tecnologia serve a isso quando tem intenção pedagógica.',
      termos: [
        ['Inclusão', 'a escola se transforma para acolher todos.'],
        ['Integração', 'o aluno é que precisa se adaptar à escola.'],
        ['AEE', 'atendimento educacional especializado, complementar ou suplementar.'],
        ['DUA', 'desenho universal para a aprendizagem: várias formas de engajar, apresentar e expressar.'],
        ['Art. 26-A', 'obriga o estudo da história e cultura afro-brasileira e indígena.'],
        ['TPACK', 'integração de conhecimentos tecnológicos, pedagógicos e de conteúdo.'],
      ],
      secoes: [
        {
          id: 'inclusao', titulo: '1. Educação inclusiva e AEE',
          texto: L(
            'Público da educação especial (Política de 2008): estudantes com **deficiência**, **transtornos globais do desenvolvimento** (hoje, **TEA**) e **altas habilidades/superdotação**.',
            'O **AEE** é **complementar ou suplementar**, nunca substitutivo; de preferência em salas de recursos multifuncionais, no contraturno (Decreto 7.611/2011).',
            '**Integração**: o aluno se adapta. **Inclusão**: a escola se transforma. A LBI (Lei 13.146, art. 28) assegura sistema inclusivo em todos os níveis.',
            'A pessoa com TEA é pessoa com deficiência para todos os efeitos legais (Lei 12.764/2012). O **DUA** planeja, desde o início, várias formas de acesso.'),
          pare: { p: 'Estudante com altas habilidades é público da educação especial?', r: 'Sim, ao lado de deficiência e TEA.' },
        },
        {
          id: 'etnico', titulo: '2. Relações étnico-raciais e de gênero',
          texto: L(
            '**Art. 26-A da LDB:** nos estabelecimentos de **ensino fundamental e médio, públicos e privados**, é obrigatório o estudo da história e cultura **afro-brasileira e indígena**.',
            'A **Lei 10.639/2003** incluiu a afro-brasileira; a **Lei 11.645/2008** acrescentou a indígena.',
            'O conteúdo atravessa **todo o currículo**, em especial artes, literatura e história.',
            '**20 de novembro**: Dia Nacional da Consciência Negra (art. 79-B), feriado nacional desde a Lei 14.759/2023.',
            'As diretrizes de 2004 (Resolução CNE/CP 1/2004) alcançam também o ensino superior. Gênero é construção social; a escola promove a igualdade e combate a discriminação.'),
          pare: { p: 'O art. 26-A vale para escolas privadas?', r: 'Sim: públicas e privadas, de fundamental e médio.' },
        },
        {
          id: 'tdic', titulo: '3. Tecnologias digitais e inteligência artificial',
          texto: L(
            '**TPACK** (Mishra e Koehler): tecnologia só funciona integrada ao conteúdo e à pedagogia.',
            '**SAMR** (Puentedura): **substituição** (troca a ferramenta, mesma tarefa), **aumento** (melhoria funcional), **modificação** (redesenha a tarefa), **redefinição** (tarefa antes impossível).',
            'A **Lei 14.533/2023** instituiu a Política Nacional de Educação Digital.',
            'Uso **crítico e ético da IA**: verificar informações (a IA pode inventar), declarar o uso, preservar a autoria, proteger dados pessoais (LGPD), discutir vieses. Proibir tudo não forma para o uso crítico.',
            'Tecnologia assistiva amplia a participação: leitor de tela, legendas, Libras.'),
          pare: { p: 'Trocar o caderno pelo editor de texto, sem mudar a tarefa, é que nível do SAMR?', r: 'Substituição.' },
        },
      ],
      vizinho: '**AEE** não é **reforço escolar**: o AEE elimina barreiras (Braille, comunicação alternativa, enriquecimento para altas habilidades); reforço revê conteúdo.',
      caso: {
        titulo: 'Um campus revê suas práticas de inclusão',
        passos: [
          'Um estudante com TEA é matriculado na turma comum, com AEE no contraturno.',
          'Armadilha: propor uma "turma especial" separada; isso fere a perspectiva inclusiva.',
          'Os professores planejam com o DUA: vídeos legendados, textos acessíveis, várias formas de avaliação.',
          'O núcleo de estudos afro-brasileiros e indígenas propõe temas em todas as disciplinas.',
          'O 20 de novembro entra no calendário, sem limitar o tema ao mês.',
          'Um relatório feito por IA com normas inventadas vira aula sobre checagem de fontes.',
          'A turma combina regras de uso declarado da IA.',
        ],
      },
      banca: [
        ['AEE', 'complementar ou suplementar, não substitutivo.'],
        ['Inclusão ↔ integração', 'escola muda × aluno se adapta.'],
        ['Lei 11.645', 'acrescentou os indígenas.'],
        ['Art. 26-A', 'fundamental e médio, públicos e privados.'],
        ['SAMR', 'substituição é o nível mais baixo.'],
        ['Tecnologia', 'não garante aprendizagem sozinha.'],
      ],
      macete: 'Na inclusão, pergunte **"quem muda?"**: se é o aluno, é integração; se é a escola, é inclusão.',
      checagem: [
        { tipo: 'vf', p: 'O AEE substitui a escolarização na turma comum.', certa: false, porque: 'É complementar ou suplementar.', secao: 'inclusao' },
        { tipo: 'escolha', p: 'A Lei 11.645/2008 incluiu no art. 26-A a história e cultura:', alts: ['indígena', 'europeia', 'asiática', 'regional'], porque: 'A afro-brasileira já vinha da 10.639/2003.', secao: 'etnico' },
        { tipo: 'completar', p: 'No modelo SAMR, criar tarefas antes impossíveis é ______.', alts: ['redefinição', 'substituição', 'aumento', 'modificação'], porque: 'É o nível mais alto.', secao: 'tdic' },
        { tipo: 'escolha', p: 'É público da educação especial:', alts: ['estudante com altas habilidades', 'estudante com notas baixas', 'estudante trabalhador', 'estudante de outro estado'], porque: 'Altas habilidades integram o público.', secao: 'inclusao' },
        { tipo: 'vf', p: 'O art. 26-A vale também para escolas privadas.', certa: true, porque: 'Públicas e privadas.', secao: 'etnico' },
        { tipo: 'escolha', p: 'A Política Nacional de Educação Digital foi instituída pela:', alts: ['Lei 14.533/2023', 'Lei 11.645/2008', 'Lei 12.764/2012', 'Lei 13.146/2015'], porque: 'Lei 14.533/2023.', secao: 'tdic' },
      ],
      mapa: {
        'edu-inclusao-1': 'inclusao', 'edu-inclusao-2': 'inclusao', 'edu-inclusao-3': 'inclusao', 'edu-inclusao-4': 'inclusao',
        'edu-etnico-1': 'etnico', 'edu-etnico-2': 'etnico', 'edu-etnico-3': 'etnico', 'edu-etnico-4': 'etnico',
        'edu-tdic-1': 'tdic', 'edu-tdic-2': 'tdic', 'edu-tdic-3': 'tdic', 'edu-tdic-4': 'tdic',
      },
      ligacoes: ['leg-acess', 'leg-libras', 'leg-cotas', 'ges-tecnologia-educacional'],
    },
    //FIM
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
