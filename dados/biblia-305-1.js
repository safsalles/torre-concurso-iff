// Bíblia do cargo 305: rotinas de gestão de pessoas, princípios e estrutura (lote 1).
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'adm-ferias': {
      fichas: ['adm-ferias'],
      titulo: 'Férias e licença para capacitação: a rotina da CGP',
      edital: 'Específicas 305, item 3: apoio à gestão de pessoas: rotinas de administração de pessoal',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22 (Lei 8.112 e Decreto 9.991)',
      naProva: 'Números (12, 3, 2, 5 anos, 3 meses) e quem pode pedir, interromper ou acumular.',
      antes: [
        'Falta sem justificativa pode ser descontada das férias?',
        'Quem não usa a licença para capacitação pode juntar com a próxima?',
      ],
      ideia: 'Férias são **direito** de 30 dias por ano; a licença para capacitação é **possibilidade**, a cada 5 anos, que depende do interesse da Administração.',
      esquema: L(
        'Férias (30 dias)',
        '  1º período: exige 12 meses de exercício',
        '  parcelar: até 3 etapas (pedido + interesse)',
        '  acumular: até 2 períodos (necessidade do serviço)',
        'Licença para capacitação',
        '  cada 5 anos ──► até 3 meses, remunerada, sem acumular'),
      termos: [
        ['CGP', 'Coordenação de Gestão de Pessoas: o "RH" do campus.'],
        ['Período aquisitivo', 'o tempo trabalhado que dá direito às férias.'],
        ['Efetivo exercício', 'tempo que conta como trabalhado, mesmo em algumas ausências (férias, júri).'],
        ['Parcelamento', 'dividir as férias em partes.'],
        ['Quinquênio', 'período de 5 anos.'],
        ['Indenização', 'pagamento em dinheiro pelo que não foi usufruído.'],
      ],
      secoes: [
        {
          id: 'direito', titulo: '1. Quantos dias e a partir de quando', artigos: 'arts. 77 e 79',
          texto: L(
            'São **30 dias**. Só o **primeiro** período exige **12 meses de exercício**. Faltas **não** podem ser levadas à conta das férias: falta se resolve no salário, não no descanso.',
            'Para acumular, o motivo é a **necessidade do serviço**, e o limite são **2 períodos**, salvo lei específica.',
            'O parcelamento vai até **3 etapas** e exige duas coisas juntas: **pedido do servidor** e **interesse da Administração**. A chefia não impõe.',
            'Exceção: quem opera direta e permanentemente com Raios X ou substâncias radioativas tem **20 dias consecutivos por semestre**, sem acumular em hipótese alguma (art. 79).'),
          lei: [{ ref: 'Art. 77, caput', texto: 'trinta dias de férias, que podem ser acumuladas, **até o máximo de dois períodos**, no caso de **necessidade do serviço**, ressalvadas as hipóteses em que haja legislação específica.' }],
          pare: {
            p: 'A chefe do protocolo quer que a equipe tire as férias em 3 partes de 10 dias, para nunca faltar gente. Ela pode determinar isso?',
            r: 'Não. O parcelamento precisa do pedido do servidor, além do interesse da Administração (art. 77, § 3º). Ela pode organizar a escala.',
          },
        },
        {
          id: 'pagamento', titulo: '2. Pagamento e exoneração', artigos: 'art. 78',
          texto: L(
            '- A remuneração das férias é paga até **2 dias antes** do início.',
            '- O **adicional de um terço** (CF, art. 7º, XVII) vem na utilização do **primeiro** período parcelado, não é rateado.',
            '- Servidor **exonerado** recebe indenização das férias a que tiver direito e do período incompleto: **1/12 por mês** de exercício, ou fração **superior a 14 dias**.',
            'Na CGP: antes de fechar a saída de alguém, conte os meses trabalhados no período aquisitivo.'),
          pare: {
            p: 'Um técnico é exonerado com 5 meses e 15 dias no período incompleto. Quantos doze avos?',
            r: '6/12: os 15 dias passam de 14 e contam como mais um mês (art. 78, § 3º).',
          },
        },
        {
          id: 'interromper', titulo: '3. Interromper as férias', artigos: 'art. 80',
          texto: L(
            'A lista é **fechada**:',
            '- calamidade pública;',
            '- comoção interna;',
            '- convocação para júri, serviço militar ou eleitoral;',
            '- necessidade do serviço **declarada pela autoridade máxima** do órgão (no IF, não basta o chefe do setor).',
            'O restante é gozado **de uma só vez**.'),
          pare: {
            p: 'O coordenador liga e manda o servidor voltar das férias porque chegou muito processo. Vale?',
            r: 'Não. A necessidade do serviço só interrompe se declarada pela autoridade máxima do órgão ou entidade (art. 80).',
          },
        },
        {
          id: 'capacitacao', titulo: '4. Licença para capacitação', artigos: 'art. 87; Decreto 9.991, arts. 25 a 29',
          texto: L(
            'Após cada **5 anos** de efetivo exercício, o servidor **poderá**, no interesse da Administração, afastar-se **com remuneração** por **até 3 meses** para curso de capacitação. Os períodos **não se acumulam**.',
            'O Decreto 9.991/2019 detalha a rotina:',
            '- pode ser dividida em **até 6 parcelas**, a menor com **15 dias** no mínimo;',
            '- a carga horária deve ser de **30 horas semanais ou mais**;',
            '- no máximo **5%** dos servidores em exercício ao mesmo tempo (fração arredonda para cima);',
            '- o servidor só se ausenta **depois de publicado** o ato; a decisão sai em **30 dias** da entrega dos documentos.',
            'O tempo da licença conta como efetivo exercício (art. 102, VIII, "e").'),
          quadro: {
            cab: ['', 'Férias', 'Licença para capacitação'],
            linhas: [
              ['Natureza', 'direito anual', 'depende do interesse da Administração'],
              ['Duração', '30 dias', 'até 3 meses a cada 5 anos'],
              ['Acumula?', 'até 2 períodos', 'não'],
              ['Divide em', 'até 3', 'até 6 (mínimo 15 dias)'],
            ],
          },
          pare: {
            p: 'Um campus tem 90 servidores em exercício. Quantos podem estar juntos em licença para capacitação, no máximo?',
            r: '5: 5% de 90 é 4,5, que sobe para 5. O órgão pode fixar número menor (Decreto 9.991, art. 27).',
          },
        },
      ],
      vizinho: 'A licença para capacitação (art. 87) não é o afastamento para mestrado ou doutorado (art. 96-A), que é por tempo maior e exige seleção e permanência depois.',
      caso: {
        titulo: 'O pedido de dezembro na CGP',
        passos: [
          'Uma auxiliar de biblioteca pede 3 meses de licença para um curso, a começar em 10 dias.',
          'A CGP confere: ela tem 5 anos de efetivo exercício? Tem.',
          'O curso soma 30 horas semanais? Soma. Está no plano de capacitação do órgão? Está.',
          'Armadilha: "a chefia concordou, pode sair". Não pode: a saída depende da publicação do ato.',
          'A CGP confere também o limite de 5% e os meses de maior demanda (matrículas).',
          'Publicado o ato, ela se afasta, recebendo normalmente.',
        ],
      },
      banca: [
        ['3 ↔ 2', 'parcelas das férias × períodos acumuláveis'],
        ['"A Administração parcela de ofício"', 'falso: exige pedido do servidor'],
        ['"Os períodos de licença capacitação acumulam"', 'falso: não são acumuláveis (art. 87, parágrafo único)'],
        ['12 meses ↔ 5 anos', 'primeiras férias × licença para capacitação'],
        ['"poderá" ↔ "deverá"', 'a licença é concedida no interesse da Administração'],
      ],
      macete: '**Férias: 3 parcelas, 2 acumuladas.** Capacitação: 5 anos, 3 meses, zero acúmulo.',
      checagem: [
        { tipo: 'escolha', p: 'Para o segundo período de férias, a exigência de completar 12 meses antes de sair:', alts: ['não se aplica: a lei exige isso só no primeiro', 'vale igual', 'cai para 6 meses', 'sobe para 18 meses'],
          porque: 'Só o primeiro período aquisitivo exige 12 meses de exercício (art. 77, § 1º).', secao: 'direito' },
        { tipo: 'vf', p: 'Três faltas sem justificativa permitem reduzir as férias em três dias.', certa: false, porque: 'É vedado levar falta à conta de férias (art. 77, § 2º); a falta desconta da remuneração.', secao: 'direito' },
        { tipo: 'completar', p: 'A remuneração das férias é paga até ___ dias antes do início.', alts: ['2', '5', '10', '30'],
          porque: 'Art. 78, caput: até 2 dias antes.', secao: 'pagamento' },
        { tipo: 'escolha', p: 'Qual motivo NÃO está na lista para interromper férias?', alts: ['pedido do coordenador do curso', 'convocação para júri', 'calamidade pública', 'serviço eleitoral'],
          porque: 'A necessidade do serviço só vale se declarada pela autoridade máxima (art. 80).', secao: 'interromper' },
        { tipo: 'vf', p: 'O restante das férias interrompidas pode ser dividido em novas etapas.', certa: false, porque: 'O restante é gozado de uma só vez (art. 80, parágrafo único).', secao: 'interromper' },
        { tipo: 'completar', p: 'A licença para capacitação dura até ___ a cada quinquênio.', alts: ['3 meses', '1 mês', '6 meses', '1 ano'],
          porque: 'Art. 87: até três meses, com remuneração.', secao: 'capacitacao' },
      ],
      mapa: {
        'adm-ferias-1': 'direito', 'adm-ferias-2': 'direito', 'adm-ferias-3': 'capacitacao', 'adm-ferias-4': 'direito',
        'adm-ferias-n1': 'interromper', 'adm-ferias-n2': 'capacitacao', 'adm-ferias-n3': 'direito', 'adm-ferias-n4': 'capacitacao',
      },
      ligacoes: ['adm-capacitacao', 'adm-concessoes', 'adm-frequencia'],
    },
    'adm-concessoes': {
      fichas: ['adm-concessoes'],
      titulo: 'Concessões, licenças e afastamentos: como a CGP separa os pedidos',
      edital: 'Específicas 305, item 3: apoio à gestão de pessoas: rotinas de administração de pessoal',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 9,
      conferido: 'planalto.gov.br em 2026-12-22 (Lei 8.112, arts. 81 a 98)',
      naProva: 'Dias de cada concessão, quem recebe durante a licença e quem não pode pedir no estágio probatório.',
      antes: [
        'Primo morreu: o servidor pode faltar sem desconto?',
        'Licença para cuidar da mãe doente é sempre paga?',
      ],
      ideia: 'Antes de despachar um pedido, a CGP pergunta: é **concessão** (poucos dias), **licença** ou **afastamento**, e o servidor **continua recebendo**?',
      esquema: L(
        'Pedido de ausência',
        '  ├─ poucos dias, lista fechada ──► concessão (art. 97), sem desconto',
        '  ├─ motivo pessoal ou familiar ──► licença (arts. 81 a 92)',
        '  ├─ mandato, estudo, outro órgão ──► afastamento (arts. 93 a 96-A)',
        '  └─ só mudar o horário ──► horário especial (art. 98)'),
      termos: [
        ['Concessão', 'ausência curta que a lei garante sem nenhum prejuízo.'],
        ['Licença', 'período em que o servidor deixa de trabalhar por um motivo previsto em lei.'],
        ['Afastamento', 'saída do cargo para mandato, estudo, missão ou outro órgão.'],
        ['Perícia médica oficial', 'exame feito por médico a serviço do órgão.'],
        ['Estágio probatório', 'período de avaliação de quem acabou de entrar.'],
        ['Assentamento funcional', 'a pasta com o histórico do servidor.'],
      ],
      secoes: [
        {
          id: 'concessoes', titulo: '1. Concessões: a lista curta', artigos: 'art. 97',
          texto: L(
            'Sem qualquer prejuízo, o servidor pode ausentar-se:',
            '- **1 dia** para doar sangue;',
            '- o tempo necessário, até **2 dias**, para alistamento ou recadastramento eleitoral;',
            '- **8 dias consecutivos** por casamento;',
            '- **8 dias consecutivos** por falecimento de cônjuge, companheiro, pais, madrasta ou padrasto, filhos, enteados, menor sob guarda ou tutela e irmãos.',
            'Quem não está na lista (avó, tio, primo, sogro) não gera os 8 dias. Essas ausências contam como efetivo exercício (art. 102).'),
          pare: {
            p: 'Um servidor casa numa sexta-feira. Os 8 dias contam só os úteis?',
            r: 'Não. São 8 dias consecutivos, com fim de semana dentro (art. 97, III).',
          },
        },
        {
          id: 'familia', titulo: '2. Doença na família', artigos: 'arts. 81 a 83',
          texto: L(
            'Vale para cônjuge, companheiro, pais, filhos, padrasto, madrasta, enteado ou dependente que conste do assentamento. Exige **perícia oficial** e assistência **indispensável**, que não dê para conciliar com o trabalho nem compensando horário. É **vedado** trabalhar com remuneração durante a licença.',
            'Em cada período de **12 meses**, contados do primeiro deferimento: até **60 dias com** remuneração e até **90 dias sem**.',
            'Licença pedida até **60 dias** depois do fim de outra da mesma espécie conta como prorrogação (art. 82).'),
          lei: [{ ref: 'Art. 83, § 2º', texto: 'por até **60 (sessenta)** dias, consecutivos ou não, **mantida** a remuneração do servidor; e por até **90 (noventa)** dias, consecutivos ou não, **sem** remuneração.' }],
          pare: {
            p: 'O servidor já usou 45 dias pagos neste período de 12 meses e precisa de mais 30. Quantos são pagos?',
            r: '15 pagos (completa 60) e 15 sem remuneração (art. 83, § 2º).',
          },
        },
        {
          id: 'outras', titulo: '3. Outras licenças', artigos: 'arts. 84 a 86, 91, 92 e 202',
          texto: L('A pergunta que decide é o dinheiro. A licença para tratamento da **própria saúde** mantém a remuneração (art. 202); o serviço militar dá ao servidor até 30 dias sem pagamento para reassumir.'),
          quadro: {
            cab: ['Licença', 'Remuneração', 'Detalhe'],
            linhas: [
              ['Acompanhar cônjuge deslocado', 'sem', 'prazo indeterminado'],
              ['Atividade política', 'sem até o registro; depois, com vencimentos por 3 meses', 'registro da candidatura até 10 dias após a eleição'],
              ['Interesses particulares', 'sem', 'até 3 anos; proibida no estágio probatório; pode ser interrompida'],
              ['Mandato classista (sindicato)', 'sem', 'duração do mandato'],
              ['Própria saúde', 'com', 'exige perícia'],
            ],
          },
          pare: {
            p: 'Um recém-empossado, em estágio probatório, quer 1 ano para abrir um negócio. O que a CGP informa?',
            r: 'Que a licença para interesses particulares não pode ser concedida no estágio probatório; e, mesmo depois, depende do critério da Administração (art. 91).',
          },
        },
        {
          id: 'afastamentos', titulo: '4. Afastamentos', artigos: 'arts. 93 a 96-A',
          texto: L(
            '**Mandato eletivo:** em mandato federal, estadual ou distrital, fica afastado. **Prefeito:** afastado, **escolhe** a remuneração. **Vereador:** com horários compatíveis, acumula os dois ganhos; sem, afasta-se e escolhe.',
            '**Estudo ou missão no exterior:** exige autorização, até **4 anos** (art. 95).',
            '**Organismo internacional:** com **perda total** da remuneração.',
            '**Pós stricto sensu no País** (mestrado, doutorado): com remuneração, se não der para conciliar. Depois, o servidor fica no órgão pelo mesmo tempo que ficou fora, ou ressarce (art. 96-A, §§ 4º e 5º).'),
          pare: {
            p: 'Uma servidora eleita vereadora trabalha de dia e a Câmara se reúne à noite. Ela se afasta?',
            r: 'Não. Há compatibilidade de horário: acumula as vantagens do cargo com o subsídio de vereadora (art. 94, III, a).',
          },
        },
        {
          id: 'horario', titulo: '5. Horário especial', artigos: 'art. 98',
          texto: L(
            '- **Estudante:** com incompatibilidade comprovada; **exige compensação**, mantida a carga semanal.',
            '- **Servidor com deficiência:** comprovada a necessidade por **junta médica oficial**, **sem compensação**.',
            '- O mesmo vale para quem tem **cônjuge, filho ou dependente com deficiência**.',
            '- Instrutor de curso ou membro de banca (art. 76-A): horário especial, compensando em até **1 ano**.'),
          pare: {
            p: 'Um servidor tem um filho com deficiência. Precisa compensar as horas reduzidas?',
            r: 'Não. A regra do servidor com deficiência se estende a cônjuge, filho ou dependente (art. 98, § 3º).',
          },
        },
      ],
      vizinho: 'Licença para capacitação (art. 87) é assunto de "férias e capacitação". Faltar sem motivo não é concessão: desconta salário (art. 44).',
      caso: {
        titulo: 'Três pedidos numa segunda-feira',
        passos: [
          'Pedido 1: "meu sogro faleceu, vou ficar 8 dias". Sogro não está na lista do art. 97.',
          'A CGP não nega de cara: informa que não é concessão e que a ausência segue a regra das faltas.',
          'Pedido 2: recadastramento eleitoral. Libera o tempo comprovadamente necessário, até 2 dias.',
          'Pedido 3: acompanhar o pai internado. Pede laudo, perícia oficial e a declaração de que não dá para compensar.',
          'Armadilha: a chefia não "dá" a licença de boca; ela depende da perícia.',
          'Tudo vai para o assentamento funcional.',
        ],
      },
      banca: [
        ['"8 dias úteis"', 'falso: são consecutivos'],
        ['60 ↔ 90', 'dias com × sem remuneração na doença em família'],
        ['Prefeito ↔ vereador', 'prefeito sempre se afasta; vereador pode acumular'],
        ['"Compensação"', 'exigida do estudante, dispensada na deficiência'],
      ],
      macete: '**1, 2, 8:** sangue, título, casamento ou luto.',
      checagem: [
        { tipo: 'completar', p: 'Para alistamento ou recadastramento eleitoral, o limite é de ___ dia(s).', alts: ['2', '1', '3', '8'],
          porque: 'Art. 97, II: o tempo comprovadamente necessário, no máximo 2 dias.', secao: 'concessoes' },
        { tipo: 'escolha', p: 'O falecimento de quem NÃO gera os 8 dias?', alts: ['avô', 'enteado', 'madrasta', 'irmão'],
          porque: 'Avós não aparecem na lista do art. 97, III, b.', secao: 'concessoes' },
        { tipo: 'vf', p: 'Na licença por doença em pessoa da família, o servidor pode prestar serviços pagos a terceiros.', certa: false, porque: 'É vedada atividade remunerada durante essa licença (art. 81, § 3º).', secao: 'familia' },
        { tipo: 'escolha', p: 'Licença para tratar de interesses particulares:', alts: ['sem remuneração e vedada no estágio probatório', 'com remuneração, até 3 meses', 'sem remuneração, liberada a qualquer servidor', 'com remuneração, até 3 anos'],
          porque: 'Art. 91: até 3 anos, sem remuneração, para quem não está em estágio probatório.', secao: 'outras' },
        { tipo: 'vf', p: 'O servidor eleito prefeito fica afastado e pode optar pela remuneração.', certa: true, porque: 'É a regra do art. 94, II.', secao: 'afastamentos' },
        { tipo: 'escolha', p: 'Quem precisa compensar as horas do horário especial?', alts: ['o estudante', 'o servidor com deficiência', 'o pai de filho com deficiência', 'o cônjuge de pessoa com deficiência'],
          porque: 'Só o estudante compensa; deficiência própria ou de cônjuge, filho ou dependente dispensa (art. 98).', secao: 'horario' },
      ],
      mapa: {
        'adm-concessoes-1': 'concessoes', 'adm-concessoes-2': 'concessoes', 'adm-concessoes-3': 'concessoes', 'adm-concessoes-4': 'concessoes',
        'adm-concessoes-n1': 'outras', 'adm-concessoes-n2': 'familia', 'adm-concessoes-n3': 'afastamentos', 'adm-concessoes-n4': 'horario',
      },
      ligacoes: ['adm-ferias', 'adm-frequencia', 'adm-movimentacao'],
    },
    'adm-movimentacao': {
      fichas: ['adm-movimentacao'],
      titulo: 'Remoção, redistribuição, cessão e substituição',
      edital: 'Específicas 305, item 3: registros funcionais, frequência e movimentação de servidores',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 8,
      conferido: 'planalto.gov.br em 2026-12-22 (Lei 8.112, arts. 18, 36 a 38, 84, 93 e 94)',
      naProva: 'Quem se move (a pessoa ou o cargo), quando o órgão não pode negar e quando o substituto recebe.',
      antes: [
        'Um cargo vazio pode mudar de órgão?',
        'Trocar de setor na mesma cidade pode ser remoção?',
      ],
      ideia: 'Para classificar o pedido, pergunte **o que se desloca**: a pessoa (remoção), o cargo (redistribuição), o exercício emprestado (cessão) ou a chefia vaga por uns dias (substituição).',
      esquema: L(
        'Pessoa muda de lugar, mesmo quadro ──► remoção',
        'Cargo (ocupado ou vago) muda de órgão, mesmo Poder ──► redistribuição',
        'Servidor trabalha em outro órgão, cargo fica ──► cessão',
        'Chefe se ausenta ──► substituição'),
      termos: [
        ['Quadro', 'o conjunto de cargos do órgão. No IF, os campi fazem parte do mesmo quadro.'],
        ['De ofício', 'por iniciativa da Administração, sem pedido.'],
        ['Lotação', 'a unidade onde o servidor está alocado.'],
        ['SIPEC', 'o sistema que organiza o pessoal civil do Executivo federal.'],
        ['Cedente e cessionário', 'quem empresta e quem recebe o servidor.'],
        ['Ônus', 'quem paga a conta.'],
      ],
      secoes: [
        {
          id: 'remocao', titulo: '1. Remoção', artigos: 'art. 36',
          texto: L(
            'Deslocamento do **servidor**, a pedido ou de ofício, no mesmo quadro, **com ou sem mudança de sede**.',
            'São três modalidades: de ofício (interesse da Administração); a pedido, a **critério** da Administração; e a pedido, para outra localidade, **independentemente** do interesse da Administração.',
            'A terceira tem só 3 hipóteses:',
            '- acompanhar cônjuge ou companheiro, **também servidor**, deslocado no interesse da Administração;',
            '- saúde do servidor, cônjuge, companheiro ou dependente, com **junta médica oficial**;',
            '- processo seletivo, quando há mais interessados que vagas.'),
          pare: {
            p: 'A esposa de um servidor, empregada de uma empresa privada, foi transferida para outra cidade. Ele tem direito à remoção para acompanhá-la?',
            r: 'Não. A hipótese exige cônjuge também servidor público, civil ou militar (art. 36, III, a). Caberia, por exemplo, pedir a remoção a critério da Administração.',
          },
        },
        {
          id: 'redistribuicao', titulo: '2. Redistribuição', artigos: 'art. 37',
          texto: L(
            'Deslocamento de **cargo efetivo**, ocupado **ou vago**, para outro órgão do **mesmo Poder**, com prévia apreciação do órgão central do SIPEC.',
            'Seis preceitos: interesse da administração; **equivalência** de vencimentos; manutenção da essência das atribuições; vínculo entre responsabilidade e complexidade; **mesmo** nível de escolaridade, especialidade ou habilitação; atribuições compatíveis com a finalidade do órgão.',
            'É usada de ofício para ajustar a lotação, inclusive na reorganização, extinção ou criação de órgão. Sem redistribuição após a extinção do cargo, o servidor **estável** vai para a disponibilidade (§ 3º).'),
          quadro: {
            cab: ['', 'Remoção', 'Redistribuição'],
            linhas: [
              ['O que se move', 'o servidor', 'o cargo'],
              ['Alcance', 'mesmo quadro', 'outro órgão do mesmo Poder'],
              ['Cargo vago?', 'não se aplica', 'sim'],
              ['A pedido do servidor?', 'pode', 'a lei fala em interesse da administração'],
            ],
          },
          pare: {
            p: 'Uma universidade quer receber um cargo do IF, mas com atribuições de outra área e nível de escolaridade menor. Pode?',
            r: 'Não: a redistribuição exige manter a essência das atribuições e o mesmo nível de escolaridade (art. 37, III e V).',
          },
        },
        {
          id: 'cessao', titulo: '3. Cessão e mandato', artigos: 'arts. 93 e 94',
          texto: L(
            'O servidor passa a ter exercício em outro órgão dos Poderes da União, dos Estados, do DF ou dos Municípios, para **cargo em comissão ou função de confiança**, ou em casos de lei específica.',
            'Quem paga: se a cessão for para Estado, DF ou Município em cargo em comissão, o **cessionário**; nos demais casos, o **cedente** mantém o ônus. A cessão sai por **portaria no Diário Oficial**.',
            'Cuidado: servidor com mandato eletivo ou classista não pode ser removido nem redistribuído **de ofício** para fora da localidade do mandato (art. 94, § 2º).'),
          pare: {
            p: 'Um analista do IF vai ser secretário em uma prefeitura, em cargo em comissão. Quem paga o salário?',
            r: 'A prefeitura (o cessionário): cessão para Município, para cargo em comissão (art. 93, § 1º).',
          },
        },
        {
          id: 'substituicao', titulo: '4. Substituição', artigos: 'art. 38',
          texto: L(
            'Chefias e direções têm substitutos **indicados no regimento** ou, se omisso, **previamente designados** pelo dirigente máximo. Ele assume **automaticamente** nos afastamentos, impedimentos e vacância, **acumulando** com o seu cargo, e **opta** por uma das remunerações.',
            'A retribuição pela chefia, nos afastamentos do titular, depende de o período passar de **30 dias consecutivos**, na proporção dos dias que excedem.'),
          pare: {
            p: 'O titular fica de férias por 20 dias. O substituto precisa de nova portaria? Recebe pela chefia segundo o art. 38, § 2º?',
            r: 'Não precisa de ato novo: assume automaticamente. Pela letra do § 2º, a retribuição é para afastamentos superiores a 30 dias.',
          },
        },
        {
          id: 'prazo', titulo: '5. Mudou de cidade: prazo para assumir', artigos: 'art. 18',
          texto: L(
            'Removido, redistribuído, requisitado, cedido ou em exercício provisório **em outro município**, o servidor tem de **10 a 30 dias**, contados da **publicação** do ato, para retomar o exercício, já incluído o deslocamento. Se estiver em licença, conta do fim dela. Ele pode abrir mão do prazo.',
            'Outra via para acompanhar cônjuge: exercício provisório (art. 84, § 2º), em atividade compatível.'),
          pare: {
            p: 'Removido para outra cidade, o servidor quer começar no dia seguinte. A lei o obriga a esperar 10 dias?',
            r: 'Não. É facultado declinar dos prazos (art. 18, § 2º).',
          },
        },
      ],
      vizinho: 'Readaptação, reversão e recondução são formas de provimento (mudar o vínculo com o cargo), não de movimentação. Veja "posse e provimento".',
      caso: {
        titulo: 'A CGP monta o processo',
        passos: [
          'Uma técnica pede remoção para o campus de outra cidade porque a filha precisa de tratamento.',
          'A CGP verifica: a filha depende dela e consta no assentamento? Consta.',
          'Encaminha à junta médica oficial; atestado particular não basta.',
          'A chefia alega falta de pessoal. Armadilha: confirmada a necessidade, a remoção independe do interesse da Administração.',
          'Publicada a portaria, conta o prazo do art. 18.',
          'A CGP atualiza a lotação no registro funcional.',
        ],
      },
      banca: [
        ['servidor ↔ cargo', 'remoção × redistribuição'],
        ['"Redistribuição para qualquer Poder"', 'falso: só no mesmo Poder'],
        ['"Remoção sempre muda de sede"', 'falso: com ou sem'],
        ['cônjuge servidor ↔ cônjuge empregado privado', 'só o primeiro dá direito à remoção obrigatória'],
      ],
      macete: '**Remoção remove gente; redistribuição distribui cargo.**',
      checagem: [
        { tipo: 'escolha', p: 'O deslocamento de um cargo vago para outra autarquia é:', alts: ['redistribuição', 'remoção', 'cessão', 'recondução'],
          porque: 'Só a redistribuição move cargo, ocupado ou vago (art. 37).', secao: 'redistribuicao' },
        { tipo: 'vf', p: 'A remoção a pedido por motivo de saúde dispensa junta médica.', certa: false, porque: 'A condição é a comprovação por junta médica oficial (art. 36, III, b).', secao: 'remocao' },
        { tipo: 'escolha', p: 'Na cessão para órgão federal em cargo em comissão, o ônus da remuneração é:', alts: ['do cedente', 'do cessionário', 'do servidor', 'dividido ao meio'],
          porque: 'Só a cessão a Estado, DF ou Município passa o ônus ao cessionário (art. 93, § 1º).', secao: 'cessao' },
        { tipo: 'completar', p: 'O substituto só recebe pela chefia quando o afastamento passa de ___ dias consecutivos.', alts: ['30', '15', '10', '60'],
          porque: 'Art. 38, § 2º, pagando os dias que excedem.', secao: 'substituicao' },
        { tipo: 'completar', p: 'Removido para outro município, o servidor tem no máximo ___ dias para retomar o exercício.', alts: ['30', '10', '15', '45'],
          porque: 'De 10 a 30 dias, contados da publicação do ato (art. 18).', secao: 'prazo' },
        { tipo: 'vf', p: 'A redistribuição pode aumentar o vencimento do cargo para atrair interessados.', certa: false, porque: 'Exige equivalência de vencimentos (art. 37, II).', secao: 'redistribuicao' },
      ],
      mapa: {
        'adm-movimentacao-1': 'remocao', 'adm-movimentacao-2': 'redistribuicao', 'adm-movimentacao-3': 'redistribuicao', 'adm-movimentacao-4': 'remocao',
        'adm-movimentacao-n1': 'remocao', 'adm-movimentacao-n2': 'remocao', 'adm-movimentacao-n3': 'redistribuicao', 'adm-movimentacao-n4': 'cessao',
      },
      ligacoes: ['leg-8112-posse', 'leg-8112-vacancia', 'adm-concessoes'],
    },
    'adm-capacitacao': {
      fichas: ['adm-capacitacao'],
      titulo: 'Capacitação e avaliação de desempenho',
      edital: 'Específicas 305, item 3: capacitação, desenvolvimento e relações de trabalho',
      cargos: ['305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'Decreto 9.991/2019 no planalto.gov.br em 2026-12-22; ciclo de T&D, Kirkpatrick e métodos de avaliação escritos pelo consenso dos manuais, de memória',
      naProva: 'Nomes dos níveis de avaliação e dos métodos de desempenho, quase sempre dentro de um caso.',
      antes: [
        'Se todos adoraram o curso, ele deu resultado?',
        'O que vem antes de contratar um curso?',
      ],
      ideia: 'Capacitar é um **ciclo** (descobrir a falta, planejar, executar, avaliar), e avaliar o curso não é o mesmo que avaliar o desempenho da pessoa.',
      esquema: L(
        'Ciclo de T&D',
        '  diagnóstico ──► planejamento ──► execução ──► avaliação ──┐',
        '       ▲────────────────────────────────────────────────────┘',
        'Avaliação do curso: reação → aprendizagem → comportamento → resultados'),
      termos: [
        ['T&D', 'treinamento (para a tarefa atual) e desenvolvimento (para o futuro).'],
        ['Competência (CHA)', 'conhecimento, habilidade e atitude: saber, saber fazer e querer fazer.'],
        ['Lacuna', 'a distância entre o que o trabalho pede e o que a pessoa sabe.'],
        ['PNDP', 'Política Nacional de Desenvolvimento de Pessoas, do Decreto 9.991/2019.'],
        ['PDP', 'Plano de Desenvolvimento de Pessoas: o plano anual de capacitação do órgão.'],
        ['Viés', 'erro sistemático de quem avalia.'],
      ],
      secoes: [
        {
          id: 'ciclo', titulo: '1. O ciclo do treinamento',
          texto: L(
            'Primeiro vem o **levantamento de necessidades** (diagnóstico): quais lacunas atrapalham o objetivo do órgão. Depois o **planejamento** (objetivo, público, conteúdo, método, custo), a **execução** e a **avaliação**, que realimenta o diagnóstico.',
            'Curso escolhido por moda, sem lacuna identificada, é gasto sem destino. Exemplo: o setor de compras erra pesquisa de preços. A lacuna pede treinar essa tarefa, e não um curso genérico de motivação.',
            'Nem todo problema é de capacitação: se o servidor sabe fazer e não faz por falta de sistema ou de equipamento, curso não resolve.'),
          pare: {
            p: 'Antes de contratar um curso de planilhas para o almoxarifado, o que a CGP precisa saber?',
            r: 'Se existe lacuna ligada ao trabalho do setor: levantamento de necessidades, a primeira etapa.',
          },
        },
        {
          id: 'kirkpatrick', titulo: '2. Avaliar o curso: quatro níveis',
          texto: L('O modelo de Kirkpatrick vai do mais fácil ao mais difícil de medir. Um nível bom não garante o seguinte.'),
          quadro: {
            cab: ['Nível', 'Pergunta', 'Como se mede'],
            linhas: [
              ['1. Reação', 'Gostou?', 'questionário de satisfação'],
              ['2. Aprendizagem', 'Aprendeu?', 'prova ou exercício'],
              ['3. Comportamento', 'Usa no trabalho?', 'observação meses depois'],
              ['4. Resultados', 'O órgão melhorou?', 'indicador: erros, prazo, custo'],
            ],
          },
          pare: {
            p: 'Depois do curso, o número de processos devolvidos por erro caiu. Que nível é esse?',
            r: 'Resultados: o indicador do órgão melhorou.',
          },
        },
        {
          id: 'pndp', titulo: '3. PNDP e PDP', artigos: 'Decreto 9.991/2019, arts. 3º a 5º, 16 e 21',
          texto: L(
            '- Cada órgão elabora **todo ano** o PDP, que **vigora no exercício seguinte**, a partir das necessidades ligadas aos objetivos institucionais.',
            '- É precedido, **preferencialmente**, de **diagnóstico de competências** (conhecimentos, habilidades e condutas do cargo).',
            '- A proposta vai ao órgão central do SIPEC até **30 de setembro**; a aprovação ocorre a partir de **30 de novembro**.',
            '- Gastos com capacitação, em regra, **só depois** do PDP aprovado (há exceção justificada).',
            '- Para afastamento de pós-graduação: mestrado até **24** meses, doutorado até **48**, pós-doutorado até **12**; estudo no exterior até **4 anos**.'),
          pare: {
            p: 'Em março surge um curso fora do PDP, com inscrição paga. É impossível pagar?',
            r: 'Não. A autoridade máxima pode excepcionar, com justificativa em processo específico, e a ação é depois registrada na revisão do PDP (art. 16, §§ 2º e 3º).',
          },
        },
        {
          id: 'desempenho', titulo: '4. Métodos de avaliação de desempenho',
          texto: L('Aqui se avalia a **pessoa no trabalho**, não o curso. Procure a pista do método.'),
          quadro: {
            cab: ['Método', 'Pista no enunciado'],
            linhas: [
              ['Escala gráfica', 'tabela: fatores nas linhas, graus nas colunas'],
              ['Incidentes críticos', 'anota fatos muito bons ou muito ruins'],
              ['Escolha forçada', 'blocos de frases; marca a que mais combina'],
              ['Por objetivos', 'metas combinadas e conferidas'],
              ['360 graus', 'chefe, colegas, subordinados, usuários e o próprio'],
            ],
          },
          pare: {
            p: 'O coordenador anota num caderno o dia em que um servidor resolveu uma pane grave e o dia em que sumiu com um prazo. Que método é?',
            r: 'Incidentes críticos: só os fatos extremos, positivos ou negativos.',
          },
        },
        {
          id: 'vieses', titulo: '5. Erros do avaliador',
          texto: L(
            '- **Halo:** uma impressão geral (boa ou ruim) contamina todas as notas.',
            '- **Tendência central:** tudo no meio da escala, para não se comprometer.',
            '- **Leniência** (nota alta demais) e **severidade** (baixa demais).',
            '- **Recência:** o último mês pesa mais que o ano inteiro.',
            'O remédio é critério claro, registro ao longo do período e mais de uma fonte.'),
          pare: {
            p: 'Um servidor entregou bem o ano todo, errou em novembro e ganhou nota baixa em tudo. Que viés pesou?',
            r: 'Recência: o fato recente dominou a avaliação do período.',
          },
        },
      ],
      vizinho: 'Avaliação de estágio probatório é a regra da posse; progressão por capacitação e por mérito é do PCCTAE. A licença para capacitação está em "férias e capacitação".',
      caso: {
        titulo: 'Do erro ao indicador',
        passos: [
          'O protocolo recebe muitos processos autuados sem documento obrigatório.',
          'A CGP levanta a causa: os novatos não conhecem a lista de documentos. É lacuna.',
          'A ação entra no PDP, com público e custo estimado.',
          'Após o curso: questionário (reação) e exercício de autuação (aprendizagem).',
          'Dois meses depois, a chefia observa se usam a lista (comportamento).',
          'Armadilha: dizer que "deu certo" pelo questionário. O resultado é a queda dos processos devolvidos.',
        ],
      },
      banca: [
        ['reação ↔ aprendizagem', 'gostou × aprendeu'],
        ['comportamento ↔ resultados', 'mudou o jeito da pessoa × mudou o indicador'],
        ['360 graus ↔ chefia', '"só o chefe avalia" não é 360'],
        ['halo ↔ tendência central', 'contamina critérios × amontoa no meio'],
      ],
      macete: '**Go-A-Co-Re:** gostou, aprendeu, colocou em prática, resultou.',
      checagem: [
        { tipo: 'escolha', p: 'Uma prova aplicada no fim do curso mede:', alts: ['aprendizagem', 'reação', 'comportamento', 'resultados'],
          porque: 'Prova verifica o que foi aprendido, segundo nível.', secao: 'kirkpatrick' },
        { tipo: 'vf', p: 'O PDP é elaborado a cada quatro anos.', certa: false, porque: 'É anual e vigora no exercício seguinte (Decreto 9.991, art. 3º).', secao: 'pndp' },
        { tipo: 'completar', p: 'No CHA, a letra A significa ___.', alts: ['atitude', 'aptidão', 'avaliação', 'autoridade'],
          porque: 'Conhecimento, habilidade e atitude.', secao: 'ciclo' },
        { tipo: 'escolha', p: 'Dar nota 3 (de 1 a 5) a todos, em tudo, é:', alts: ['tendência central', 'efeito halo', 'recência', 'leniência'],
          porque: 'Concentrar no meio da escala é a tendência central.', secao: 'vieses' },
        { tipo: 'vf', p: 'Na escolha forçada, o avaliador escreve livremente fatos marcantes.', certa: false, porque: 'Escolha forçada usa blocos de frases prontas; fatos marcantes são incidentes críticos.', secao: 'desempenho' },
        { tipo: 'completar', p: 'O doutorado permite afastamento de até ___ meses.', alts: ['48', '24', '12', '36'],
          porque: 'Art. 21 do Decreto 9.991: doutorado até 48 meses.', secao: 'pndp' },
      ],
      mapa: {
        'adm-capacitacao-1': 'ciclo', 'adm-capacitacao-2': 'kirkpatrick', 'adm-capacitacao-3': 'kirkpatrick', 'adm-capacitacao-4': 'kirkpatrick',
        'adm-capacitacao-n1': 'vieses', 'adm-capacitacao-n2': 'desempenho', 'adm-capacitacao-n3': 'pndp', 'adm-capacitacao-n4': 'desempenho',
      },
      ligacoes: ['adm-ferias', 'leg-pcctae', 'adm-concessoes'],
    },
    'adm-frequencia': {
      fichas: ['adm-frequencia'],
      titulo: 'Jornada, ponto e faltas: o fechamento da frequência',
      edital: 'Específicas 305, item 3: registros funcionais, frequência e movimentação de servidores',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 9,
      conferido: 'planalto.gov.br em 2026-12-22 (Lei 8.112; Decretos 1.590/1995, 1.867/1996 e 11.072/2022)',
      naProva: 'Limites da jornada, o que desconta e o que não desconta, prazo de envio e 30 × 60 dias.',
      antes: [
        'Quem chega atrasado perde o dia inteiro?',
        'Até quando a frequência do mês vai para o setor de pessoal?',
      ],
      ideia: 'Todo mês a chefia **atesta** o que aconteceu e a CGP **lança**: o que não foi justificado, abonado ou compensado vira desconto.',
      esquema: L(
        'Registro diário (ponto) ──► chefia confere ocorrências',
        '  ──► CGP recebe até o 5º dia útil do mês seguinte',
        'Falta sem motivo: perde o dia',
        'Atraso ou saída: perde o proporcional, salvo compensação'),
      termos: [
        ['Assiduidade', 'comparecer.'],
        ['Pontualidade', 'comparecer no horário.'],
        ['Abonar', 'a chefia considerar regular o tempo não trabalhado, sem desconto.'],
        ['Compensar', 'trabalhar depois o tempo que faltou.'],
        ['Ocorrência', 'qualquer fato do ponto: falta, atraso, licença, saída.'],
        ['PGD', 'Programa de Gestão e Desempenho: controle por entregas em vez de horário.'],
      ],
      secoes: [
        {
          id: 'jornada', titulo: '1. A jornada', artigos: 'Lei 8.112, art. 19; Decreto 1.590, arts. 1º, 3º e 5º',
          texto: L(
            'A lei fixa o **teto de 40 horas semanais** e os limites de **6 a 8 horas** por dia; o Decreto 1.590 fixa como regra 8 horas diárias. Cargo com lei especial segue a lei dele. Quem ocupa cargo em comissão ou função de confiança tem **dedicação integral**.',
            'O dirigente máximo **pode** autorizar 6 horas e 30 semanais em serviços contínuos, com turnos de 12 horas ou mais, por atendimento ao público ou trabalho noturno (após as 21 h), dispensando o intervalo. Nesse caso, afixa-se a escala em local visível.',
            'O intervalo de refeição não pode ser menor que **1 hora** nem maior que **3**.'),
          pare: {
            p: 'A biblioteca de um campus atende das 8 h às 21 h sem parar. O coordenador pode, sozinho, passar a equipe para 6 horas?',
            r: 'Não. A autorização é do dirigente máximo do órgão ou entidade (Decreto 1.590, art. 3º).',
          },
        },
        {
          id: 'registro', titulo: '2. Como se registra', artigos: 'Decretos 1.590, arts. 6º a 8º, e 1.867, arts. 1º a 3º',
          texto: L(
            '- O controle é o **ponto eletrônico** (Decreto 1.867). O 1.590 cita também controle mecânico e folha de ponto.',
            '- O **estudante** registra em **folha de ponto**.',
            '- Folha de ponto é distribuída e recolhida **diariamente** pelo chefe imediato.',
            '- Trabalho fora da sede, sem como registrar: **boletim semanal**, com controle da chefia.',
            '- Atraso ou saída por **interesse do serviço**: a chefia imediata **pode abonar**.',
            '- A frequência do mês vai à unidade de RH até o **5º dia útil** do mês seguinte, com as ocorrências.',
            'No **PGD** (Decreto 11.072), que a autoridade máxima decide se institui, o controle de horário dos participantes pode ser trocado por controle de entregas.'),
          pare: {
            p: 'Um servidor saiu mais cedo para levar documentos da instituição ao cartório. Há como não descontar?',
            r: 'Sim: a saída foi no interesse do serviço, e a chefia imediata pode abonar (Decreto 1.590, art. 7º).',
          },
        },
        {
          id: 'descontos', titulo: '3. O que desconta', artigos: 'Lei 8.112, art. 44',
          texto: L(
            'Três situações, três resultados. As ausências do art. 97 (sangue, casamento, luto etc.) **não** descontam.'),
          lei: [{ ref: 'Art. 44, II e parágrafo único', texto: 'a parcela de remuneração diária, proporcional aos atrasos [...] salvo na hipótese de **compensação de horário, até o mês subseqüente** [...]. As faltas justificadas decorrentes de caso fortuito ou de força maior **poderão** ser compensadas a critério da chefia imediata.' }],
          quadro: {
            cab: ['Ocorrência', 'Consequência'],
            linhas: [
              ['Falta sem motivo justificado', 'perde o dia'],
              ['Atraso, saída ou ausência justificada', 'perde o proporcional, salvo compensação até o mês seguinte'],
              ['Força maior ou caso fortuito', 'chefia **pode** deixar compensar; conta como efetivo exercício'],
              ['Concessão do art. 97', 'sem prejuízo'],
            ],
          },
          pare: {
            p: 'O ônibus quebrou na estrada e o servidor perdeu o dia. A chefia é obrigada a aceitar compensação?',
            r: 'Não. A lei diz "poderão ser compensadas a critério da chefia imediata" (art. 44, parágrafo único).',
          },
        },
        {
          id: 'graves', titulo: '4. Quando a falta vira demissão', artigos: 'arts. 132, 138 a 140',
          texto: L(
            '- **Abandono de cargo:** ausência **intencional** por **mais de 30 dias consecutivos**.',
            '- **Inassiduidade habitual:** falta sem causa justificada por **60 dias**, **interpolados**, em **12 meses**.',
            'As duas levam à demissão (art. 132, II e III), apuradas em rito sumário (art. 140). Por isso a CGP precisa de frequência em dia: sem registro, não há prova.',
            'Também é proibido sair no expediente sem autorização do chefe e recusar-se a atualizar os dados cadastrais (art. 117, I e XIX).'),
          pare: {
            p: 'Um servidor faltou 40 dias seguidos porque estava internado e sem condições de avisar. É abandono?',
            r: 'O abandono exige ausência intencional. Internação afasta a intenção, mas precisa ser comprovada.',
          },
        },
      ],
      vizinho: 'Falta não se desconta das férias (art. 77, § 2º). Horário especial do estudante e de quem tem deficiência está em "concessões" (art. 98).',
      caso: {
        titulo: 'Fechando o mês de março',
        passos: [
          'A chefia envia o ponto no dia 3 de abril: dentro do prazo do 5º dia útil.',
          'Ocorrência 1: duas horas de atraso, com compensação combinada para abril. Não desconta agora; a CGP acompanha.',
          'Ocorrência 2: um dia sem qualquer explicação. Desconta o dia.',
          'Ocorrência 3: doação de sangue, com comprovante. Sem desconto.',
          'Armadilha: a chefia sugere "tirar o dia faltado das férias". É proibido.',
          'A CGP registra tudo no sistema e guarda o comprovante.',
        ],
      },
      banca: [
        ['30 consecutivos ↔ 60 interpolados', 'abandono × inassiduidade'],
        ['5º dia útil ↔ 10º', 'envio da frequência'],
        ['"poderão" ↔ "deverão"', 'compensação por força maior é escolha da chefia'],
        ['dia ↔ proporcional', 'falta × atraso'],
      ],
      macete: '**30 seguidos, abandonou; 60 salteados em 12 meses, é habitual.**',
      checagem: [
        { tipo: 'escolha', p: 'Limites diários da jornada na Lei 8.112:', alts: ['mínimo 6 e máximo 8 horas', 'mínimo 4 e máximo 8 horas', 'mínimo 6 e máximo 10 horas', 'sempre 8 horas'],
          porque: 'Art. 19: 6 a 8 horas por dia, até 40 por semana.', secao: 'jornada' },
        { tipo: 'completar', p: 'A compensação do atraso vai até o mês ___ ao da ocorrência.', alts: ['seguinte', 'anterior', 'de dezembro', 'das férias'],
          porque: 'Art. 44, II: até o mês subsequente.', secao: 'descontos' },
        { tipo: 'vf', p: 'O abandono de cargo exige ausência intencional por mais de 30 dias consecutivos.', certa: true, porque: 'É o texto do art. 138.', secao: 'graves' },
        { tipo: 'escolha', p: 'Servidor em trabalho externo sem como registrar ponto comprova assiduidade por:', alts: ['boletim semanal', 'folha diária na sede', 'declaração anual', 'nenhum registro'],
          porque: 'Decreto 1.590, art. 6º, § 4º.', secao: 'registro' },
        { tipo: 'vf', p: 'O estudante registra a frequência em folha de ponto.', certa: true, porque: 'Decreto 1.867, art. 2º.', secao: 'registro' },
        { tipo: 'escolha', p: 'Um dia de falta sem motivo justificado:', alts: ['desconta a remuneração do dia', 'desconta um dia de férias', 'gera só advertência, sem desconto', 'desconta um terço do salário do mês'],
          porque: 'Art. 44, I; e falta não vai para a conta das férias.', secao: 'descontos' },
      ],
      mapa: {
        'adm-frequencia-1': 'descontos', 'adm-frequencia-2': 'descontos', 'adm-frequencia-3': 'registro', 'adm-frequencia-4': 'registro',
        'adm-frequencia-n1': 'graves', 'adm-frequencia-n2': 'descontos', 'adm-frequencia-n3': 'registro', 'adm-frequencia-n4': 'jornada',
      },
      ligacoes: ['adm-concessoes', 'leg-8112-pad', 'leg-8112-deveres'],
    },
    'adm-relacoes-trabalho': {
      fichas: ['adm-relacoes-trabalho'],
      titulo: 'Regime jurídico, sindicato e greve no Instituto Federal',
      edital: 'Específicas 305, item 3: capacitação, desenvolvimento e relações de trabalho',
      cargos: ['305'],
      tipo: 'lei',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22 (CF e Lei 8.112); Tema 531 do STF conferido por resumo de busca em 2026-12-22, não no portal do STF',
      naProva: '"Lei específica", estatutário × celetista e o desconto dos dias de greve.',
      antes: [
        'Servidor de Instituto Federal é regido pela CLT?',
        'Quem faz greve recebe os dias parados?',
      ],
      ideia: 'O servidor do IF tem vínculo definido **em lei** (não em contrato), **pode** ter sindicato e pode fazer greve, mas, em regra, **não recebe** os dias parados.',
      esquema: L(
        'Instituto Federal = autarquia ──► Lei 8.112 (estatuto)',
        'Sindicato ──► livre associação (civil sim, militar não)',
        'Greve ──► nos termos de lei específica',
        '  dias parados: desconta',
        '    salvo acordo de compensação ou ilícito do Poder Público'),
      termos: [
        ['Regime jurídico', 'o conjunto de regras do vínculo.'],
        ['Estatutário', 'servidor ocupante de cargo, regido por lei própria.'],
        ['Celetista', 'empregado com contrato, regido pela CLT.'],
        ['Substituto processual', 'o sindicato entra na Justiça em nome próprio para defender a categoria.'],
        ['Inamovibilidade', 'não poder ser transferido contra a vontade.'],
        ['Mandato classista', 'cargo eletivo em sindicato ou associação.'],
      ],
      secoes: [
        {
          id: 'regime', titulo: '1. Estatutário, não celetista', artigos: 'Lei 8.112, arts. 1º a 3º',
          texto: L(
            'A Lei 8.112 é o regime jurídico dos servidores **civis** da **União, das autarquias (inclusive em regime especial) e das fundações públicas federais**. O IF é autarquia: seus servidores são estatutários, ocupam **cargo público** criado por lei.',
            'Empregado público de empresa pública ou de sociedade de economia mista (um banco estatal, por exemplo) segue a CLT, mesmo tendo feito concurso.',
            'Na rotina da CGP: direito do servidor se procura na lei; não se negocia por contrato individual.'),
          pare: {
            p: 'Um servidor quer incluir no seu "contrato" um dia de folga a mais por mês. O que a CGP responde?',
            r: 'Não há contrato: o vínculo é estatutário, e vantagens dependem de lei (Lei 8.112, art. 1º).',
          },
        },
        {
          id: 'sindicato', titulo: '2. Sindicato', artigos: 'CF, art. 37, VI; art. 8º; Lei 8.112, arts. 92 e 240',
          texto: L(
            'É garantido ao servidor civil o direito à **livre associação sindical**. Livre nos dois sentidos: ninguém é obrigado a filiar-se ou a continuar filiado. Ao **militar** são proibidas a sindicalização e a greve.',
            'Da associação decorrem, para o servidor (art. 240):',
            '- ser representado pelo sindicato, inclusive como **substituto processual**;',
            '- o dirigente não ser removido (**inamovibilidade**) até **1 ano** após o mandato, salvo a pedido;',
            '- **desconto em folha** das mensalidades, sem ônus para a entidade.',
            'A licença para mandato classista é **sem remuneração** e dura o mandato (art. 92). É proibido coagir subordinado a se filiar (art. 117, VII).'),
          pare: {
            p: 'O reitor quer transferir de campus, sem pedido, um dirigente sindical cujo mandato acabou há 6 meses. Pode?',
            r: 'Não: a inamovibilidade vai até um ano depois do fim do mandato, salvo a pedido (art. 240, "b").',
          },
        },
        {
          id: 'greve', titulo: '3. Greve', artigos: 'CF, art. 37, VII',
          texto: L(
            'A Constituição reconhece o direito de greve do servidor civil, a ser exercido nos termos e limites de uma **lei específica**. A banca troca por "lei complementar": é falso.',
            'Como essa lei não foi editada, o STF mandou aplicar, no que couber, a lei de greve do setor privado (Lei 7.783/1989), com as adaptações ao serviço público (STF, MI 670, 708 e 712).',
            'A simples adesão à greve não é falta grave (Súmula 316 do STF).'),
          lei: [{ ref: 'CF, art. 37, VII', texto: 'o direito de greve será exercido nos termos e nos limites definidos em **lei específica**' }],
          pare: {
            p: '"Como não há lei específica, o servidor não pode fazer greve até que ela exista." Certo?',
            r: 'Errado: o STF admite o exercício, aplicando por analogia a lei do setor privado.',
          },
        },
        {
          id: 'desconto', titulo: '4. Os dias parados', artigos: 'STF, Tema 531 (RE 693.456)',
          texto: L(
            'Tese do STF: a Administração **deve** descontar os dias de paralisação, porque a greve **suspende** o vínculo de trabalho naquele período. Duas saídas:',
            '- **acordo de compensação:** repor o serviço em vez de sofrer o desconto;',
            '- **greve provocada por conduta ilícita** do Poder Público: o desconto é **incabível**.',
            'O desconto não é punição: não depende de processo disciplinar.'),
          quadro: {
            cab: ['Situação', 'Desconta?'],
            linhas: [
              ['Greve comum, sem acordo', 'sim'],
              ['Greve com acordo de compensação', 'pode compensar em vez de descontar'],
              ['Greve causada por ilícito do governo', 'não'],
            ],
          },
          pare: {
            p: 'O órgão atrasou ilegalmente os salários e os servidores pararam. Pode descontar os dias?',
            r: 'Não: a greve foi provocada por conduta ilícita do Poder Público (Tema 531).',
          },
        },
      ],
      vizinho: 'Deveres e proibições do servidor (arts. 116 e 117) estão em "deveres"; a liberdade sindical do trabalhador privado está no art. 8º da CF.',
      caso: {
        titulo: 'A CGP durante uma paralisação',
        passos: [
          'O sindicato comunica greve dos técnicos a partir de segunda-feira.',
          'A direção pede à CGP que anote quem parou: o registro é o mesmo do ponto.',
          'Armadilha: lançar os dias como falta por abandono. Greve não é abandono de cargo.',
          'A CGP informa a regra: sem acordo, há desconto.',
          'Sindicato e reitoria assinam termo de reposição: os dias são compensados e o desconto é evitado ou devolvido.',
          'A chefia acompanha o calendário de reposição e atesta o cumprimento.',
        ],
      },
      banca: [
        ['"lei específica" ↔ "lei complementar"', 'é lei específica'],
        ['civil ↔ militar', 'só o militar não pode sindicato nem greve'],
        ['estatutário ↔ celetista', 'IF é autarquia: Lei 8.112'],
        ['"deve descontar, salvo"', 'a exceção é o ilícito do governo; o acordo permite compensar'],
      ],
      macete: '**Sindicato pode; greve pode, com lei; dia parado, desconto.**',
      checagem: [
        { tipo: 'escolha', p: 'O direito de greve do servidor é exercido nos termos de:', alts: ['lei específica', 'lei complementar', 'decreto do reitor', 'acordo coletivo'],
          porque: 'É a expressão do art. 37, VII.', secao: 'greve' },
        { tipo: 'vf', p: 'O servidor de Instituto Federal é contratado pela CLT.', certa: false, porque: 'IF é autarquia; aplica-se a Lei 8.112.', secao: 'regime' },
        { tipo: 'completar', p: 'O dirigente sindical não pode ser removido, salvo a pedido, até ___ após o mandato.', alts: ['um ano', 'seis meses', 'dois anos', 'três meses'],
          porque: 'Art. 240, "b", da Lei 8.112.', secao: 'sindicato' },
        { tipo: 'vf', p: 'A filiação ao sindicato da categoria é obrigatória para o servidor.', certa: false, porque: 'A associação é livre (CF, arts. 8º, V, e 37, VI).', secao: 'sindicato' },
        { tipo: 'escolha', p: 'Quando o desconto dos dias de greve é incabível?', alts: ['quando o Poder Público provocou a greve com ato ilícito', 'sempre que a greve for aprovada em assembleia', 'quando a greve dura menos de 10 dias', 'quando o servidor é estável'],
          porque: 'É a ressalva do Tema 531.', secao: 'desconto' },
        { tipo: 'vf', p: 'O desconto dos dias parados exige processo disciplinar prévio.', certa: false, porque: 'Não é pena: decorre da falta de serviço prestado.', secao: 'desconto' },
      ],
      mapa: {
        'adm-relacoes-trabalho-1': 'sindicato', 'adm-relacoes-trabalho-2': 'sindicato', 'adm-relacoes-trabalho-3': 'desconto', 'adm-relacoes-trabalho-4': 'regime',
        'adm-relacoes-trabalho-n1': 'greve', 'adm-relacoes-trabalho-n2': 'desconto', 'adm-relacoes-trabalho-n3': 'regime', 'adm-relacoes-trabalho-n4': 'greve',
      },
      ligacoes: ['leg-cf37', 'leg-8112-deveres', 'adm-frequencia'],
    },
    'adm-principios': {
      fichas: ['adm-principios'],
      titulo: 'Princípios na rotina do setor administrativo',
      edital: 'Específicas 305, item 1: princípios da Administração Pública',
      cargos: ['305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22 (CF, art. 37; Lei 9.784, arts. 2º, 53 e 54)',
      naProva: 'Um caso de balcão, protocolo ou CGP, e a pergunta é qual princípio foi atingido.',
      antes: [
        'Uma norma que ninguém publicou pode ser cobrada do servidor?',
        'Se o erro é do próprio órgão, ele precisa ir à Justiça para corrigir?',
      ],
      ideia: 'Na rotina, princípio é a pergunta que o servidor faz antes de agir: **posso** (legalidade), **para quem** (impessoalidade), **é honesto** (moralidade), **dá para ver** (publicidade), **rende** (eficiência).',
      esquema: L(
        'CF, art. 37, caput: LIMPE',
        '  Legalidade · Impessoalidade · Moralidade · Publicidade · Eficiência',
        'Lei 9.784, art. 2º: outros (motivação, razoabilidade, proporcionalidade...)',
        'Autotutela: a Administração corrige os próprios atos (art. 53)'),
      termos: [
        ['Princípio', 'regra de base que orienta todas as outras.'],
        ['Promoção pessoal', 'usar o órgão para se exibir.'],
        ['Motivação', 'escrever o porquê da decisão.'],
        ['Autotutela', 'rever o próprio ato, sem juiz.'],
        ['Anular × revogar', 'tirar o ilegal × tirar o que deixou de ser conveniente.'],
        ['Sigilo', 'restrição de acesso prevista em lei.'],
      ],
      secoes: [
        {
          id: 'legalidade', titulo: '1. Legalidade e moralidade', artigos: 'art. 37, caput',
          texto: L(
            'O particular faz tudo o que a lei não proíbe. O agente público **só age com autorização da lei**. No balcão: pedido simpático sem amparo é negado, e a resposta explica a norma.',
            '**Moralidade** pede mais que cumprir o texto: honestidade, boa-fé, decoro. Um ato pode seguir o rito e ainda ser imoral.',
            'Ordem de chefe não substitui lei: se a ordem é manifestamente ilegal, o servidor não a cumpre (Lei 8.112, art. 116, IV).'),
          pare: {
            p: 'Um colega sugere dar 2 dias a mais de prazo só para um fornecedor, "porque a lei não proíbe". Qual o erro?',
            r: 'Para o agente público não basta não haver proibição: precisa haver autorização (legalidade). Além disso, fere a impessoalidade.',
          },
        },
        {
          id: 'impessoalidade', titulo: '2. Impessoalidade', artigos: 'art. 37, caput e § 1º',
          texto: L(
            'Três faces na prática:',
            '- **Isonomia no atendimento:** a fila e os critérios valem para todos.',
            '- **Finalidade pública:** não se favorece nem se persegue.',
            '- **Atos são do órgão:** quem assina representa a instituição, sem promoção pessoal.'),
          lei: [{ ref: 'Art. 37, § 1º', texto: 'A publicidade [...] deverá ter caráter **educativo, informativo ou de orientação social**, dela não podendo constar nomes, símbolos ou imagens que caracterizem **promoção pessoal** de autoridades ou servidores públicos.' }],
          pare: {
            p: 'O coordenador quer o próprio nome em destaque no banner da semana de matrículas. Que parte do texto impede?',
            r: 'O § 1º: a publicidade informa e orienta, sem nomes ou imagens que promovam autoridade ou servidor.',
          },
        },
        {
          id: 'publicidade', titulo: '3. Publicidade e eficiência', artigos: 'art. 37; Lei 9.784, art. 2º',
          texto: L(
            '**Publicidade:** divulgar é a regra; sigilo só quando a Constituição ou a lei preveem (intimidade, segurança). Ato que produz efeito para fora precisa ser publicado. Publicidade não é propaganda.',
            '**Eficiência:** entrou pela Emenda 19/1998; melhor resultado com menos tempo e dinheiro. Não autoriza pular etapa legal.',
            'Na Lei 9.784, que rege os processos, aparecem ainda **motivação**, razoabilidade, proporcionalidade, ampla defesa, contraditório e segurança jurídica.'),
          pare: {
            p: 'Para ganhar tempo, a equipe deixa de juntar um parecer obrigatório. Isso é eficiência?',
            r: 'Não. Eficiência atua dentro da lei; suprimir etapa obrigatória fere a legalidade.',
          },
        },
        {
          id: 'autotutela', titulo: '4. Autotutela: corrigir o que o próprio setor fez', artigos: 'Lei 9.784, arts. 53 e 54',
          texto: L(
            'O órgão **deve anular** o ato com ilegalidade e **pode revogar** o que deixou de ser conveniente ou oportuno, respeitados os direitos adquiridos. Não precisa de juiz.',
            'Há limite no tempo: anular ato que beneficiou alguém **decai em 5 anos**, salvo má-fé comprovada (art. 54).'),
          quadro: {
            cab: ['', 'Anular', 'Revogar'],
            linhas: [
              ['Motivo', 'ilegalidade', 'conveniência ou oportunidade'],
              ['Verbo na lei', '**deve**', '**pode**'],
              ['Cuidado', '5 anos, se favorável ao interessado', 'respeita direitos adquiridos'],
            ],
          },
          pare: {
            p: 'A CGP concedeu uma vantagem sem base legal há 2 anos. Ela deve ou pode agir?',
            r: 'Deve anular, por ser ilegal; está dentro dos 5 anos e o interessado tem direito de se defender.',
          },
        },
      ],
      vizinho: 'O texto completo do art. 37 (concurso, acumulação, responsabilidade do Estado) está em "Art. 37"; anular, revogar e convalidar, na Lei 9.784.',
      caso: {
        titulo: 'Um dia no protocolo',
        passos: [
          'Chega um requerimento de um professor, amigo do atendente, sem um documento exigido.',
          'Legalidade: a exigência está na norma, então vale para ele.',
          'Impessoalidade: não passa na frente e não é "dispensado por ser conhecido".',
          'Publicidade: o atendente informa a lista de documentos, que está no site.',
          'Eficiência: orienta a juntar tudo de uma vez, para evitar três idas.',
          'Armadilha: "recebo sem o documento e resolvo depois, para ser eficiente". Fora da norma, não.',
        ],
      },
      banca: [
        ['impessoalidade ↔ publicidade', 'promoção pessoal é impessoalidade'],
        ['"deve anular" ↔ "pode revogar"', 'ilegal × inconveniente'],
        ['"Eficiência afasta a formalidade legal"', 'falso'],
        ['"Publicidade é absoluta"', 'falso: há sigilo previsto em lei'],
      ],
      macete: '**LIMPE**: as iniciais dos cinco princípios do art. 37.',
      checagem: [
        { tipo: 'escolha', p: 'O atendente aplica o mesmo critério a um desconhecido e ao diretor. Princípio:', alts: ['impessoalidade', 'autotutela', 'publicidade', 'continuidade'],
          porque: 'Tratamento igual, sem favorecer.', secao: 'impessoalidade' },
        { tipo: 'vf', p: 'Para o agente público, o silêncio da lei equivale a permissão.', certa: false, porque: 'O agente precisa de autorização legal para agir.', secao: 'legalidade' },
        { tipo: 'completar', p: 'O princípio acrescentado ao art. 37 pela Emenda 19/1998 é o da ___.', alts: ['eficiência', 'moralidade', 'publicidade', 'legalidade'],
          porque: 'A eficiência entrou com a reforma de 1998.', secao: 'publicidade' },
        { tipo: 'escolha', p: 'Um ato legal que deixou de ser conveniente pode ser:', alts: ['revogado', 'anulado', 'convalidado por juiz', 'cassado pelo sindicato'],
          porque: 'Revogação é por conveniência ou oportunidade (art. 53).', secao: 'autotutela' },
        { tipo: 'vf', p: 'A Administração precisa de decisão judicial para anular ato ilegal próprio.', certa: false, porque: 'Autotutela: ela mesma anula.', secao: 'autotutela' },
        { tipo: 'completar', p: 'Anular ato favorável ao interessado decai em ___ anos, salvo má-fé.', alts: ['5', '2', '10', '8'],
          porque: 'Lei 9.784, art. 54.', secao: 'autotutela' },
      ],
      mapa: {
        'adm-principios-1': 'impessoalidade', 'adm-principios-2': 'impessoalidade', 'adm-principios-3': 'legalidade', 'adm-principios-4': 'publicidade',
        'adm-principios-n1': 'publicidade', 'adm-principios-n2': 'impessoalidade', 'adm-principios-n3': 'autotutela', 'adm-principios-n4': 'publicidade',
      },
      ligacoes: ['leg-cf37', 'leg-9784', 'leg-etica'],
    },
    'adm-estrutura': {
      fichas: ['adm-estrutura'],
      titulo: 'Administração direta e indireta, e como um IF se organiza',
      edital: 'Específicas 305, item 1: estrutura e funcionamento das instituições federais de ensino',
      cargos: ['305'],
      tipo: 'conceito',
      minutos: 7,
      conferido: 'planalto.gov.br em 2026-12-22 (DL 200/1967, CF art. 37, XIX, Lei 11.892 com as redações de 2026); "hierarquia × vinculação" e "desconcentração × descentralização" pelo consenso dos manuais, de memória',
      naProva: 'Natureza do IF, direta × indireta e desconcentrar × descentralizar.',
      antes: [
        'Um Instituto Federal é um órgão do MEC?',
        'Criar um novo setor dentro do campus é descentralizar?',
      ],
      ideia: 'O IF **não** é órgão do MEC: é uma **autarquia**, pessoa jurídica própria, **vinculada** (e não subordinada) ao ministério.',
      esquema: L(
        'União',
        '  ├─ Direta: Presidência e ministérios (órgãos)',
        '  └─ Indireta: autarquias · fundações públicas · empresas públicas · economia mista',
        '        └─ Instituto Federal (autarquia)',
        '              └─ Reitoria e campi (órgãos, desconcentração)'),
      termos: [
        ['Pessoa jurídica', 'quem tem nome, patrimônio e responde por si.'],
        ['Órgão', 'um setor de dentro, sem personalidade própria.'],
        ['Autarquia', 'entidade de direito público, criada por lei, para atividade típica do Estado.'],
        ['Vinculação', 'controle do ministério sobre o resultado, sem mandar no dia a dia.'],
        ['Hierarquia', 'relação de chefe e subordinado, dentro da mesma pessoa.'],
        ['Multicampi', 'uma só instituição com vários campi.'],
      ],
      secoes: [
        {
          id: 'direta-indireta', titulo: '1. Direta e indireta', artigos: 'DL 200/1967, arts. 4º e 5º; CF, art. 37, XIX',
          texto: L(
            '**Direta:** serviços integrados à Presidência e aos ministérios. **Indireta:** entidades com **personalidade jurídica própria**, vinculadas ao ministério da sua área.',
            'Como nascem: **lei específica cria** a autarquia; a lei específica **autoriza** instituir empresa pública, sociedade de economia mista e fundação.'),
          quadro: {
            cab: ['Entidade', 'Direito', 'Marca'],
            linhas: [
              ['Autarquia', 'público', 'criada por lei; atividade típica'],
              ['Fundação pública', 'privado no DL 200 (há de direito público, na doutrina)', 'sem fins lucrativos'],
              ['Empresa pública', 'privado', 'capital só público'],
              ['Sociedade de economia mista', 'privado', 'S.A., aceita sócio particular'],
            ],
          },
          pare: {
            p: 'Uma entidade é S.A., tem a maioria das ações com voto da União e o resto com particulares. O que é?',
            r: 'Sociedade de economia mista (DL 200, art. 5º, III).',
          },
        },
        {
          id: 'desconcentracao', titulo: '2. Desconcentrar × descentralizar',
          texto: L(
            '**Desconcentração:** distribuir competências **dentro da mesma pessoa** (novo departamento, nova coordenação, novo campus). Há hierarquia.',
            '**Descentralização:** passar a atividade para **outra pessoa** (criar uma autarquia, por exemplo). Há vinculação e controle, não hierarquia.',
            'Teste de uma pergunta: **nasceu uma pessoa jurídica nova?** Se sim, descentralizou; se não, desconcentrou. O campus, mesmo com administração própria, continua sendo parte da mesma autarquia.'),
          pare: {
            p: 'A Reitoria cria uma coordenação de estágios. É qual dos dois? Há hierarquia?',
            r: 'Desconcentração; há hierarquia, pois é órgão dentro da mesma autarquia.',
          },
        },
        {
          id: 'if', titulo: '3. O Instituto Federal', artigos: 'Lei 11.892, arts. 1º, 2º e 9º',
          texto: L(
            'Institutos Federais são **autarquias** com autonomia **administrativa, patrimonial, financeira, didático-pedagógica e disciplinar**, da Rede Federal, vinculada ao MEC.',
            'São de educação **superior, básica e profissional**, **pluricurriculares e multicampi**. Para regulação, avaliação e supervisão da educação superior, são **equiparados às universidades federais**.',
            'O orçamento anual é identificado por campus e Reitoria, **exceto** pessoal, encargos e benefícios.'),
          pare: {
            p: '"O IF, por ter autonomia, não se submete a controle algum." Certo?',
            r: 'Errado: autonomia não é independência. Há vinculação ao MEC e controle dos órgãos de controle.',
          },
        },
        {
          id: 'governo', titulo: '4. Quem decide no IF', artigos: 'Lei 11.892, arts. 10 a 13',
          texto: L(
            '- **Conselho Superior:** consultivo **e deliberativo**; representação dos segmentos e da sociedade.',
            '- **Colégio de Dirigentes:** só **consultivo**; reitor, pró-reitores e diretores-gerais.',
            '- Ambos presididos pelo **Reitor**.',
            '- **Reitoria:** órgão executivo, um reitor e **5 pró-reitores**.',
            '- **Campus:** dirigido por **Diretor-Geral**, nomeado pelo Reitor.',
            'Reitor e Diretor-Geral: mandato de **4 anos**, permitida uma recondução, com consulta à comunidade.'),
          pare: {
            p: 'Uma decisão que aprova norma interna tende a passar por qual órgão superior: o Conselho Superior ou o Colégio de Dirigentes?',
            r: 'Conselho Superior, que é deliberativo; o Colégio de Dirigentes apenas opina.',
          },
        },
        {
          id: 'rotina', titulo: '5. Na rotina do setor',
          texto: L(
            'Para saber quem assina, siga a cadeia: setor, coordenação, direção do campus, Reitoria. Estatuto e regimento dizem as competências de cada unidade; delegação (passar parte da competência) vem por portaria.',
            'Ofício a outro órgão sai em nome da **instituição**; processo entre campi é interno à mesma pessoa jurídica.'),
          pare: {
            p: 'Um processo vai do campus para a Reitoria. Há duas pessoas jurídicas conversando?',
            r: 'Não: é uma só autarquia; muda o órgão, não a pessoa.',
          },
        },
      ],
      vizinho: 'Eleição, quem pode ser reitor e a gestão do IF estão em "Lei 11.892". Delegação e avocação de competência estão na Lei 9.784.',
      caso: {
        titulo: 'De quem é a responsabilidade?',
        passos: [
          'Um fornecedor cobra na Justiça uma compra feita por um campus.',
          'Pergunta: o campus é pessoa jurídica? Não, é órgão da autarquia.',
          'Quem responde é o Instituto Federal, com patrimônio próprio.',
          'Armadilha: dirigir a cobrança ao MEC, "que manda no IF". O MEC apenas vincula.',
          'Nos registros, o setor identifica o campus como unidade do Instituto, e não como pessoa à parte.',
        ],
      },
      banca: [
        ['órgão ↔ entidade', 'com ou sem personalidade'],
        ['vinculação ↔ subordinação', 'indireta é vinculada'],
        ['lei cria ↔ lei autoriza', 'autarquia × empresas e fundação'],
        ['deliberativo ↔ consultivo', 'Conselho Superior × Colégio de Dirigentes'],
      ],
      macete: '**Desconcentra dentro, descentraliza fora.**',
      checagem: [
        { tipo: 'escolha', p: 'Um Instituto Federal é:', alts: ['autarquia', 'órgão do MEC', 'empresa pública', 'organização social'],
          porque: 'Lei 11.892, art. 1º, parágrafo único.', secao: 'if' },
        { tipo: 'vf', p: 'A lei específica cria diretamente as empresas públicas.', certa: false, porque: 'Ela autoriza a instituição; cria diretamente a autarquia (CF, art. 37, XIX).', secao: 'direta-indireta' },
        { tipo: 'escolha', p: 'Criar um novo departamento no campus é:', alts: ['desconcentração', 'descentralização', 'delegação a particular', 'privatização'],
          porque: 'Fica tudo na mesma pessoa jurídica.', secao: 'desconcentracao' },
        { tipo: 'completar', p: 'O Colégio de Dirigentes tem caráter ___.', alts: ['consultivo', 'deliberativo', 'judicial', 'legislativo'],
          porque: 'Art. 10, § 2º: apenas consultivo.', secao: 'governo' },
        { tipo: 'completar', p: 'O mandato do Reitor é de ___ anos.', alts: ['4', '2', '5', '6'],
          porque: 'Art. 12: quatro anos, permitida uma recondução.', secao: 'governo' },
        { tipo: 'vf', p: 'O campus é uma pessoa jurídica separada do Instituto.', certa: false, porque: 'O campus é órgão da autarquia multicampi.', secao: 'rotina' },
      ],
      mapa: {
        'adm-estrutura-1': 'direta-indireta', 'adm-estrutura-2': 'if', 'adm-estrutura-3': 'desconcentracao', 'adm-estrutura-4': 'desconcentracao',
        'adm-estrutura-n1': 'desconcentracao', 'adm-estrutura-n2': 'desconcentracao', 'adm-estrutura-n3': 'direta-indireta', 'adm-estrutura-n4': 'direta-indireta',
      },
      ligacoes: ['leg-if', 'leg-if-gestao', 'leg-9784'],
    },
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
