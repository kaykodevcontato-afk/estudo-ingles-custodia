// English Pro — dados de estudo (conteúdo original, focado no edital)
const DISCIPLINAS={
 tec:{nome:"Tecnologia na Educação",questoes:10,icone:"💻"},
 leg:{nome:"Legislação e Políticas Públicas",questoes:10,icone:"⚖️"},
 ing:{nome:"Conhecimentos Profissionais — Inglês",questoes:15,icone:"🇬🇧"},
 ped:{nome:"Conhecimentos Pedagógicos",questoes:15,icone:"🧑‍🏫"}
};
// Aula: [disciplina, título, resumo, pegadinha]
const AULAS=[
["tec","Ambientes Virtuais de Aprendizagem (AVA)","AVA é a plataforma onde acontecem interação, conteúdo, atividades e acompanhamento (ex.: Moodle, Google Classroom). Não é só repositório de arquivos: o valor está na interação professor-aluno-conteúdo e no feedback.","Banca troca AVA por simples 'site com PDFs'. Sem interação e acompanhamento, não cumpre a função pedagógica do AVA."],
["tec","Aprendizagem híbrida","Combina momentos presenciais e online de forma planejada e integrada (sala de aula invertida, rotação por estações, laboratório rotacional). O online não é apêndice: faz parte do desenho da aula.","Híbrido NÃO é 'aula presencial + lição no celular sem relação'. Precisa de integração intencional entre os momentos."],
["tec","Competências digitais","Capacidade de usar tecnologias de forma crítica, criativa, ética e segura para aprender, ensinar, comunicar e resolver problemas. Na BNCC, cultura digital é competência geral.","Não confunda competência digital com 'saber mexer no aparelho'. Inclui criticidade, ética, segurança e produção."],
["tec","Cultura digital","Conjunto de práticas, linguagens e valores que nascem do uso das tecnologias digitais (redes, memes, produção colaborativa). A escola deve formar para participar dela criticamente.","Cultura digital não é só 'usar computador na escola': envolve novas formas de ler, escrever, interagir e produzir."],
["tec","Educação a distância (EAD)","Modalidade em que professores e alunos estão separados no espaço/tempo, com mediação tecnológica e desenho pedagógico próprio. Na educação básica, o uso é complementar e regulado.","EAD não é sinônimo de ensino remoto emergencial nem de 'aula gravada'. Exige planejamento, tutoria e avaliação próprios."],
["tec","Ferramentas digitais para ensino","Quiz interativo, mural colaborativo, formulários, editores de texto/vídeo, simuladores. A escolha depende do objetivo de aprendizagem, não da moda.","Ferramenta boa é a que serve ao objetivo. Questão que coloca tecnologia como fim em si mesma está errada."],
["tec","Gamificação","Uso de elementos de jogos (pontos, desafios, níveis, feedback imediato, narrativa) em contexto não-jogo para engajar. Não é transformar a aula inteira em videogame.","Gamificação ≠ jogo educativo. Na gamificação usam-se elementos/mecânicas de jogo; no jogo, joga-se um jogo completo."],
["tec","Inclusão digital","Garantir acesso, conectividade, equipamentos E capacidade de uso com autonomia. Acesso sem letramento não inclui de verdade.","Inclusão digital não se resume a entregar tablet: sem internet, formação e acessibilidade, continua exclusão."],
["tec","Letramento digital","Capacidade de ler, interpretar, avaliar e produzir textos e informações em ambientes digitais, incluindo checar fontes e entender algoritmos e hipertextos.","Letramento digital vai além da alfabetização: envolve leitura crítica do digital, não só decodificar na tela."],
["tec","Metodologias ativas com tecnologia","Aluno protagonista: sala invertida, aprendizagem baseada em projetos/problemas, rotação por estações, estudo de caso. Tecnologia potencializa pesquisa, produção e colaboração.","Metodologia ativa não é 'atividade em grupo qualquer': exige protagonismo, problema/desafio e mediação docente."],
["tec","Plataformas educacionais digitais","Ambientes que reúnem conteúdo, atividades, avaliação e dados de aprendizagem (LMS, plataformas adaptativas). Dados gerados exigem cuidado com privacidade.","Plataforma não substitui o professor: ela apoia; decisão pedagógica continua docente."],
["tec","Recursos educacionais digitais (RED)","Vídeos, simuladores, objetos de aprendizagem, e-books, animações usados com intenção pedagógica. Recursos abertos (REA) têm licença livre de uso/adaptação.","RED ≠ REA: todo REA é recurso, mas só é aberto quem tem licença que permite reuso/adaptação."],
["tec","Segurança digital escolar","Senhas fortes, privacidade, combate a cyberbullying, uso responsável de imagem/dados, orientação sobre exposição e golpes. Envolve escola, família e alunos.","Segurança digital não é só antivírus: é comportamento, privacidade e cidadania digital."],
["tec","TICs na educação","Tecnologias da Informação e Comunicação como meio de acesso, produção e colaboração. O foco é pedagógico: melhorar aprendizagem, não enfeitar a aula.","TIC como 'substituta do quadro' sem mudar a prática é uso pobre — banca adora essa crítica."],
["tec","Uso pedagógico da internet","Pesquisa orientada, curadoria de fontes, produção e publicação com autoria, colaboração. Professor ensina a buscar, selecionar e citar.","'Mandar pesquisar no Google' sem orientação não é uso pedagógico: falta curadoria e critério."],
["leg","LDB 9.394/1996 — o essencial","Lei de Diretrizes e Bases: organiza a educação nacional. Educação básica = infantil, fundamental e médio. Gestão democrática, formação docente, dias letivos (200) e carga horária mínima (800h no fundamental/médio, regra geral).","Decore: básica tem 3 etapas. Ensino superior NÃO faz parte da educação básica."],
["leg","ECA 8.069/1990 — educação (arts. 53 a 59-A)","Criança/adolescente têm direito à educação visando pleno desenvolvimento, preparo para cidadania e qualificação para o trabalho; igualdade de acesso/permanência, gratuidade do ensino público, atendimento especializado a quem tem deficiência.","ECA trata a educação como direito da criança/adolescente — questão que reduz a 'obrigação dos pais' está incompleta."],
["leg","PNE — Lei 15.388/2026 (2026–2036)","Plano Nacional de Educação do decênio 2026–2036: diretrizes, metas e estratégias da política educacional, articulando União, estados e municípios.","Não confunda com o PNE anterior (2014–2024). No edital, o vigente é o de 2026–2036."],
["leg","LC 220/2025 — Sistema Nacional de Educação","Institui o SNE e o regime de colaboração entre União, estados, DF e municípios para organizar responsabilidades na educação.","Regime de colaboração ≠ hierarquia: entes atuam de forma articulada, cada um com suas competências."],
["leg","Fundeb — Lei 14.113/2020","Fundo de Manutenção e Desenvolvimento da Educação Básica e de Valorização dos Profissionais da Educação: financia a educação básica pública, com complementação da União.","Fundeb é da educação BÁSICA pública — não financia ensino superior."],
["leg","Piso do magistério — Lei 11.738/2008","Piso Salarial Profissional Nacional dos profissionais do magistério público da educação básica; prevê também composição da jornada com tempo para atividades extraclasse (regra dos 2/3 em sala).","Piso é valor mínimo nacional da carreira pública da básica — não é salário de todos os professores do país."],
["leg","LBI 13.146/2015 — inclusão","Lei Brasileira de Inclusão da Pessoa com Deficiência: educação inclusiva em todos os níveis, acessibilidade, atendimento educacional especializado e proibição de cobrança extra por inclusão na rede privada.","Inclusão é na escola comum, com apoios — não é segregar em instituição separada como regra."],
["leg","Lei 11.645/2008","Torna obrigatório o ensino de História e Cultura Afro-Brasileira e Indígena nos currículos da educação básica.","Pegadinha clássica: a 10.639/2003 tratava da cultura afro-brasileira; a 11.645/2008 acrescentou a indígena."],
["leg","Lei 14.945/2024 — Ensino Médio","Redefine diretrizes do ensino médio: formação geral básica ampliada e itinerários formativos, reorganizando a carga horária.","Não volte à regra antiga na prova: vale a organização trazida pela 14.945/2024."],
["leg","Lei 13.935/2019","Determina prestação de serviços de Psicologia e Serviço Social nas redes públicas de educação básica, em equipes multiprofissionais.","Psicólogo/assistente social atuam apoiando a escola — não substituem o trabalho pedagógico do professor."],
["ing","Estratégias de leitura: skimming e scanning","Skimming = leitura rápida para ideia geral. Scanning = busca de informação específica (nome, data, número). Inferência usa contexto; cognatos ajudam, falsos cognatos enganam.","Questão de 'ideia central' pede skimming; 'em que ano...' pede scanning. Trocar os dois é a pegadinha."],
["ing","Ideia central e informações específicas","Ideia central resume o texto inteiro; detalhes sustentam. Título e primeira/última frases costumam indicar o tema. Distrator mistura detalhe verdadeiro com conclusão falsa.","Alternativa verdadeira no detalhe, mas que não resume o texto, NÃO é ideia central."],
["ing","Vocabulário cotidiano","School, teacher, homework, weather, family, food, travel, health. Aprenda em frases, não solto: 'do homework', 'make a decision', 'take a bus'.","Collocations caem muito: do homework/exercise, make a mistake/decision."],
["ing","Formação de palavras e cognatos","Prefixos: un-, re-, dis-, pre-. Sufixos: -er (teacher), -ness, -ly (advérbio), -ful/-less. Falsos cognatos: actually=na verdade, parents=pais, library=biblioteca, pretend=fingir.","Actually NÃO é 'atualmente' (currently). Parents NÃO é 'parentes' (relatives)."],
["ing","Pronomes pessoais e possessivos","Sujeito: I, you, he, she, it, we, they. Objeto: me, you, him, her, it, us, them. Possessivo adjetivo: my, your, his, her, its, our, their. Possessivo pronome: mine, yours, his, hers, ours, theirs.","Its (dele/dela, posse) ≠ it's (it is). My book × the book is mine."],
["ing","Artigos: a, an, the","A/an = um/uma (indefinido): a book, an apple (som de vogal). The = o/a definido, já conhecido ou único. Sem artigo para ideias gerais: 'I like music'.","An hour (h mudo), a university (som de 'iu'). Vale o SOM, não a letra."],
["ing","Contáveis e incontáveis","Contáveis: book/books, many, few, a/an. Incontáveis: water, money, information, homework — much, little, some. Some em afirmativas/ofertas; any em perguntas/negativas.","Information e homework não têm plural. Much money, many coins."],
["ing","Adjetivos e comparação","Curto: big-bigger-biggest. Longo: more interesting / most interesting. Irregulares: good-better-best, bad-worse-worst. Than após comparativo.","Não use 'more bigger'. Um comparativo só."],
["ing","Present simple × continuous","Simple: rotina/fato (She teaches every day; he/she/it + -s). Continuous: agora/temporário (She is teaching now; be + -ing).","He workS. Advérbios always/usually → simple; now/today (momento) → continuous."],
["ing","Past simple × continuous","Simple: ação concluída com tempo definido (yesterday, last week): worked, went. Continuous: ação em andamento no passado (was/were + -ing), muitas vezes interrompida: I was sleeping when he called.","Did + verbo na forma base: Did you go? (não 'went')."],
["ing","Futuro: will × going to","Going to: plano/intenção já decidido e previsão com evidência (Look at the clouds! It's going to rain). Will: decisão na hora, promessa, oferta, previsão opinativa.","'I'll help you' (decisão agora) × 'I'm going to study medicine' (plano)."],
["ing","Present perfect","Have/has + particípio: experiência (I have visited), resultado presente, período não encerrado (today, this week), just/already/yet/ever/never/since/for.","Com yesterday/last year usa-se past simple, nunca present perfect."],
["ing","Verbos modais","Can (capacidade/permissão), could, may/might (possibilidade/permissão formal), must (obrigação), should (conselho), would (condicional/pedido). Modal + verbo base, sem to e sem -s.","Mustn't = proibido; don't have to = não precisa. Sentidos opostos, pegadinha certa."],
["ing","Perguntas com auxiliares","Do/does + sujeito + verbo base (present simple); did no passado; be nos contínuos; have no perfect. Resposta curta: Yes, I do / No, she doesn't.","Does he likeS? Errado: com does, o verbo volta à base: Does he like?"],
["ing","Preposições de tempo e lugar","Tempo: at (hora), on (dia/data), in (mês/ano/período). Lugar: at (ponto), in (dentro/cidade), on (superfície/rua), under, behind, between, next to.","At 7 o'clock, on Monday, in July. At school, in Brazil, on the table."],
["ing","Advérbios de frequência","Always 100%, usually, often, sometimes, rarely, never 0%. Posição: antes do verbo principal, depois do be: She is always late / She always arrives late.","Never já é negativo: não use 'don't never'."],
["ing","Conectivos","And (adição), but (contraste), because (causa), so (consequência), however (porém), although (embora), first/then/finally (sequência), for example.","Although + oração; despite + substantivo/-ing. However pede pontuação própria."],
["ing","Voz passiva","Be + particípio: The school was built in 1990. Usa-se quando o agente é desconhecido/irrelevante ou o foco é o objeto. By + agente quando necessário.","Tempo verbal fica no be: is made, was made, will be made. O particípio não muda."],
["ing","Gêneros textuais","E-mail, anúncio, receita, notícia, diálogo, cartaz, formulário: cada gênero tem finalidade, público e linguagem próprios. Identifique para quem e para quê o texto foi escrito.","Questão de gênero cobra função social do texto, não tradução palavra por palavra."],
["ing","Diálogos e pequenos textos","Saudações, pedidos educados (Could you...?, Would you like...?), apresentações, rotina. Estruture: abertura, desenvolvimento, fechamento.","Would you like some coffee? é oferta (some, mesmo sendo pergunta)."],
["ped","Tendências pedagógicas","Tradicional (professor centro, transmissão), escolanovista (aluno centro, experiência), tecnicista (eficiência, técnica), crítica/libertadora (Freire: diálogo, conscientização), histórico-crítica (Saviani: conteúdo e transformação social).","Freire = libertadora/problematizadora. Saviani = histórico-crítica. Não troque os autores."],
["ped","Teorias do desenvolvimento e aprendizagem","Piaget: estágios e construção do conhecimento. Vygotsky: interação social, linguagem, zona de desenvolvimento proximal. Wallon: afetividade. Ausubel: aprendizagem significativa (ligar ao que já sabe).","ZDP é Vygotsky. Assimilação/acomodação é Piaget. Aprendizagem significativa é Ausubel."],
["ped","LDB na prática pedagógica","Educação básica obrigatória dos 4 aos 17 anos; gestão democrática; valorização docente; avaliação contínua e cumulativa, prevalecendo aspectos qualitativos.","Avaliação na LDB: contínua/cumulativa, qualitativo sobre quantitativo — decore essa frase."],
["ped","BNCC","Base Nacional Comum Curricular: define aprendizagens essenciais, competências gerais (10) e habilidades por área/etapa. É referência obrigatória para currículos, não é o currículo completo.","BNCC não é currículo pronto: escolas constroem o currículo a partir dela e da parte diversificada."],
["ped","Diretrizes Curriculares Nacionais (DCNs)","Normas do Conselho Nacional de Educação que orientam organização curricular, princípios e procedimentos das etapas/modalidades.","DCN orienta; BNCC define aprendizagens essenciais. Papéis diferentes, complementares."],
["ped","Organização e planejamento","Plano de ensino (curso/ano), plano de aula (encontro), objetivos, conteúdos, metodologia, recursos e avaliação articulados. Planejamento é flexível, não roteiro rígido.","Planejamento bom prevê avaliação alinhada ao objetivo — não é lista de conteúdos solta."],
["ped","Projeto Político-Pedagógico (PPP)","Documento identitário da escola, construído coletivamente, que orienta fins, organização e práticas. É político (valores) e pedagógico (ensino).","PPP não é documento da secretaria entregue pronto: nasce da comunidade escolar."],
["ped","Currículo escolar","Seleção e organização do que ensinar: base comum + parte diversificada, considerando contexto local. Currículo oculto = aprendizagens não oficiais do cotidiano.","Parte diversificada atende características regionais/locais — não é 'conteúdo opcional sem importância'."],
["ped","Avaliação da aprendizagem e formativa","Diagnóstica (início), formativa (durante, regula e dá feedback), somativa (ao final, classifica/certifica). Formativa serve para ajustar ensino e aprendizagem.","Avaliação formativa não é 'prova no meio': é uso da informação para melhorar o processo."],
["ped","Metodologias de ensino","Expositiva dialogada, projetos, problemas, estudo de caso, seminário, aprendizagem cooperativa. Escolha conforme objetivo, conteúdo e turma.","Nenhuma metodologia é melhor para tudo: a banca pune absolutismo metodológico."],
["ped","Educação inclusiva e diversidade","Acesso, permanência, participação e aprendizagem de todos, com acessibilidade, AEE e desenho universal. Diversidade cultural, étnica, de gênero e de aprendizagem.","Incluir não é só matricular: é garantir participação e aprendizagem com apoios."],
["ped","Gestão da sala e mediação de conflitos","Rotinas claras, combinados construídos, escuta, prevenção, mediação restaurativa. Autoridade pedagógica ≠ autoritarismo.","Disciplina por medo/punição é visão tradicional criticada nas questões atuais."],
["ped","Tecnologias digitais na educação","Uso intencional para pesquisar, produzir, colaborar e avaliar; formação docente e infraestrutura são condições. Tecnologia a serviço da aprendizagem.","Comprar equipamento sem formação e projeto pedagógico não melhora aprendizagem."],
["ped","Gestão democrática","Participação da comunidade: conselho escolar, grêmio, eleição/consulta para direção conforme rede, transparência e autonomia pedagógica/administrativa/financeira.","Gestão democrática está na LDB e na Constituição — participação não é favor, é princípio."],
["ped","Interdisciplinaridade","Integração entre disciplinas em torno de temas/problemas, superando fragmentação, sem apagar a especificidade de cada área. Transdisciplinaridade vai além das disciplinas.","Interdisciplinar ≠ juntar matérias no mesmo trabalho sem integração real de conceitos."],
];
// Questão: [disciplina, tópico, enunciado, alternativas, índice da correta, comentário]
const QUESTOES=[
["tec","AVA","Um AVA bem utilizado na escola caracteriza-se principalmente por:",["Apenas armazenar PDFs para download","Permitir interação, atividades, acompanhamento e feedback entre professor e alunos","Substituir totalmente o professor","Funcionar sem qualquer planejamento pedagógico","Ser usado somente em cursos superiores"],1,"AVA é ambiente de interação e acompanhamento, não mero repositório."],
["tec","Híbrido","Na aprendizagem híbrida, o elemento essencial é:",["Usar celular em todas as aulas","Separar totalmente online e presencial","Integrar planejadamente momentos presenciais e online","Eliminar encontros presenciais","Aplicar provas apenas online"],2,"Híbrido exige integração intencional entre presencial e online."],
["tec","Sala invertida","Na sala de aula invertida, o aluno:",["Assiste à exposição em casa e pratica/discute em sala","Nunca estuda em casa","Só faz prova em sala","Não precisa de mediação docente","Aprende sem conteúdo prévio"],0,"Conteúdo prévio fora da sala; tempo presencial para prática e dúvidas."],
["tec","Gamificação","Gamificação na educação consiste em:",["Transformar toda aula em videogame","Usar elementos de jogos, como desafios e feedback, para engajar","Proibir jogos na escola","Dar prêmios em dinheiro","Substituir avaliação por sorteio"],1,"São elementos/mecânicas de jogo em contexto de aprendizagem."],
["tec","Letramento digital","Letramento digital envolve, sobretudo:",["Digitar rápido","Ligar o computador","Ler, avaliar e produzir informações criticamente no ambiente digital","Memorizar senhas","Usar redes sociais o dia todo"],2,"É leitura/produção crítica no digital, incluindo checagem de fontes."],
["tec","Inclusão digital","Para haver inclusão digital real, é necessário:",["Só entregar tablets","Acesso, conectividade, acessibilidade e capacidade de uso autônomo","Proibir internet na escola","Apenas laboratório fechado","Somente rede social"],1,"Acesso sem letramento e acessibilidade não inclui."],
["tec","Segurança digital","Uma prática de segurança digital escolar é:",["Compartilhar senhas com colegas","Publicar dados pessoais dos alunos","Orientar sobre privacidade, senhas e cyberbullying","Desativar qualquer regra de uso","Expor fotos sem autorização"],2,"Segurança digital é comportamento, privacidade e cidadania."],
["tec","TICs","O uso pedagógico das TICs deve estar centrado:",["Na novidade do equipamento","Nos objetivos de aprendizagem","Em substituir o livro sempre","Em entreter sem aprender","Na quantidade de aparelhos"],1,"Tecnologia é meio; o fim é a aprendizagem."],
["tec","EAD","Sobre educação a distância, é correto afirmar:",["É sinônimo de aula gravada sem tutoria","Dispensa planejamento","Exige desenho pedagógico, mediação e avaliação próprios","Não pode usar tecnologia","É proibida em qualquer nível"],2,"EAD é modalidade com desenho e mediação próprios."],
["tec","RED/REA","Recurso educacional aberto (REA) é aquele que:",["É sempre pago","Tem licença que permite reuso e adaptação","Só existe em papel","Não pode ser compartilhado","É qualquer vídeo da internet"],1,"Abertura está na licença de uso/adaptação."],
["tec","Metodologias ativas","Em metodologias ativas, o aluno é:",["Espectador passivo","Protagonista que investiga, produz e colabora com mediação docente","Responsável sozinho sem professor","Apenas ouvinte","Avaliado só por prova"],1,"Protagonismo com mediação é a marca das metodologias ativas."],
["tec","Cultura digital","Cultura digital refere-se a:",["Somente computadores antigos","Práticas e linguagens nascidas do uso das tecnologias digitais","Aulas de informática apenas","Proibição de redes","Cultura sem tecnologia"],1,"Envolve novas formas de interagir, ler e produzir."],
["tec","Competências digitais","Competência digital do professor inclui:",["Usar tecnologia de forma crítica, ética, segura e pedagógica","Apenas redes sociais pessoais","Evitar qualquer tecnologia","Decorar comandos","Comprar equipamentos"],0,"Crítica, ética, segurança e intencionalidade pedagógica."],
["tec","Plataformas","Dados gerados por plataformas educacionais exigem:",["Venda livre","Cuidado com privacidade e uso pedagógico responsável","Publicação dos dados dos alunos","Nenhum cuidado","Exclusão do professor"],1,"Privacidade de dados de estudantes é central."],
["tec","Internet pedagógica","Uso pedagógico da internet em pesquisa escolar requer:",["Copiar o primeiro resultado","Orientação, curadoria e checagem de fontes","Proibir fontes","Aceitar qualquer site","Não citar autoria"],1,"Pesquisa orientada com critério e autoria."],
["tec","Ferramentas","Ao escolher uma ferramenta digital, o professor deve priorizar:",["A mais famosa","O objetivo de aprendizagem e o contexto da turma","A mais cara","A que dispensa planejamento","A que só entretém"],1,"Ferramenta serve ao objetivo, não o contrário."],
["tec","AVA","Feedback em AVA é importante porque:",["Encerra a aprendizagem","Ajuda o aluno a regular seu processo e avançar","Substitui conteúdo","É só nota","Dispensa professor"],1,"Feedback orienta a continuidade da aprendizagem."],
["tec","Híbrido","Rotação por estações é modelo de:",["Ensino tradicional puro","Aprendizagem híbrida","EAD sem presença","Avaliação somativa","Gestão financeira"],1,"Alunos rotacionam entre estações, incluindo uma online."],
["tec","Gamificação","Feedback imediato e níveis são elementos típicos de:",["Gamificação","Aula expositiva tradicional","Prova surpresa","Conselho de classe","Matrícula escolar"],0,"São mecânicas de jogo aplicadas à aprendizagem."],
["tec","Acessibilidade digital","Acessibilidade digital na escola significa:",["Só fonte grande","Recursos como legenda, leitor de tela e contraste para todos participarem","Internet rápida apenas","Computador novo","Senha para todos"],1,"Acessibilidade garante participação de pessoas com deficiência."],
["leg","LDB","Segundo a LDB, a educação básica é formada por:",["Infantil, fundamental e médio","Fundamental, médio e superior","Infantil e superior","Médio e técnico apenas","Creche e universidade"],0,"Básica = infantil + fundamental + médio."],
["leg","LDB","A educação básica obrigatória e gratuita, conforme a LDB, abrange:",["0 a 3 anos","4 a 17 anos","6 a 14 anos apenas","15 a 18 anos","Somente o ensino médio"],1,"Obrigatoriedade dos 4 aos 17 anos."],
["leg","ECA","Nos arts. 53 a 59-A do ECA, a educação visa:",["Apenas qualificação para o trabalho","Pleno desenvolvimento, preparo para cidadania e qualificação para o trabalho","Somente alfabetização","Disciplina militar","Trabalho infantil"],1,"É a tríade clássica do art. 53 do ECA."],
["leg","ECA","É direito assegurado pelo ECA no âmbito educacional:",["Igualdade de condições para acesso e permanência na escola","Cobrança no ensino público","Exclusão por deficiência","Trabalho antes dos estudos","Falta de transporte sempre"],0,"Acesso e permanência em igualdade de condições."],
["leg","PNE","O PNE previsto no edital (Lei 15.388/2026) corresponde ao período:",["2014–2024","2020–2030","2026–2036","2025–2035","2026–2030"],2,"Plano Nacional de Educação 2026–2036."],
["leg","SNE","A LC 220/2025 trata principalmente:",["Do piso salarial","Do Sistema Nacional de Educação e do regime de colaboração","Da merenda escolar","Do ensino superior privado","De concursos municipais"],1,"SNE e colaboração entre entes federativos."],
["leg","Fundeb","O Fundeb (Lei 14.113/2020) financia:",["Ensino superior federal","Educação básica pública e valorização de seus profissionais","Escolas privadas com fins lucrativos","Apenas creches privadas","Cursos livres"],1,"Fundo da educação básica pública."],
["leg","Piso","A Lei 11.738/2008 institui:",["Piso salarial nacional do magistério público da educação básica","Salário de reitores","Bolsa para alunos","Auxílio transporte","Piso de servidores da saúde"],0,"Piso do magistério público da básica."],
["leg","LBI","Pela LBI 13.146/2015, a educação da pessoa com deficiência deve ocorrer:",["Preferencialmente segregada","De forma inclusiva, com acessibilidade e apoios","Somente em casa","Sem atendimento especializado","Com cobrança extra obrigatória"],1,"Inclusão com acessibilidade e AEE."],
["leg","Lei 11.645","A Lei 11.645/2008 torna obrigatório o ensino de:",["História e cultura afro-brasileira e indígena","Somente história europeia","Língua latina","Religião oficial","História militar"],0,"Afro-brasileira E indígena nos currículos."],
["leg","Ensino Médio","A Lei 14.945/2024 trata de:",["Diretrizes e organização curricular do ensino médio","Educação infantil","Ensino superior","EJA exclusivamente","Merenda"],0,"Reorganiza o ensino médio e a formação geral básica."],
["leg","Lei 13.935","A Lei 13.935/2019 prevê nas redes públicas de educação básica serviços de:",["Medicina e enfermagem","Psicologia e Serviço Social","Engenharia","Advocacia","Nutrição apenas"],1,"Psicologia e Serviço Social em equipes multiprofissionais."],
["leg","LDB avaliação","Na LDB, a avaliação do desempenho escolar deve ser:",["Apenas prova final","Contínua e cumulativa, prevalecendo aspectos qualitativos","Somente quantitativa","Feita só pela secretaria","Sem recuperação"],1,"Frase clássica da LDB sobre avaliação."],
["leg","Gestão democrática","Gestão democrática do ensino público envolve:",["Decisão só do diretor","Participação da comunidade escolar","Sigilo total","Nomeação sem transparência","Exclusão das famílias"],1,"Participação é princípio da gestão democrática."],
["leg","LDB dias letivos","Regra geral da LDB para o ano letivo no fundamental/médio:",["180 dias e 700h","200 dias letivos e carga horária mínima de 800h","220 dias sem carga mínima","150 dias","Sem mínimo definido"],1,"200 dias e 800 horas, regra geral."],
["leg","ECA deficiência","O ECA assegura a crianças/adolescentes com deficiência:",["Atendimento educacional especializado","Exclusão da escola comum","Nenhum apoio","Ensino apenas domiciliar","Cobrança da família"],0,"Atendimento especializado é direito."],
["leg","Regime de colaboração","Regime de colaboração entre entes federativos significa:",["Hierarquia da União sobre todos","Atuação articulada de União, estados, DF e municípios","Município sozinho","Fim das redes estaduais","Privatização"],1,"Colaboração articulada, sem hierarquia simples."],
["leg","Fundeb complementação","No Fundeb, a União atua também por meio de:",["Complementação de recursos aos fundos","Cobrança dos alunos","Venda de escolas","Fim do financiamento","Apenas fiscalização policial"],0,"Complementação da União é marca do novo Fundeb."],
["leg","LBI cobrança","Na rede privada, pela LBI, cobrar valor extra pela inclusão de aluno com deficiência é:",["Obrigatório","Permitido sempre","Vedado","Decisão da família","Permitido no médio"],2,"É proibida cobrança adicional pela inclusão."],
["leg","Piso jornada","A lei do piso também trata da jornada docente prevendo:",["Todo o tempo só em sala","Tempo para atividades extraclasse na composição da jornada","Jornada sem limite","Fim do planejamento","Trabalho aos domingos"],1,"Parte da jornada é para atividades extraclasse."],
["ing","Reading","To find a specific date in a text quickly, the best strategy is:",["Skimming","Scanning","Translating every word","Memorizing","Guessing"],1,"Scanning busca informação específica."],
["ing","Reading","Skimming is used mainly to:",["Find a phone number","Get the general idea of a text","Copy the text","Check spelling","Count words"],1,"Skimming = ideia geral."],
["ing","Vocabulary","Choose the correct collocation: Please ___ your homework.",["make","do","take","give","put"],1,"Do homework é a collocation correta."],
["ing","False cognate","'Actually' means:",["Atualmente","Na verdade","Ativamente","Finalmente","Realmente nunca"],1,"Actually = na verdade; atualmente = currently."],
["ing","False cognate","'Parents' means:",["Parentes","Pais","Padrinhos","Professores","Colegas"],1,"Parents = pais; parentes = relatives."],
["ing","Pronouns","This book is ___. I bought it yesterday.",["my","mine","me","I","myself book"],1,"Mine é pronome possessivo (sem substantivo depois)."],
["ing","Pronouns","___ name is Ana and ___ is a teacher.",["Her / she","She / her","Hers / she","Her / hers","She / she name"],0,"Her name (possessivo) + she is (sujeito)."],
["ing","Articles","She is ___ honest person and ___ university student.",["a / a","an / a","an / an","the / an","a / an"],1,"An honest (h mudo), a university (som de 'iu')."],
["ing","Countable","How ___ money do you have?",["many","much","few","a","an"],1,"Money é incontável: much."],
["ing","Countable","There aren't ___ students in the classroom.",["much","many","little","a","an"],1,"Students é contável plural: many."],
["ing","Comparison","This exercise is ___ than the other one.",["more easy","easier","easiest","most easy","easyer"],1,"Easy → easier (y vira i)."],
["ing","Comparison","She is the ___ student in the class.",["better","best","goodest","more good","well"],1,"Good-better-best; the + superlativo."],
["ing","Present simple","He ___ English every day.",["teach","teaches","teaching","taught","is teach"],1,"He/she/it + verbo com -es: teaches."],
["ing","Present continuous","Look! The children ___ in the garden now.",["play","plays","are playing","played","play yesterday"],2,"Now + ação em andamento: are playing."],
["ing","Past simple","___ you go to school yesterday?",["Do","Does","Did","Are","Have"],2,"Did + verbo base no passado simples."],
["ing","Past continuous","I ___ when the phone rang.",["sleep","was sleeping","sleeps","am sleep","sleeping"],1,"Ação em andamento interrompida: was sleeping."],
["ing","Future","Watch out! You ___ drop the glass.",["will to","are going to","go to","going","shall to"],1,"Previsão com evidência imediata: going to."],
["ing","Future","I promise I ___ help you tomorrow.",["will","am help","going","helps","to will"],0,"Promessa: will."],
["ing","Present perfect","She has lived here ___ 2020.",["for","since","from","at","until yesterday"],1,"Since + ponto no tempo (2020)."],
["ing","Present perfect","I have ___ finished my homework.",["yet","already","yesterday","last night","ago"],1,"Already em afirmativa; yesterday pede past simple."],
["ing","Modals","You ___ smoke in the hospital. It's forbidden.",["don't have to","mustn't","should","may","would"],1,"Mustn't = proibido; don't have to = não precisa."],
["ing","Modals","You look tired. You ___ rest.",["should","mustn't","can to","may to","would to"],0,"Should = conselho."],
["ing","Questions","___ she like coffee?",["Do","Does","Is","Are","Has like"],1,"Does + sujeito + verbo base."],
["ing","Prepositions","The class starts ___ 7 o'clock ___ Monday ___ July.",["in/on/at","at/on/in","on/at/in","at/in/on","in/at/on"],1,"At hora, on dia, in mês."],
["ing","Prepositions","The book is ___ the table, next ___ the bag.",["in/to","on/to","at/of","under/of","on/of"],1,"On the table; next to."],
["ing","Frequency","She ___ arrives late. She is always on time.",["always","never","often","usually","sometimes"],1,"Never = nunca, coerente com always on time."],
["ing","Connectives","He studied hard, ___ he passed the exam.",["but","so","although","because of","however"],1,"So indica consequência."],
["ing","Passive voice","The school ___ in 1990.",["built","was built","builds","is build","building"],1,"Passiva no passado: was + particípio."],
["ing","Passive voice","English ___ in many countries.",["speaks","is spoken","speak","spoke yesterday","speaking"],1,"Is + spoken (particípio)."],
["ing","Dialogue","— Would you like some coffee? — ___", ["Yes, please.","Yes, I would like some coffee yesterday.","No, I doesn't.","I am coffee.","Thanks you is."],0,"Resposta natural a oferta educada."],
["ped","Tendências","A pedagogia libertadora/problematizadora está associada a:",["Saviani","Freire","Skinner","Comênio apenas","Taylor"],1,"Paulo Freire: diálogo e conscientização."],
["ped","Tendências","A pedagogia histórico-crítica é formulada por:",["Freire","Piaget","Saviani","Wallon","Ausubel"],2,"Dermeval Saviani."],
["ped","Teorias","Zona de desenvolvimento proximal é conceito de:",["Piaget","Vygotsky","Wallon","Skinner","Ausubel"],1,"Vygotsky: o que a criança faz com ajuda hoje, fará sozinha amanhã."],
["ped","Teorias","Aprendizagem significativa, ligando o novo ao que já se sabe, é de:",["Ausubel","Freire","Saviani","Comênio","Herbart"],0,"David Ausubel."],
["ped","Teorias","Estágios do desenvolvimento cognitivo são estudados por:",["Vygotsky","Piaget","Wallon","Freire","Libâneo"],1,"Piaget: sensório-motor, pré-operatório, operatório concreto e formal."],
["ped","BNCC","A BNCC define:",["O currículo completo de cada escola","Aprendizagens essenciais e competências para a educação básica","O salário docente","O calendário municipal","A merenda escolar"],1,"BNCC é referência de aprendizagens essenciais."],
["ped","BNCC","Quantas competências gerais tem a BNCC?",["5","7","10","12","3"],2,"São 10 competências gerais."],
["ped","PPP","O PPP deve ser construído:",["Só pela secretaria","Coletivamente pela comunidade escolar","Apenas pelo diretor","Por empresa externa","Sem os professores"],1,"Construção coletiva é essência do PPP."],
["ped","Avaliação","Avaliação formativa serve principalmente para:",["Classificar no fim do ano","Regular o ensino e a aprendizagem durante o processo","Punir alunos","Substituir o ensino","Selecionar os melhores"],1,"Formativa regula e dá feedback durante."],
["ped","Avaliação","Avaliação diagnóstica ocorre tipicamente:",["No início, para conhecer o ponto de partida","Só no vestibular","Após a formatura","Nunca","Apenas com nota"],0,"Diagnóstica levanta conhecimentos prévios."],
["ped","Avaliação","Avaliação somativa tem função predominante de:",["Feedback diário","Certificar/classificar ao final de um período","Planejar a primeira aula","Motivar sem nota","Diagnosticar"],1,"Somativa fecha período com juízo/certificação."],
["ped","Planejamento","Plano de aula deve articular:",["Objetivos, conteúdos, metodologia, recursos e avaliação","Só lista de conteúdos","Apenas datas","Somente provas","Nada, é improviso"],0,"Elementos articulados e coerentes."],
["ped","Currículo","A parte diversificada do currículo atende:",["Características regionais e locais","Somente ao ENEM","Apenas à rede privada","Ao ensino superior","A nada"],0,"Contexto local/regional."],
["ped","Inclusão","Educação inclusiva significa:",["Matricular sem apoios","Garantir acesso, participação e aprendizagem com acessibilidade e apoios","Separar alunos com deficiência","Reduzir conteúdo para todos","Excluir avaliações"],1,"Incluir é participar e aprender."],
["ped","AEE","Atendimento Educacional Especializado (AEE) é:",["Substituto da sala comum","Complementar/suplementar à escolarização na sala comum","Aula particular paga","Reforço para todos igual","Ensino domiciliar obrigatório"],1,"AEE complementa, não substitui a sala comum."],
["ped","Gestão sala","Mediação de conflitos na sala deve priorizar:",["Punição e medo","Escuta, combinados e reparação","Exclusão imediata","Silêncio absoluto","Competição"],1,"Abordagem restaurativa e dialógica."],
["ped","Gestão democrática","É instrumento de gestão democrática:",["Conselho escolar com participação da comunidade","Decisões secretas","Fim do grêmio","Diretor decide tudo sozinho","Sigilo de contas"],0,"Conselho escolar é instância participativa."],
["ped","Interdisciplinaridade","Interdisciplinaridade é:",["Juntar matérias sem integração","Integrar disciplinas em torno de temas/problemas","Eliminar disciplinas","Uma matéria só","Trabalho em grupo qualquer"],1,"Integração real de conceitos entre áreas."],
["ped","Metodologias","Aprendizagem baseada em problemas parte de:",["Memorização","Um problema desafiador que mobiliza investigação","Cópia do livro","Aula só expositiva","Prova surpresa"],1,"Problema como motor da aprendizagem."],
["ped","DCNs","As Diretrizes Curriculares Nacionais são normas que:",["Orientam organização curricular das etapas/modalidades","Definem salário","Substituem a LDB","Valem só para particulares","Criam concursos"],0,"DCNs orientam princípios e organização curricular."],
["ped","LDB","Valorização dos profissionais da educação, na LDB, inclui:",["Formação continuada e piso salarial profissional","Fim da carreira","Trabalho sem formação","Salário livre sem piso","Exclusão de concursos"],0,"Formação e piso fazem parte da valorização."],
["ped","Teorias","Para Wallon, no desenvolvimento infantil destaca-se a dimensão:",["Afetiva","Financeira","Militar","Tecnológica","Genética apenas"],0,"Wallon enfatiza afetividade e emoção."],
["ped","Tendências","Na tendência tradicional, o centro do processo é:",["O aluno","O professor e a transmissão de conteúdos","A tecnologia","A comunidade","O jogo"],1,"Tradicional: professor transmissor no centro."],
["ped","Tendências","Na Escola Nova, valoriza-se:",["Memorização mecânica","Experiência e atividade do aluno","Punição","Silêncio","Cópia"],1,"Aluno ativo e experiência."],
["ped","Tecnologias","Tecnologia digital na escola melhora a aprendizagem quando:",["Há projeto pedagógico, formação docente e uso intencional","Só se compram aparelhos","Substitui o professor","É usada sem objetivo","Proíbe interação"],0,"Intencionalidade + formação + infraestrutura."],
["ped","Currículo oculto","Currículo oculto refere-se a:",["Disciplina secreta","Aprendizagens e valores transmitidos no cotidiano escolar sem estar no plano oficial","Conteúdo proibido","Aula online","Prova escondida"],1,"Valores/práticas implícitas do cotidiano."],
["ped","Planejamento","Objetivo de aprendizagem bem formulado indica:",["O que o aluno deverá ser capaz de fazer","A página do livro","O humor do professor","A data da festa","Nada verificável"],0,"Objetivo descreve aprendizagem esperada do aluno."],
["ped","Diversidade","Atendimento à diversidade em sala implica:",["Tratar todos exatamente igual sem apoios","Reconhecer diferenças e oferecer caminhos/apoios variados","Separar por nota","Ignorar cultura do aluno","Padronizar tudo"],1,"Equidade: apoios conforme necessidades."],
["ped","Avaliação","Feedback eficaz ao aluno deve ser:",["Só nota sem comentário","Claro, específico e orientador de próximos passos","Humilhante","Tardio e vago","Comparativo entre colegas"],1,"Feedback orienta a melhoria."],
["ped","Gestão democrática","Autonomia escolar na gestão democrática abrange dimensões:",["Pedagógica, administrativa e financeira, nos termos da lei","Total independência da lei","Somente financeira","Nenhuma","Apenas esportiva"],0,"Autonomia progressiva nas três dimensões."],
];
// Flashcards: [frente, verso]
const FLASHCARDS=[
["Skimming × Scanning","Skimming = ideia geral. Scanning = informação específica."],
["Actually","Na verdade (não é 'atualmente' = currently)."],
["Parents × Relatives","Parents = pais. Relatives = parentes."],
["Library","Biblioteca (livraria = bookstore)."],
["Pretend","Fingir (pretender = intend)."],
["Mustn't × Don't have to","Mustn't = proibido. Don't have to = não precisa."],
["Since × For","Since + ponto (since 2020). For + duração (for 3 years)."],
["At / On / In (tempo)","At 7h, on Monday, in July."],
["Its × It's","Its = posse. It's = it is."],
["Much × Many","Much + incontável. Many + contável plural."],
["Good / Better / Best","Bom / melhor / o melhor."],
["Did + ?","Did you go? (verbo na base, sem passado)."],
["Present perfect","Have/has + particípio; sem yesterday/last."],
["Going to × Will","Going to = plano/evidência. Will = decisão na hora/promessa."],
["Although × Despite","Although + oração. Despite + substantivo/-ing."],
["Voz passiva","Be + particípio: was built, is spoken."],
["AVA","Interação + atividades + acompanhamento + feedback."],
["Gamificação","Elementos de jogo para engajar (não é o jogo inteiro)."],
["Letramento digital","Ler, avaliar e produzir criticamente no digital."],
["Híbrido","Presencial + online integrados e planejados."],
["REA","Recurso com licença aberta de reuso/adaptação."],
["LDB: educação básica","Infantil + fundamental + médio."],
["Obrigatória e gratuita","Dos 4 aos 17 anos."],
["ECA art. 53","Pleno desenvolvimento + cidadania + qualificação para o trabalho."],
["PNE do edital","Lei 15.388/2026 — 2026 a 2036."],
["LC 220/2025","Sistema Nacional de Educação e regime de colaboração."],
["Fundeb","Lei 14.113/2020 — educação básica pública."],
["Piso do magistério","Lei 11.738/2008."],
["LBI","Lei 13.146/2015 — inclusão e acessibilidade."],
["Lei 11.645/2008","História e cultura afro-brasileira E indígena."],
["Lei 14.945/2024","Ensino médio: formação geral básica e itinerários."],
["Lei 13.935/2019","Psicologia e Serviço Social na educação básica pública."],
["Freire","Pedagogia libertadora/problematizadora, diálogo."],
["Saviani","Pedagogia histórico-crítica."],
["Vygotsky","Interação social e zona de desenvolvimento proximal."],
["Piaget","Estágios e construção do conhecimento."],
["Ausubel","Aprendizagem significativa."],
["BNCC","Aprendizagens essenciais; 10 competências gerais."],
["PPP","Projeto Político-Pedagógico, construção coletiva."],
["Avaliação formativa","Durante o processo, para regular e dar feedback."],
["Avaliação somativa","Ao final, para classificar/certificar."],
["AEE","Complementa a sala comum, não substitui."],
["Gestão democrática","Participação da comunidade; conselho escolar."],
["Interdisciplinaridade","Integração entre disciplinas em torno de temas."],
["Do homework / Make a decision","Collocations clássicas de prova."],
["An hour / A university","Vale o som inicial, não a letra."],
["Never","Já é negativo: She never arrives late."],
["Would you like...?","Oferta educada; resposta: Yes, please."],
["He teaches","He/she/it + -s/-es no present simple."],
["Was sleeping when...","Past continuous interrompido pelo past simple."],
];

// ===== v1.1.0 — baseado em provas anteriores IGEDUC =====
// Ranking: [tema, incidência aprox., prioridade, disciplina p/ estudar, observação]
const RANKING=[
["Interpretação de texto em inglês (ideia central, detalhe, inferência)",95,"🔴 Máxima","ing","Aparece em TODAS as provas analisadas: poema/texto em Surubim 2023, texto longo IA/entrevista em 2025, questão em inglês em 2026."],
["Gramática aplicada em frase (julgar certo/errado)",90,"🔴 Máxima","ing","Formato clássico IGEDUC 2023: frase pronta, você julga. Treine no modo V/F."],
["BNCC — área de Linguagens e competências",85,"🔴 Máxima","ped","BNCC cai em Surubim (Linguagens, recursos tecnológicos) e é base dos Pedagógicos."],
["Teorias da aprendizagem: Piaget e Vygotsky",80,"🟠 Alta","ped","Assimilação/acomodação (Piaget) e mediação/ZDP (Vygotsky) cobrados nominalmente."],
["Tecnologia como meio (não fim) + escrita colaborativa/feedback",80,"🟠 Alta","tec","2025/2026: tecnologia para colaborar, feedback por critérios, acessibilidade."],
["Artigos (a/an/the/zero article) e preposições",75,"🟠 Alta","ing","Zero article e prepositions of movement em Pombos 2023; preposição em Surubim."],
["Conectivos (because/so, either/or, neither/nor)",75,"🟠 Alta","ing","Because x so e correlativos either/or, neither/nor já cobrados."],
["CLT / Communicative Approach e metodologias ativas",70,"🟡 Média-alta","ped","Abordagem comunicativa cobrada em Surubim; mediação didática em 2025."],
["Plurais irregulares e formação de palavras",65,"🟡 Média-alta","ing","Children/geese em Pombos 2023. Lista curta, ponto fácil."],
["Adjetivos gradáveis (very) e comparação",60,"🟡 Média","ing","Gradable adjectives com very em Pombos 2023."],
["Legislação educacional (LDB, ECA, inclusão)",60,"🟡 Média","leg","Não dominou nas provas antigas, mas são 10 questões do edital atual — não ignore."],
["Avaliação formativa e feedback por critérios",60,"🟡 Média","ped","Teotônio Vilela 2026 cobrou feedback com critérios claros."]
];
// V/F estilo IGEDUC 2023: [tema, afirmação, éVerdadeiro, comentário]
const VF=[
["Artigos","'She is a teacher.' está correto.",true,"Profissão usa a/an: a teacher."],
["Artigos","'I go to the school every day' (como aluno) está correto.",false,"Como aluno: go to school (zero article). The school = prédio/visita."],
["Artigos","'He plays the piano well.' está correto.",true,"Instrumento musical usa the."],
["Artigos","'Water is important for life.' está correto.",true,"Incontável em sentido geral: sem artigo."],
["Artigos","'She is an honest person.' está correto.",true,"Honest começa com som de vogal: an."],
["Preposições","'The cat is under the table.' está correto.",true,"Under = embaixo."],
["Preposições","'She arrived to school late.' está correto.",false,"Arrive at/in, nunca arrive to."],
["Preposições","'He walked into the room.' está correto.",true,"Into = movimento para dentro."],
["Preposições","'The book is between the two notebooks.' está correto.",true,"Between = entre dois."],
["Preposições","'Class starts on Monday at 8 o'clock.' está correto.",true,"On + dia, at + hora."],
["Conectivos","'I stayed home because I was sick.' está correto.",true,"Because introduz a causa."],
["Conectivos","'I was sick, so I stayed home.' está correto.",true,"So introduz a consequência."],
["Conectivos","'Either you study or you fail.' está correto.",true,"Either...or = ou...ou."],
["Conectivos","'Neither Ana nor Maria came.' está correto.",true,"Neither...nor = nem...nem."],
["Conectivos","'Although it rained, but we went out.' está correto.",false,"Although e but não se usam juntos."],
["Plurais","O plural de child é children.",true,"Plural irregular clássico."],
["Plurais","O plural de goose é gooses.",false,"É geese."],
["Plurais","O plural de man é men.",true,"Irregular: man→men, woman→women."],
["Plurais","O plural de tooth é tooths.",false,"É teeth."],
["Plurais","O plural de information é informations.",false,"Information é incontável: sem plural."],
["Adjetivos","'Very beautiful' está correto porque beautiful é gradável.",true,"Adjetivos gradáveis aceitam very."],
["Adjetivos","'Very perfect' é a forma mais adequada em prova.",false,"Perfect é absoluto/não-gradável: não combina bem com very."],
["Adjetivos","'More tall than' é o comparativo de tall.",false,"Tall é curto: taller than."],
["Adjetivos","'The most intelligent' é superlativo correto.",true,"Adjetivo longo: the most + adjetivo."],
["Tempos verbais","'She doesn't likes coffee.' está correto.",false,"Com doesn't, verbo sem s: doesn't like."],
["Tempos verbais","'They are playing now.' está correto.",true,"Present continuous: are + -ing."],
["Tempos verbais","'I have seen him yesterday.' está correto.",false,"Yesterday pede past simple: I saw him yesterday."],
["Tempos verbais","'We were studying when he called.' está correto.",true,"Past continuous + past simple: ação em curso interrompida."],
["Tempos verbais","'Look at the clouds! It is going to rain.' está correto.",true,"Going to = previsão com evidência."],
["Modais","'You must to study.' está correto.",false,"Modal sem to: must study."],
["Modais","'Can you help me?' está correto.",true,"Can = pedido/capacidade."],
["Modais","'She should rest.' está correto.",true,"Should = conselho."],
["Voz passiva","'The house was built in 1990.' está correto.",true,"Passiva no passado: was + particípio."],
["Voz passiva","'English is speak here.' está correto.",false,"É is spoken."],
["Pronomes","'This book is mine.' está correto.",true,"Mine = possessivo absoluto."],
["Pronomes","'Me and him is friends.' está correto.",false,"He and I are friends."],
["BNCC","Na BNCC, Língua Inglesa está na área de Linguagens.",true,"Linguagens e suas Tecnologias."],
["Piaget","Para Piaget, acomodação é modificar esquemas diante de nova experiência.",true,"Assimilação encaixa; acomodação ajusta o esquema."],
["Vygotsky","A ZDP é a distância entre o que a criança faz sozinha e com ajuda.",true,"Zona de Desenvolvimento Proximal."],
["CLT","Na abordagem comunicativa, o foco é usar a língua para comunicar.",true,"Communicative Language Teaching: comunicação real acima de regra isolada."]
];
// +30 questões estilo 2025/2026 nos temas que mais caem
QUESTOES.push(
["ing","Interpretação","Read: 'Maria studies English every day because she wants to travel.' Why does Maria study English?",["To teach","To travel","To work","To sing","To read"],1,"Because introduz o motivo: to travel."],
["ing","Interpretação","'The library is quiet. Students read and study there.' The main idea is that the library is a place for:",["Sports","Study","Music","Cooking","Shopping"],1,"Ideia central: lugar de estudo."],
["ing","Interpretação","'Tom was tired, so he went to bed early.' Tom went to bed early because he was:",["Hungry","Happy","Tired","Sick","Busy"],2,"So = consequência; causa: tired."],
["ing","Artigos","Choose: '___ Amazon is a big river.'",["A","An","The","Zero article","One"],2,"Rios usam the: the Amazon."],
["ing","Artigos","'She is ___ best student in class.'",["a","an","the","zero","some"],2,"Superlativo usa the."],
["ing","Artigos","'I need ___ information.'",["a","an","the","zero article","many"],3,"Information incontável, sentido geral: sem artigo."],
["ing","Preposições","'The dog ran ___ the street.' (atravessou)",["across","under","between","behind","at"],0,"Across = atravessando."],
["ing","Preposições","'She was born ___ 2010.'",["at","on","in","to","by"],2,"In + ano."],
["ing","Preposições","'He is good ___ English.'",["in","on","at","for","with"],2,"Good at = bom em."],
["ing","Conectivos","'___ Ana ___ Pedro speaks English.' (nenhum dos dois)",["Either/or","Neither/nor","Both/and","Because/so","Although/but"],1,"Neither...nor = nem...nem."],
["ing","Conectivos","'It was raining; ___, we stayed home.'",["because","so","although","but","or"],1,"Consequência: so/therefore."],
["ing","Plurais","Plural of 'woman' and 'foot':",["womans/foots","women/feet","womans/feet","women/foots","woman/feet"],1,"Irregulares: women, feet."],
["ing","Adjetivos","'This exercise is ___ than that one.' (easy)",["more easy","easier","easiest","most easy","easyer"],1,"Easy→easier."],
["ing","Adjetivos","Which is gradable (aceita very)?",["perfect","dead","beautiful","unique","impossible"],2,"Beautiful é gradável: very beautiful."],
["ing","Tempos verbais","'She ___ to school by bus every day.'",["go","goes","going","gone","is go"],1,"Present simple, 3ª pessoa: goes."],
["ing","Tempos verbais","'I ___ my homework already.'",["did","have done","do","doing","does"],1,"Already pede present perfect: have done."],
["ing","Modais","'You ___ smoke here. It's prohibited.'",["can","mustn't","should","may","will"],1,"Proibição: mustn't."],
["ing","Voz passiva","Passiva de 'They built the school':",["The school built","The school was built","The school is build","Built the school","The school builds"],1,"Was + particípio."],
["ped","BNCC","Na BNCC, o componente Língua Inglesa pertence à área de:",["Matemática","Ciências da Natureza","Linguagens","Ciências Humanas","Ensino Religioso"],2,"Área de Linguagens e suas Tecnologias."],
["ped","BNCC","A competência geral da BNCC ligada ao uso crítico de tecnologias é:",["Cultura digital","Repertório cultural","Trabalho e projeto de vida","Argumentação","Autoconhecimento"],0,"Cultura digital é competência geral."],
["ped","Piaget","Encaixar nova informação num esquema já existente é:",["Acomodação","Assimilação","Equilibração","Mediação","ZDP"],1,"Assimilação encaixa; acomodação modifica."],
["ped","Vygotsky","O conceito de mediação em Vygotsky significa que a aprendizagem ocorre:",["Sozinha, sem ajuda","Por meio da interação social e da linguagem","Apenas por memorização","Sem cultura","Só na maturação biológica"],1,"Aprendizagem mediada socialmente."],
["ped","CLT","Na abordagem comunicativa (CLT), o erro do aluno deve ser:",["Punido sempre","Ignorado para sempre","Tratado como parte do processo de comunicação","Corrigido interrompendo toda fala","Evitar qualquer fala"],2,"Erro faz parte; foco na comunicação."],
["ped","Avaliação","Feedback formativo de qualidade é aquele que:",["Só dá a nota","Aponta critérios, acertos e próximos passos","Compara alunos","É genérico: 'muito bem'","Chega meses depois"],1,"Feedback por critérios orienta a melhoria."],
["tec","Tecnologia","Tecnologia na educação deve ser vista principalmente como:",["Fim em si mesma","Meio para aprender","Substituta do professor","Entretenimento apenas","Proibida"],1,"Tecnologia é meio, não fim."],
["tec","Escrita colaborativa","Escrita colaborativa com tecnologia favorece:",["Cópia sem pensar","Construção conjunta, revisão e feedback entre pares","Isolamento","Plágio","Menos leitura"],1,"Colaborar, revisar e dar feedback."],
["tec","Acessibilidade","Recurso de acessibilidade digital em material de aula:",["Texto sem contraste","Legendas e descrição de imagens","Fonte minúscula","Só áudio sem texto","PDF imagem sem leitura"],1,"Legendas/descrição ampliam acesso."],
["tec","Gamificação","Gamificação é usar:",["Só videogame","Elementos de jogos (pontos, desafios, feedback)","Castigos","Provas surpresa","Cópia do quadro"],1,"Elementos de jogo em contexto de aula."],
["leg","LDB","A LDB é a Lei nº:",["8.069/1990","9.394/1996","13.146/2015","11.738/2008","14.113/2020"],1,"LDB 9.394/1996."],
["leg","Inclusão","A Lei Brasileira de Inclusão é a Lei nº:",["9.394/1996","8.069/1990","13.146/2015","11.645/2008","13.935/2019"],2,"LBI 13.146/2015."]
);

// Questões difíceis nível IGEDUC v1.3.0: [disciplina, tema, enunciado, alternativas, correta, comentário]
const QUESTOES_DIFICEIS=[
 [
  "tec",
  "AVA — caso prático",
  "Uma professora posta PDFs no AVA, mas não abre fórum, não dá feedback e só lança a nota no fim do bimestre. Segundo o uso pedagógico do AVA, o problema central é:",
  [
   "O AVA ser usado como repositório, sem interação nem acompanhamento",
   "O PDF ser um formato proibido na educação",
   "A nota ser lançada no fim do bimestre",
   "Os alunos acessarem pelo celular",
   "Faltar um jogo na plataforma"
  ],
  0,
  "AVA exige interação, atividades, acompanhamento e feedback. Só guardar arquivo é uso pobre, pegadinha clássica da banca."
 ],
 [
  "tec",
  "Aprendizagem híbrida",
  "Analise: I) Sala invertida integra estudo prévio online e prática presencial. II) Rotação por estações pode incluir estação digital com objetivo definido. III) Híbrido é qualquer aula presencial seguida de lição no celular, sem relação entre elas. Está correto o que se afirma em:",
  [
   "I, apenas",
   "I e II, apenas",
   "II e III, apenas",
   "I e III, apenas",
   "I, II e III"
  ],
  1,
  "III é falsa: híbrido exige integração intencional entre online e presencial."
 ],
 [
  "tec",
  "Competência digital BNCC",
  "Na BNCC, a competência geral de cultura digital espera que o aluno, EXCETO:",
  [
   "Compreenda e use tecnologias de forma crítica e ética",
   "Produza e compartilhe conteúdos com responsabilidade",
   "Apenas opere aparelhos, sem refletir sobre o uso",
   "Resolva problemas usando recursos digitais",
   "Participe da cultura digital de modo consciente"
  ],
  2,
  "Competência digital não é só 'saber mexer': inclui criticidade, ética, produção e segurança."
 ],
 [
  "tec",
  "Gamificação",
  "Um professor cria ranking público permanente com os piores alunos expostos e pontos retirados por erro. A prática é inadequada porque gamificação bem aplicada deve:",
  [
   "Usar só videogames comerciais",
   "Premiar apenas o primeiro colocado",
   "Substituir toda avaliação",
   "Priorizar desafios, feedback e motivação sem humilhar",
   "Eliminar regras e objetivos"
  ],
  3,
  "Elementos de jogo devem engajar com feedback e progressão; exposição humilhante contraria o objetivo pedagógico."
 ],
 [
  "tec",
  "Segurança digital",
  "Ao pedir que alunos publiquem vídeos em rede social aberta com nome completo, escola e rotina, o professor viola principalmente:",
  [
   "A aprendizagem híbrida",
   "A inclusão digital",
   "O letramento digital",
   "A gamificação",
   "A segurança e a privacidade dos estudantes"
  ],
  4,
  "Expor dados pessoais e rotina de menores é risco de segurança/privacidade. Prefira ambiente fechado e consentimento."
 ],
 [
  "tec",
  "Inclusão digital",
  "Uma escola compra tablets, mas não tem internet estável, formação docente nem acessibilidade nos materiais. É correto afirmar que:",
  [
   "Equipamento sozinho não garante inclusão: faltam acesso, formação e acessibilidade",
   "A inclusão digital está garantida pelos aparelhos",
   "Basta proibir o celular dos alunos",
   "Formação docente é dispensável",
   "Acessibilidade só importa no ensino superior"
  ],
  0,
  "Inclusão digital = acesso + competência + acessibilidade + uso pedagógico. Aparelho isolado não basta."
 ],
 [
  "tec",
  "Metodologias ativas",
  "Numa aula de inglês, alunos gravam um podcast em duplas, recebem feedback dos colegas por critérios e regravam. O desenho corresponde a:",
  [
   "Transmissão tradicional com tecnologia decorativa",
   "Metodologia ativa com produção, colaboração e feedback",
   "Avaliação somativa apenas",
   "EAD sem tutoria",
   "Memorização mecânica"
  ],
  1,
  "Aluno produz, colabora, recebe feedback e revisa: protagonismo com tecnologia como meio."
 ],
 [
  "tec",
  "Letramento digital",
  "Ler um meme, identificar ironia, checar a fonte de uma notícia e produzir um texto multimodal são práticas de:",
  [
   "Alfabetização apenas",
   "Digitação rápida",
   "Letramento digital",
   "Gamificação",
   "Educação bancária"
  ],
  2,
  "Letramento digital envolve ler, interpretar criticamente e produzir nas linguagens digitais."
 ],
 [
  "tec",
  "EAD",
  "Sobre a EAD na educação básica, é correto afirmar que ela:",
  [
   "Dispensa qualquer acompanhamento docente",
   "Não pode usar AVA",
   "É idêntica a mandar lição por aplicativo de mensagem",
   "Exige tutoria, interação e planejamento, com regras próprias na legislação",
   "Elimina a necessidade de avaliação"
  ],
  3,
  "EAD é modalidade planejada, com tutoria/interação e normas; não é improviso por mensagem."
 ],
 [
  "tec",
  "Recursos educacionais digitais",
  "Um vídeo com legendas, audiodescrição, contraste adequado e linguagem clara atende melhor a:",
  [
   "Ensino tradicional",
   "Exclusão de alunos com deficiência",
   "Uso decorativo da tecnologia",
   "Avaliação classificatória",
   "Acessibilidade e desenho universal para aprendizagem"
  ],
  4,
  "Legendas, audiodescrição e contraste ampliam acesso para todos."
 ],
 [
  "leg",
  "LDB — princípios",
  "Segundo a LDB (Lei 9.394/1996), o ensino será ministrado com base em princípios como, EXCETO:",
  [
   "Seleção dos alunos por renda familiar",
   "Liberdade de aprender e ensinar",
   "Gestão democrática do ensino público",
   "Valorização do profissional da educação escolar",
   "Igualdade de condições para acesso e permanência"
  ],
  0,
  "Art. 3º da LDB: igualdade, liberdade, pluralismo, gratuidade pública, valorização docente e gestão democrática. Seleção por renda fere a igualdade."
 ],
 [
  "leg",
  "LDB — deveres",
  "Pela LDB, é incumbência dos estabelecimentos de ensino:",
  [
   "Definir sozinhos a política nacional de educação",
   "Elaborar e executar sua proposta pedagógica",
   "Cobrar mensalidade na rede pública",
   "Dispensar o calendário escolar",
   "Contratar sem concurso em qualquer caso"
  ],
  1,
  "Art. 12 da LDB: a escola elabora/executa sua proposta pedagógica, administra pessoal/recursos e cumpre dias letivos."
 ],
 [
  "leg",
  "ECA — educação",
  "Conforme o ECA (Lei 8.069/1990), a criança e o adolescente têm direito à educação visando, entre outros:",
  [
   "Apenas à memorização de conteúdos",
   "Somente ao ingresso no mercado aos 12 anos",
   "Ao pleno desenvolvimento, preparo para a cidadania e qualificação para o trabalho",
   "À exclusão em caso de deficiência",
   "Ao ensino sem acesso à escola pública"
  ],
  2,
  "Art. 53 do ECA: pleno desenvolvimento, cidadania e qualificação para o trabalho; igualdade de acesso/permanência."
 ],
 [
  "leg",
  "LBI — inclusão",
  "Pela Lei Brasileira de Inclusão (13.146/2015), a educação de pessoa com deficiência deve ocorrer:",
  [
   "Preferencialmente em escola especial separada",
   "Apenas em casa",
   "Sem adaptações, para tratar todos igual",
   "Em sistema educacional inclusivo, com acessibilidade e apoios necessários",
   "Sem profissional de apoio em nenhuma hipótese"
  ],
  3,
  "LBI: sistema inclusivo em todos os níveis, com acessibilidade, adaptações razoáveis e apoios."
 ],
 [
  "leg",
  "Lei 11.645/2008",
  "A Lei 11.645/2008 tornou obrigatório no currículo oficial:",
  [
   "O latim no ensino médio",
   "O ensino religioso confessional",
   "A língua espanhola em todas as séries",
   "A robótica na educação infantil",
   "O ensino de história e cultura afro-brasileira e indígena"
  ],
  4,
  "11.645/2008: história e cultura afro-brasileira e indígena no currículo."
 ],
 [
  "leg",
  "Fundeb",
  "Sobre o Fundeb (Lei 14.113/2020), é correto afirmar que ele:",
  [
   "É fundo de manutenção e desenvolvimento da educação básica e valorização dos profissionais",
   "Financia apenas universidades privadas",
   "Substitui o salário dos professores por bônus",
   "Vale só para capitais",
   "Não tem relação com remuneração docente"
  ],
  0,
  "Fundeb financia a educação básica pública e a valorização dos profissionais da educação."
 ],
 [
  "leg",
  "Piso do magistério",
  "A Lei 11.738/2008 trata:",
  [
   "Do Bolsa Família",
   "Do piso salarial profissional nacional do magistério público da educação básica",
   "Do transporte escolar rural",
   "Da merenda escolar",
   "Do ensino superior privado"
  ],
  1,
  "11.738/2008 = piso nacional do magistério da educação básica pública."
 ],
 [
  "leg",
  "Lei 13.935/2019",
  "A Lei 13.935/2019 dispõe sobre a prestação de serviços de quais profissionais nas redes públicas de educação básica?",
  [
   "Engenharia e Arquitetura",
   "Medicina e Odontologia",
   "Psicologia e Serviço Social",
   "Direito e Contabilidade",
   "Fisioterapia e Nutrição"
  ],
  2,
  "13.935/2019: psicólogos e assistentes sociais nas redes públicas de educação básica."
 ],
 [
  "leg",
  "Ensino Médio — Lei 14.945/2024",
  "A Lei 14.945/2024, que alterou a LDB quanto ao Ensino Médio, é conhecida por:",
  [
   "Extinguir o Ensino Médio",
   "Acabar com a BNCC",
   "Tornar o inglês proibido",
   "Redefinir a organização do Ensino Médio, com formação geral básica e itinerários formativos",
   "Reduzir a educação básica a 5 anos"
  ],
  3,
  "14.945/2024 reorganizou o Ensino Médio: FGB ampliada e itinerários formativos."
 ],
 [
  "leg",
  "Gestão democrática",
  "Analise: I) Conselho escolar e grêmio estudantil fortalecem a gestão democrática. II) PPP construído só pela direção, sem comunidade, expressa gestão democrática plena. III) Autonomia escolar é absoluta, acima da lei. Está correto apenas:",
  [
   "II e III",
   "II",
   "III",
   "I e II",
   "I"
  ],
  4,
  "Gestão democrática pede participação; PPP é coletivo e autonomia se exerce nos termos da lei."
 ],
 [
  "ing",
  "Reading — inference",
  "Read: 'Maria had studied all week, yet when the test began, her hands shook. She took a deep breath and started with the easiest question.' It can be inferred that Maria:",
  [
   "Was nervous despite being prepared",
   "Had not studied at all",
   "Found the test too easy",
   "Decided not to take the test",
   "Finished before everyone"
  ],
  0,
  "'Yet' opõe preparo e nervosismo: mãos tremendo = anxious, mesmo preparada."
 ],
 [
  "ing",
  "Reading — main idea",
  "Read: 'Libraries today lend more than books. They offer computers, courses, meeting rooms and help with job searches.' The main idea is that libraries:",
  [
   "Only lend books",
   "Have expanded their services beyond books",
   "Are closing in many cities",
   "Charge for every service",
   "Replaced schools"
  ],
  1,
  "Ideia central: bibliotecas ampliaram serviços além dos livros."
 ],
 [
  "ing",
  "Present perfect × past simple",
  "Choose the correct sentence (present perfect × past simple):",
  [
   "I have seen him yesterday.",
   "I have saw him yesterday.",
   "I saw him yesterday and I have not seen him since.",
   "I did not saw him yesterday.",
   "I seen him yesterday already."
  ],
  2,
  "Yesterday pede past simple (saw); 'since' pede present perfect (have not seen)."
 ],
 [
  "ing",
  "Passive voice",
  "'The students wrote the essays in class.' In the passive voice:",
  [
   "The essays are wrote in class.",
   "The essays have wrote in class.",
   "The essays was written in class.",
   "The essays were written in class by the students.",
   "The essays written in class yesterday by students are."
  ],
  3,
  "Passiva no passado: were + particípio (written)."
 ],
 [
  "ing",
  "Connectives",
  "'_____ it was raining heavily, the match continued.' The best connective is:",
  [
   "Because",
   "Unless",
   "So",
   "Therefore",
   "Although"
  ],
  4,
  "Contraste: embora chovesse forte, o jogo continuou = although."
 ],
 [
  "ing",
  "Modal verbs",
  "'You _____ smoke inside the school. It is forbidden.' The correct modal is:",
  [
   "mustn't",
   "don't have to",
   "might",
   "should",
   "can"
  ],
  0,
  "Proibição = mustn't. Don't have to = não precisa (sem proibição). Pegadinha clássica."
 ],
 [
  "ing",
  "Comparatives",
  "Choose the correct sentence (comparative):",
  [
   "This exercise is more easier than the last.",
   "This exercise is easier than the last one.",
   "This exercise is the most easy of all.",
   "This exercise is easyer than the last.",
   "This exercise is more easy that the last."
  ],
  1,
  "Easy → easier than. Sem 'more' junto e com than."
 ],
 [
  "ing",
  "Articles / countable",
  "Choose the correct sentence (uncountable noun):",
  [
   "She gave me an advice yesterday.",
   "She gave me many advices yesterday.",
   "She gave me some advice yesterday.",
   "She gave me a advices yesterday.",
   "She gave me advices yesterday."
  ],
  2,
  "Advice é incontável: some advice, sem a/an nem plural."
 ],
 [
  "ing",
  "False cognates",
  "In 'He actually lives in Arcoverde', 'actually' means:",
  [
   "Atualmente",
   "Ativamente",
   "Eventualmente",
   "Na verdade / de fato",
   "Geralmente"
  ],
  3,
  "Actually = na verdade. Atualmente = currently."
 ],
 [
  "ing",
  "Question formation",
  "Choose the correct question:",
  [
   "Where does she works?",
   "Where does she working?",
   "Where she does work?",
   "Where do she work?",
   "Where does she work?"
  ],
  4,
  "Does + sujeito + verbo na forma base: does she work."
 ],
 [
  "ped",
  "Piaget × Vygotsky",
  "Um professor propõe tarefa que o aluno ainda não faz sozinho, mas realiza com ajuda de um colega mais experiente. O conceito vygotskiano envolvido é:",
  [
   "Zona de desenvolvimento proximal",
   "Assimilação",
   "Estágio sensório-motor",
   "Equilibração",
   "Maturação biológica"
  ],
  0,
  "ZDP: distância entre o que faz sozinho e com mediação de outro mais experiente."
 ],
 [
  "ped",
  "Piaget",
  "Para Piaget, quando a criança modifica seus esquemas para compreender uma experiência nova, ocorre:",
  [
   "Imitação diferida apenas",
   "Acomodação",
   "Condicionamento operante",
   "Reforço negativo",
   "Zona proximal"
  ],
  1,
  "Assimilação encaixa no esquema; acomodação modifica o esquema."
 ],
 [
  "ped",
  "BNCC — inglês",
  "Na BNCC, o ensino de Língua Inglesa na educação básica tem como foco:",
  [
   "Apenas gramática normativa isolada",
   "Formação de tradutores profissionais",
   "Inglês como língua franca, para comunicação e interculturalidade",
   "Somente leitura de clássicos britânicos",
   "Memorização de listas de verbos"
  ],
  2,
  "BNCC: inglês como língua franca, uso social, interculturalidade e multiletramentos."
 ],
 [
  "ped",
  "Avaliação formativa",
  "Analise: I) Avaliação formativa ocorre durante o processo e orienta ajustes. II) Nota final sem feedback é o modelo formativo ideal. III) Autoavaliação pode integrar a avaliação formativa. Está correto:",
  [
   "I, apenas",
   "II e III, apenas",
   "II, apenas",
   "I e III, apenas",
   "I, II e III"
  ],
  3,
  "Formativa é processual, com feedback e participação do aluno; nota sem retorno é somativa/classificatória."
 ],
 [
  "ped",
  "PPP",
  "O Projeto Político-Pedagógico deve ser:",
  [
   "Documento da direção, guardado na secretaria",
   "Sigiloso para a comunidade",
   "Cópia do PPP de outra escola",
   "Apenas o calendário de provas",
   "Construção coletiva que expressa identidade, objetivos e ações da escola"
  ],
  4,
  "PPP é coletivo, orienta a prática e expressa a identidade da escola."
 ],
 [
  "ped",
  "Tendências pedagógicas",
  "Na pedagogia crítico-social dos conteúdos (Saviani), a escola deve:",
  [
   "Garantir acesso aos conhecimentos sistematizados, articulados à prática social",
   "Ignorar os conteúdos clássicos",
   "Centrar tudo no espontaneísmo do aluno",
   "Substituir conteúdo por entretenimento",
   "Manter neutralidade absoluta"
  ],
  0,
  "Saviani: conteúdos clássicos como instrumento de compreensão/transformação social."
 ],
 [
  "ped",
  "Inclusão",
  "Um aluno com deficiência visual recebe material ampliado, descrição das imagens e tempo adicional previsto. Isso exemplifica:",
  [
   "Privilégio indevido",
   "Adaptação de acesso e equidade",
   "Segregação",
   "Avaliação facilitada sem critério",
   "Exclusão velada"
  ],
  1,
  "Equidade: apoios/adaptações para acesso ao mesmo currículo."
 ],
 [
  "ped",
  "Planejamento",
  "Um objetivo bem formulado, EXCETO:",
  [
   "Descreve o que o aluno será capaz de fazer",
   "Permite verificar a aprendizagem",
   "Descreve apenas a atividade do professor, sem aprendizagem esperada",
   "Usa verbos observáveis",
   "Relaciona-se ao conteúdo e à avaliação"
  ],
  2,
  "Objetivo foca na aprendizagem do aluno, não só no que o professor fará."
 ],
 [
  "ped",
  "Gestão de sala / mediação",
  "Diante de conflito entre alunos, a mediação pedagógica mais adequada é:",
  [
   "Punir sem ouvir as partes",
   "Expor os alunos diante da turma",
   "Ignorar sempre",
   "Ouvir, dialogar, combinar regras e reparar danos",
   "Expulsar na primeira ocorrência"
  ],
  3,
  "Mediação: escuta, diálogo, acordos e reparação — não só punição."
 ],
 [
  "ped",
  "Currículo e interdisciplinaridade",
  "Um projeto em que inglês, geografia e artes produzem um guia turístico bilíngue da cidade exemplifica:",
  [
   "Fragmentação disciplinar",
   "Ensino tradicional transmissivo",
   "Currículo oculto apenas",
   "Avaliação somativa",
   "Interdisciplinaridade com produto significativo"
  ],
  4,
  "Disciplinas integradas em torno de um problema/produto real = interdisciplinaridade."
 ]
];
