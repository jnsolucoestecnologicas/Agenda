/* g = grupo, q = equipamento, p = passos, x = erro comum, i = imagem, f = número de fases, m = músculos principais, n = secundários, a = aviso sobre a imagem */
window.MUS = {"pectoralis_major": "Peitoral", "anterior_deltoid": "Ombro, parte da frente", "lateral_deltoid": "Ombro, lateral", "posterior_deltoid": "Ombro, parte de trás", "latissimus_dorsi": "Costas (dorsal)", "trapezius": "Trapézio", "rhomboids": "Meio das costas", "erector_spinae": "Lombar", "biceps_brachii": "Bíceps", "brachialis": "Lateral do braço", "brachioradialis": "Antebraço, parte de cima", "forearm_flexors": "Antebraço", "forearm_extensors": "Antebraço, parte de trás", "triceps_brachii": "Tríceps", "rectus_abdominis": "Abdômen", "obliques": "Lateral do abdômen", "transverse_abdominis": "Abdômen profundo", "quadriceps": "Quadríceps (frente da coxa)", "hamstrings": "Posterior da coxa", "gluteus_maximus": "Glúteos", "gluteus_medius": "Lateral do glúteo", "adductors": "Parte interna da coxa", "abductors": "Parte externa do quadril", "gastrocnemius": "Panturrilha", "soleus": "Panturrilha, parte baixa", "tibialis_anterior": "Canela", "hip_flexors": "Flexores do quadril", "infraspinatus_teres_minor": "Parte de trás do ombro", "serratus_anterior": "Serrátil"};
window.EXS = {
 "Supino reto com barra": {
 "g": "Peito",
 "q": "Barra",
 "p": [
 "Deite com os olhos sob a barra, pés firmes no chão e escápulas juntas e para baixo.",
 "Desça a barra até a linha do mamilo, com os cotovelos a uns 45° do tronco.",
 "Empurre até estender os braços, sem tirar as escápulas do banco."
],
 "x": "Quicar a barra no peito ou abrir os cotovelos em 90°.",
 "i": "bench-press",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Supino reto com halteres": {
 "g": "Peito",
 "q": "Halteres",
 "p": [
 "Deite com os halteres acima do peito, braços estendidos e escápulas juntas.",
 "Desça os halteres ao lado do peito até sentir alongar, punhos retos.",
 "Empurre para cima aproximando os halteres, sem bater um no outro."
],
 "x": "Descer além do que o ombro aceita sem dor.",
 "i": "db-bench-press-i",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Supino inclinado com barra": {
 "g": "Peito",
 "q": "Barra",
 "p": [
 "Ajuste o banco entre 30° e 45° e apoie bem as costas e os pés.",
 "Desça a barra até a parte alta do peito, logo abaixo da clavícula.",
 "Empurre em linha reta até estender os braços."
],
 "x": "Inclinar demais o banco, o que passa o esforço para o ombro.",
 "i": "incline-bench-press",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Supino inclinado com halteres": {
 "g": "Peito",
 "q": "Halteres",
 "p": [
 "Banco entre 30° e 45°, halteres na altura dos ombros e peito aberto.",
 "Desça os halteres ao lado da parte alta do peito, com controle.",
 "Suba até estender os braços, levando os halteres um em direção ao outro."
],
 "x": "Arquear a lombar para ajudar na subida.",
 "i": "incline-db-press",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Supino declinado": {
 "g": "Peito",
 "q": "Barra",
 "p": [
 "Prenda os pés no apoio e deite com os olhos sob a barra.",
 "Desça a barra até a parte baixa do peito.",
 "Empurre até estender os braços e mantenha a barra estável."
],
 "x": "Treinar pesado sem alguém por perto para ajudar.",
 "i": "decline-bench-press-barbell-i",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Supino máquina": {
 "g": "Peito",
 "q": "Máquina",
 "p": [
 "Ajuste o banco para as pegadas ficarem na altura do meio do peito.",
 "Parta com os cotovelos dobrados e as costas coladas no encosto.",
 "Empurre até quase estender os braços e volte devagar."
],
 "x": "Tirar os ombros do encosto no fim do movimento.",
 "i": "chest-press-machine",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "triceps_brachii"
]
},
 "Crucifixo com halteres": {
 "g": "Peito",
 "q": "Halteres",
 "p": [
 "Deite com os halteres acima do peito, palmas frente a frente e cotovelos levemente dobrados.",
 "Abra os braços em arco até sentir o peito alongar.",
 "Feche pelo mesmo arco, como se abraçasse uma árvore."
],
 "x": "Esticar os cotovelos ou usar carga que tira o controle.",
 "i": "db-fly",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid"
]
},
 "Crucifixo inclinado": {
 "g": "Peito",
 "q": "Halteres",
 "p": [
 "Banco a 30°, halteres abertos ao lado do peito e cotovelos levemente dobrados.",
 "Feche os braços em arco até os halteres ficarem acima do peito.",
 "Abra de novo devagar, mantendo o mesmo ângulo do cotovelo."
],
 "x": "Transformar em supino, dobrando demais os cotovelos.",
 "i": "incline-dumbbell-fly",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "biceps_brachii"
]
},
 "Crossover na polia": {
 "g": "Peito",
 "q": "Polia",
 "p": [
 "Fique no meio das polias altas, um pé à frente e tronco levemente inclinado.",
 "Parta com os braços abertos e os cotovelos levemente dobrados.",
 "Junte as mãos à frente do quadril, aperte o peito por um instante e volte."
],
 "x": "Balançar o tronco para puxar o cabo.",
 "i": "cable-fly",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid"
]
},
 "Voador (peck deck)": {
 "g": "Peito",
 "q": "Máquina",
 "p": [
 "Ajuste o banco para os braços ficarem na altura do peito e cole as costas no encosto.",
 "Parta com os braços abertos, sem forçar o ombro para trás.",
 "Feche os braços à frente do peito, segure um instante e volte devagar."
],
 "x": "Soltar o peso na volta.",
 "i": "pec-deck",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid",
 "serratus_anterior"
]
},
 "Flexão de braço": {
 "g": "Peito",
 "q": "Peso do corpo",
 "p": [
 "Mãos um pouco além da largura dos ombros e corpo reto da cabeça aos pés.",
 "Desça até o peito chegar perto do chão, com abdômen e glúteos firmes.",
 "Empurre o chão até estender os braços."
],
 "x": "Deixar o quadril cair. Se precisar, apoie os joelhos.",
 "i": "push-up-i",
 "f": 2,
 "m": [
 "pectoralis_major",
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid"
]
},
 "Paralelas": {
 "g": "Peito",
 "q": "Peso do corpo",
 "p": [
 "Segure as barras com os braços estendidos e incline um pouco o tronco à frente.",
 "Desça dobrando os cotovelos até cerca de 90°.",
 "Empurre até subir por completo, sem balançar as pernas."
],
 "x": "Descer demais se sentir incômodo no ombro.",
 "i": "dips",
 "f": 2,
 "m": [
 "pectoralis_major",
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid"
]
},
 "Crossover no cabo baixo": {
 "g": "Peito",
 "q": "Polia",
 "p": [
 "Fique no meio das polias baixas, um pé à frente e braços abertos para baixo.",
 "Suba as mãos em arco, à frente do corpo, com os cotovelos levemente dobrados.",
 "Junte as mãos na altura do peito, aperte por um instante e desça devagar."
],
 "x": "Puxar com os braços dobrados ou jogar o tronco para trás.",
 "i": "cable-fly",
 "f": 2,
 "m": [
 "pectoralis_major"
],
 "n": [
 "anterior_deltoid"
],
 "a": "A imagem mostra a polia alta. No cabo baixo, as mãos partem de baixo e sobem até a altura do peito."
},
 "Mergulho assistido na máquina": {
 "g": "Peito",
 "q": "Máquina",
 "p": [
 "Escolha o peso de ajuda, apoie os joelhos e segure as barras. Mais peso deixa mais fácil.",
 "Desça dobrando os cotovelos até cerca de 90°.",
 "Empurre até estender os braços, sem soltar o corpo na descida."
],
 "x": "Descer além do que o ombro aceita sem dor.",
 "i": "assisted-dips",
 "f": 2,
 "m": [
 "pectoralis_major",
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid",
 "rhomboids"
]
},
 "Puxada frontal": {
 "g": "Costas",
 "q": "Polia",
 "p": [
 "Sente com as coxas presas e segure a barra além da largura dos ombros.",
 "Parta com os braços estendidos e o peito aberto.",
 "Puxe a barra até a parte alta do peito, levando os cotovelos para baixo, e volte devagar."
],
 "x": "Puxar por trás da nuca ou jogar o tronco para trás.",
 "i": "lat-pulldown",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid",
 "rhomboids"
]
},
 "Puxada com triângulo": {
 "g": "Costas",
 "q": "Polia",
 "p": [
 "Prenda o triângulo, sente com as coxas presas e segure com as palmas frente a frente.",
 "Parta com os braços estendidos, sentindo as costas alongarem.",
 "Puxe até o peito com os cotovelos perto do corpo."
],
 "x": "Encolher os ombros durante a puxada.",
 "i": "v-bar-lat-pulldown",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "rhomboids",
 "trapezius"
]
},
 "Puxada supinada": {
 "g": "Costas",
 "q": "Polia",
 "p": [
 "Segure a barra com as palmas voltadas para você, na largura dos ombros.",
 "Parta com os braços estendidos e o tronco firme.",
 "Puxe até a parte alta do peito, com os cotovelos junto ao corpo."
],
 "x": "Usar o balanço do tronco para completar.",
 "i": "reverse-grip-lat-pulldown",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "biceps_brachii"
],
 "n": [
 "posterior_deltoid",
 "rhomboids"
]
},
 "Barra fixa": {
 "g": "Costas",
 "q": "Peso do corpo",
 "p": [
 "Pendure-se com as mãos além da largura dos ombros e o corpo firme.",
 "Comece abaixando os ombros, antes de dobrar os braços.",
 "Puxe até o queixo passar da barra e desça até estender os braços."
],
 "x": "Dar impulso com as pernas ou descer só pela metade.",
 "i": "pull-up",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid",
 "rhomboids"
]
},
 "Barra fixa assistida": {
 "g": "Costas",
 "q": "Máquina",
 "p": [
 "Escolha o peso de ajuda, apoie os joelhos e segure a barra. Mais peso deixa mais fácil.",
 "Parta com os braços estendidos e os ombros baixos.",
 "Puxe até o queixo chegar à barra e desça devagar."
],
 "x": "Soltar o corpo rápido na descida.",
 "i": "assisted-pull-ups",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "forearm_flexors",
 "posterior_deltoid",
 "rhomboids"
]
},
 "Remada curvada com barra": {
 "g": "Costas",
 "q": "Barra",
 "p": [
 "Incline o tronco a partir do quadril, joelhos levemente dobrados e coluna reta.",
 "Deixe a barra pendurada com os braços estendidos.",
 "Puxe até a barriga, junte as escápulas e desça com controle."
],
 "x": "Arredondar as costas ou subir o tronco a cada repetição.",
 "i": "barbell-row",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "rhomboids"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid"
]
},
 "Remada unilateral com halter": {
 "g": "Costas",
 "q": "Halteres",
 "p": [
 "Apoie a mão no banco e deixe as costas retas, quase paralelas ao chão.",
 "Deixe o halter pendurado, com o braço estendido.",
 "Puxe o cotovelo em direção ao quadril e desça devagar. Depois troque o lado."
],
 "x": "Girar o tronco para levantar o peso.",
 "i": "single-arm-db-row",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "rhomboids"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid"
]
},
 "Remada baixa na polia": {
 "g": "Costas",
 "q": "Polia",
 "p": [
 "Sente com os pés apoiados, joelhos levemente dobrados e tronco ereto.",
 "Parta com os braços estendidos, sem arredondar a lombar.",
 "Puxe até a barriga, junte as escápulas e volte controlando."
],
 "x": "Balançar o tronco para a frente e para trás.",
 "i": "seated-cable-row",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "rhomboids"
],
 "n": [
 "biceps_brachii",
 "erector_spinae",
 "posterior_deltoid"
]
},
 "Remada cavalinho": {
 "g": "Costas",
 "q": "Barra",
 "p": [
 "Com a barra entre as pernas, incline o tronco e mantenha a coluna reta.",
 "Parta com os braços estendidos e o abdômen firme.",
 "Puxe em direção à barriga, junte as escápulas e desça devagar."
],
 "x": "Arredondar a lombar com carga alta.",
 "i": "t-bar-row",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "rhomboids"
],
 "n": [
 "biceps_brachii",
 "erector_spinae",
 "trapezius"
]
},
 "Remada máquina": {
 "g": "Costas",
 "q": "Máquina",
 "p": [
 "Ajuste o banco e os pés para alcançar as pegadas com o tronco ereto.",
 "Parta com os braços estendidos e os ombros baixos.",
 "Puxe levando os cotovelos para trás e volte sem soltar o peso."
],
 "x": "Encolher os ombros perto das orelhas.",
 "i": "chest-supported-machine-row",
 "f": 2,
 "m": [
 "latissimus_dorsi",
 "rhomboids"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid",
 "trapezius"
]
},
 "Pulldown com braços estendidos": {
 "g": "Costas",
 "q": "Polia",
 "p": [
 "De pé diante da polia alta, segure a barra com os braços quase esticados.",
 "Parta com a barra na altura dos ombros e o tronco levemente inclinado.",
 "Leve a barra até as coxas sem dobrar os cotovelos e volte devagar."
],
 "x": "Dobrar os braços e virar um tríceps.",
 "i": "straight-arm-pulldown",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "posterior_deltoid",
 "triceps_brachii"
]
},
 "Levantamento terra": {
 "g": "Costas",
 "q": "Barra",
 "p": [
 "Pés sob a barra, na largura do quadril. Segure, abra o peito e deixe a coluna reta.",
 "Empurre o chão com os pés, mantendo a barra colada nas pernas.",
 "Termine em pé, com o quadril estendido, e desça pelo mesmo caminho."
],
 "x": "Arredondar as costas ou puxar a barra longe do corpo.",
 "i": "deadlift",
 "f": 2,
 "m": [
 "erector_spinae",
 "gluteus_maximus",
 "hamstrings"
],
 "n": [
 "quadriceps",
 "trapezius"
]
},
 "Extensão lombar": {
 "g": "Costas",
 "q": "Peso do corpo",
 "p": [
 "Ajuste o apoio logo abaixo do quadril e prenda os pés.",
 "Desça o tronco com a coluna reta, dobrando no quadril.",
 "Suba até alinhar o corpo, contraindo os glúteos."
],
 "x": "Passar da linha do corpo e forçar a lombar.",
 "i": "back-extension",
 "f": 2,
 "m": [
 "erector_spinae"
],
 "n": [
 "gluteus_maximus",
 "hamstrings"
]
},
 "Puxada alta na máquina": {
 "g": "Costas",
 "q": "Máquina",
 "p": [
 "Ajuste o banco e o apoio das coxas e segure as alças acima da cabeça.",
 "Parta com os braços estendidos e o peito aberto.",
 "Puxe as alças em direção ao alto do peito, com os cotovelos para baixo, e volte devagar."
],
 "x": "Encolher os ombros ou jogar o tronco para trás.",
 "i": "lat-pulldown",
 "f": 2,
 "m": [
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "posterior_deltoid",
 "rhomboids"
],
 "a": "A imagem mostra a puxada no cabo. Na máquina, o caminho das mãos é parecido."
},
 "Desenvolvimento com halteres": {
 "g": "Ombros",
 "q": "Halteres",
 "p": [
 "Sente com as costas apoiadas e os halteres na altura das orelhas.",
 "Mantenha os cotovelos um pouco à frente do corpo e o abdômen firme.",
 "Empurre para cima até quase estender os braços e desça devagar."
],
 "x": "Arquear a lombar para subir mais peso.",
 "i": "seated-db-press",
 "f": 2,
 "m": [
 "lateral_deltoid",
 "anterior_deltoid"
],
 "n": [
 "trapezius",
 "triceps_brachii"
]
},
 "Desenvolvimento com barra": {
 "g": "Ombros",
 "q": "Barra",
 "p": [
 "De pé, barra na frente dos ombros e mãos pouco além da largura deles.",
 "Contraia abdômen e glúteos antes de começar.",
 "Empurre a barra acima da cabeça em linha reta e desça até os ombros."
],
 "x": "Inclinar o tronco para trás.",
 "i": "ohp",
 "f": 2,
 "m": [
 "lateral_deltoid",
 "anterior_deltoid"
],
 "n": [
 "trapezius",
 "triceps_brachii"
]
},
 "Desenvolvimento máquina": {
 "g": "Ombros",
 "q": "Máquina",
 "p": [
 "Ajuste o banco para as pegadas ficarem na altura dos ombros.",
 "Cole as costas no encosto e mantenha os punhos retos.",
 "Empurre para cima e volte até a altura dos ombros."
],
 "x": "Deixar as placas baterem na volta.",
 "i": "machine-shoulder-press",
 "f": 2,
 "m": [
 "lateral_deltoid",
 "anterior_deltoid"
],
 "n": [
 "trapezius",
 "triceps_brachii"
]
},
 "Desenvolvimento Arnold": {
 "g": "Ombros",
 "q": "Halteres",
 "p": [
 "Comece com os halteres à frente dos ombros e as palmas voltadas para você.",
 "Suba girando os punhos aos poucos para fora.",
 "Termine com os braços estendidos e as palmas para a frente, depois volte girando."
],
 "x": "Fazer o giro com pressa.",
 "i": "arnold-press",
 "f": 2,
 "m": [
 "lateral_deltoid",
 "anterior_deltoid"
],
 "n": [
 "serratus_anterior",
 "trapezius",
 "triceps_brachii"
]
},
 "Elevação lateral": {
 "g": "Ombros",
 "q": "Halteres",
 "p": [
 "De pé, halteres ao lado do corpo e cotovelos levemente dobrados.",
 "Suba os braços para os lados, guiando pelo cotovelo.",
 "Pare na altura dos ombros e desça devagar."
],
 "x": "Dar impulso com o corpo ou encolher os ombros.",
 "i": "lateral-raise",
 "f": 2,
 "m": [
 "lateral_deltoid"
],
 "n": [
 "anterior_deltoid"
]
},
 "Elevação lateral na polia": {
 "g": "Ombros",
 "q": "Polia",
 "p": [
 "Fique entre as polias baixas, ou de lado para uma delas, e segure o cabo com a mão oposta.",
 "Parta com os braços ao lado do corpo e os cotovelos levemente dobrados.",
 "Suba até a altura dos ombros e volte resistindo ao cabo."
],
 "x": "Inclinar o tronco para compensar.",
 "i": "cable-lateral-raise",
 "f": 2,
 "m": [
 "lateral_deltoid"
],
 "n": [
 "anterior_deltoid",
 "trapezius"
]
},
 "Elevação frontal": {
 "g": "Ombros",
 "q": "Halteres",
 "p": [
 "De pé, halteres à frente das coxas e tronco firme.",
 "Suba um braço, ou os dois, à frente do corpo com o cotovelo quase reto.",
 "Pare na altura dos ombros e desça com controle."
],
 "x": "Jogar o quadril para a frente.",
 "i": "dumbbell-front-raise",
 "f": 2,
 "m": [
 "anterior_deltoid"
],
 "n": [
 "lateral_deltoid"
]
},
 "Crucifixo inverso": {
 "g": "Ombros",
 "q": "Halteres",
 "p": [
 "Incline o tronco à frente com a coluna reta e os halteres pendurados.",
 "Mantenha os cotovelos levemente dobrados e o pescoço relaxado.",
 "Abra os braços para os lados até a linha dos ombros e desça devagar."
],
 "x": "Usar carga alta e transformar em remada.",
 "i": "dumbbell-reverse-fly",
 "f": 2,
 "m": [
 "posterior_deltoid"
],
 "n": [
 "rhomboids",
 "trapezius"
]
},
 "Face pull": {
 "g": "Ombros",
 "q": "Polia",
 "p": [
 "Polia na altura do rosto ou acima, com a corda. Dê um passo para trás.",
 "Parta com os braços estendidos à frente.",
 "Puxe a corda em direção ao rosto, abrindo os cotovelos e as mãos."
],
 "x": "Jogar a cabeça à frente para encontrar a corda.",
 "i": "face-pull",
 "f": 2,
 "m": [
 "posterior_deltoid",
 "rhomboids"
],
 "n": [
 "trapezius"
]
},
 "Remada alta": {
 "g": "Ombros",
 "q": "Barra",
 "p": [
 "De pé, segure a barra à frente das coxas com as mãos na largura dos ombros.",
 "Puxe a barra rente ao corpo, guiando pelos cotovelos.",
 "Pare com os cotovelos na altura dos ombros e desça devagar."
],
 "x": "Subir além dos ombros ou usar pegada muito fechada.",
 "i": "upright-row",
 "f": 2,
 "m": [
 "lateral_deltoid",
 "trapezius"
],
 "n": [
 "anterior_deltoid",
 "biceps_brachii"
]
},
 "Encolhimento com halteres": {
 "g": "Trapézio",
 "q": "Halteres",
 "p": [
 "De pé, halteres ao lado do corpo e braços estendidos.",
 "Suba os ombros em direção às orelhas, em linha reta.",
 "Segure um instante no alto e desça por completo."
],
 "x": "Girar os ombros durante o movimento.",
 "i": "db-shrug",
 "f": 2,
 "m": [
 "trapezius"
],
 "n": [
 "rhomboids"
]
},
 "Encolhimento por trás com barra": {
 "g": "Trapézio",
 "q": "Barra",
 "p": [
 "De pé, segure a barra atrás do corpo, com as palmas para trás e os braços estendidos.",
 "Suba os ombros em direção às orelhas, em linha reta.",
 "Segure um instante no alto e desça por completo."
],
 "x": "Dobrar os cotovelos ou girar os ombros.",
 "i": "behind-the-back-barbell-shrug",
 "f": 2,
 "m": [
 "trapezius"
],
 "n": [
 "forearm_flexors",
 "rhomboids"
]
},
 "Rosca direta com barra": {
 "g": "Bíceps",
 "q": "Barra",
 "p": [
 "De pé, segure a barra na largura dos ombros com as palmas para a frente.",
 "Fixe os cotovelos ao lado do corpo.",
 "Suba a barra até a altura do peito e desça até quase estender os braços."
],
 "x": "Balançar o tronco ou levar os cotovelos à frente.",
 "i": "barbell-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis",
 "forearm_flexors"
]
},
 "Rosca direta na polia": {
 "g": "Bíceps",
 "q": "Polia",
 "p": [
 "De pé diante da polia baixa, segure a barra com as palmas para cima.",
 "Mantenha os cotovelos parados ao lado do corpo.",
 "Dobre os braços até contrair o bíceps e volte resistindo ao cabo."
],
 "x": "Ficar longe demais da polia e inclinar o tronco.",
 "i": "cable-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis"
]
},
 "Rosca alternada": {
 "g": "Bíceps",
 "q": "Halteres",
 "p": [
 "De pé, um halter em cada mão ao lado do corpo.",
 "Suba um braço girando a palma para cima.",
 "Desça por completo antes de subir o outro lado."
],
 "x": "Usar o embalo de um braço para o outro.",
 "i": "bicep-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis",
 "forearm_flexors"
]
},
 "Rosca martelo": {
 "g": "Bíceps",
 "q": "Halteres",
 "p": [
 "De pé, halteres com as palmas voltadas para o corpo.",
 "Dobre os cotovelos sem girar os punhos.",
 "Suba até a altura do peito e desça devagar."
],
 "x": "Afastar os cotovelos do corpo.",
 "i": "hammer-curl",
 "f": 2,
 "m": [
 "biceps_brachii",
 "brachialis"
],
 "n": [
 "forearm_flexors"
]
},
 "Rosca Scott": {
 "g": "Bíceps",
 "q": "Máquina",
 "p": [
 "Apoie bem a parte de trás dos braços no banco e ajuste a altura do assento.",
 "Parta com os braços quase estendidos.",
 "Suba contraindo o bíceps e desça com muito controle."
],
 "x": "Estender o cotovelo de uma vez no fim da descida.",
 "i": "preacher-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis"
]
},
 "Rosca concentrada": {
 "g": "Bíceps",
 "q": "Halteres",
 "p": [
 "Sente, incline o tronco e apoie o cotovelo na parte interna da coxa.",
 "Deixe o braço estendido, segurando o halter.",
 "Suba até o ombro sem mover o cotovelo e desça devagar."
],
 "x": "Ajudar com o movimento do tronco.",
 "i": "concentration-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis"
]
},
 "Rosca inclinada": {
 "g": "Bíceps",
 "q": "Halteres",
 "p": [
 "Deite em um banco a cerca de 45°, com os braços pendurados atrás do corpo.",
 "Mantenha os ombros encostados no banco.",
 "Suba os halteres sem levar os cotovelos à frente e desça por completo."
],
 "x": "Usar a mesma carga da rosca em pé. Aqui ela é menor.",
 "i": "incline-db-curl",
 "f": 2,
 "m": [
 "biceps_brachii"
],
 "n": [
 "brachialis"
]
},
 "Rosca inversa": {
 "g": "Bíceps",
 "q": "Barra",
 "p": [
 "Segure a barra com as palmas voltadas para baixo, na largura dos ombros.",
 "Fixe os cotovelos e mantenha os punhos retos.",
 "Suba até a altura do peito e desça devagar."
],
 "x": "Dobrar os punhos para completar o movimento.",
 "i": "reverse-curl",
 "f": 2,
 "m": [
 "brachialis",
 "forearm_extensors"
],
 "n": [
 "biceps_brachii"
]
},
 "Tríceps na polia com corda": {
 "g": "Tríceps",
 "q": "Polia",
 "p": [
 "De pé diante da polia alta, cotovelos colados ao corpo.",
 "Parta com os antebraços um pouco acima da linha do cotovelo.",
 "Estenda os braços para baixo abrindo a corda no final e volte devagar."
],
 "x": "Mover os cotovelos para a frente e para trás.",
 "i": "tricep-pushdown",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": []
},
 "Tríceps na polia com barra": {
 "g": "Tríceps",
 "q": "Polia",
 "p": [
 "Segure a barra com as palmas para baixo e cole os cotovelos no corpo.",
 "Parta com os antebraços perto da horizontal.",
 "Empurre até estender os braços e volte controlando."
],
 "x": "Jogar o peso do corpo sobre a barra.",
 "i": "v-bar-tricep-pushdown",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": []
},
 "Tríceps testa": {
 "g": "Tríceps",
 "q": "Barra",
 "p": [
 "Deite com a barra acima do peito e os braços estendidos.",
 "Dobre apenas os cotovelos, levando a barra em direção à testa.",
 "Estenda de novo, com os cotovelos apontando para o teto."
],
 "x": "Abrir os cotovelos ou descer rápido perto do rosto.",
 "i": "lying-tricep-extension",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid"
],
 "a": "A imagem mostra com halter. Com barra, o movimento é o mesmo."
},
 "Tríceps francês": {
 "g": "Tríceps",
 "q": "Halteres",
 "p": [
 "Sentado, segure um halter com as duas mãos acima da cabeça.",
 "Desça o halter atrás da cabeça, com os cotovelos para a frente.",
 "Estenda os braços até o alto, sem mover os ombros."
],
 "x": "Arquear a lombar durante a subida.",
 "i": "seated-dumbbell-tricep-extension",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid"
]
},
 "Tríceps coice": {
 "g": "Tríceps",
 "q": "Halteres",
 "p": [
 "Apoie uma mão no banco, incline o tronco e cole o cotovelo ao corpo.",
 "Parta com o antebraço na vertical.",
 "Estenda o braço para trás, segure um instante e volte."
],
 "x": "Balançar o braço inteiro em vez de só o antebraço.",
 "i": "tricep-kickback",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": []
},
 "Mergulho no banco": {
 "g": "Tríceps",
 "q": "Peso do corpo",
 "p": [
 "Apoie as mãos na borda do banco e os pés à frente. Pés altos deixam mais difícil.",
 "Desça dobrando os cotovelos para trás até cerca de 90°.",
 "Empurre até estender os braços, com as costas perto do banco."
],
 "x": "Descer demais e forçar a frente do ombro.",
 "i": "bench-dips",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid",
 "pectoralis_major"
]
},
 "Supino fechado": {
 "g": "Tríceps",
 "q": "Barra",
 "p": [
 "Deite e segure a barra na largura dos ombros.",
 "Desça até a parte baixa do peito, com os cotovelos perto do corpo.",
 "Empurre até estender os braços."
],
 "x": "Aproximar demais as mãos e forçar os punhos.",
 "i": "close-grip-bench-press-i",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid",
 "pectoralis_major"
]
},
 "Tríceps francês com corda no cabo": {
 "g": "Tríceps",
 "q": "Polia",
 "p": [
 "De costas para a polia, segure a corda atrás da cabeça, com os cotovelos para a frente.",
 "Estenda os braços acima da cabeça, sem mover os ombros.",
 "Desça a corda devagar até sentir o tríceps alongar."
],
 "x": "Abrir os cotovelos ou arquear a lombar.",
 "i": "cable-overhead-tricep-extension",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [
 "anterior_deltoid"
]
},
 "Tríceps no cabo com pegada supinada": {
 "g": "Tríceps",
 "q": "Polia",
 "p": [
 "Segure a barra com as palmas para cima e cole os cotovelos no corpo.",
 "Parta com os antebraços perto da horizontal.",
 "Estenda os braços para baixo, segure um instante e volte devagar."
],
 "x": "Dobrar os punhos ou usar carga alta demais. Aqui ela é menor.",
 "i": "tricep-pushdown",
 "f": 2,
 "m": [
 "triceps_brachii"
],
 "n": [],
 "a": "O movimento é o da imagem, mas com as palmas das mãos viradas para cima."
},
 "Rosca de punho sentado com barra": {
 "g": "Antebraço",
 "q": "Barra",
 "p": [
 "Sentado, apoie os antebraços no banco ou nas coxas, palmas para cima e punhos para fora.",
 "Deixe os punhos descerem, sem perder a barra.",
 "Suba só os punhos, segure um instante e desça devagar."
],
 "x": "Tirar os antebraços do apoio.",
 "i": "barbell-wrist-curl",
 "f": 2,
 "m": [
 "forearm_flexors"
],
 "n": []
},
 "Rosca de punho por trás com barra": {
 "g": "Antebraço",
 "q": "Barra",
 "p": [
 "De pé, segure a barra atrás do corpo, com as palmas para trás e os braços estendidos.",
 "Deixe a barra descer até a ponta dos dedos, com controle.",
 "Feche as mãos e suba os punhos, sem dobrar os cotovelos."
],
 "x": "Balançar o corpo ou usar os ombros.",
 "i": "behind-the-back-barbell-shrug",
 "f": 2,
 "m": [
 "forearm_flexors"
],
 "n": [
 "brachioradialis"
],
 "a": "A posição é esta, mas os ombros ficam parados: só os punhos se movem, para cima e para baixo."
},
 "Agachamento livre": {
 "g": "Quadríceps",
 "q": "Barra",
 "p": [
 "Barra apoiada no alto das costas, pés na largura dos ombros e abdômen firme.",
 "Desça o quadril para trás e para baixo, com os joelhos na direção dos pés.",
 "Chegue ao menos até a coxa paralela ao chão, se conseguir, e suba empurrando o chão."
],
 "x": "Deixar os joelhos caírem para dentro ou arredondar a lombar.",
 "i": "squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae",
 "hamstrings"
]
},
 "Agachamento no Smith": {
 "g": "Quadríceps",
 "q": "Smith",
 "p": [
 "Barra no alto das costas e pés um pouco à frente da linha da barra.",
 "Destrave e desça controlando, com as costas retas.",
 "Suba empurrando com o pé inteiro e trave ao terminar."
],
 "x": "Tirar os calcanhares do chão.",
 "i": "smith-machine-squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae",
 "gluteus_medius",
 "hamstrings"
]
},
 "Agachamento frontal": {
 "g": "Quadríceps",
 "q": "Barra",
 "p": [
 "Barra apoiada na frente dos ombros, com os cotovelos altos.",
 "Desça com o tronco o mais ereto possível.",
 "Suba mantendo os cotovelos apontados para a frente."
],
 "x": "Deixar os cotovelos caírem e o tronco tombar.",
 "i": "front-squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae",
 "hamstrings"
]
},
 "Agachamento goblet": {
 "g": "Quadríceps",
 "q": "Halteres",
 "p": [
 "Segure um halter na vertical junto ao peito, pés pouco além dos ombros.",
 "Desça entre as pernas com o peito aberto.",
 "Suba empurrando o chão, sem afastar o peso do corpo."
],
 "x": "Curvar as costas para a frente.",
 "i": "goblet-squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Agachamento hack": {
 "g": "Quadríceps",
 "q": "Máquina",
 "p": [
 "Apoie as costas e os ombros na máquina e os pés no meio da plataforma.",
 "Destrave e desça até a coxa ficar paralela à plataforma.",
 "Empurre com o pé inteiro, sem travar os joelhos no alto."
],
 "x": "Tirar o quadril do encosto no fundo.",
 "i": "hack-squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gastrocnemius",
 "hamstrings"
]
},
 "Leg press 45°": {
 "g": "Quadríceps",
 "q": "Máquina",
 "p": [
 "Costas e quadril colados no banco, pés no meio da plataforma, na largura do quadril.",
 "Destrave e desça até os joelhos formarem cerca de 90°.",
 "Empurre sem travar os joelhos no final."
],
 "x": "Deixar o quadril descolar do banco na descida.",
 "i": "leg-press-i",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Cadeira extensora": {
 "g": "Quadríceps",
 "q": "Máquina",
 "p": [
 "Alinhe o joelho com o eixo da máquina e o rolo logo acima do pé.",
 "Parta com os joelhos dobrados e as costas apoiadas.",
 "Estenda as pernas, segure um instante e desça devagar."
],
 "x": "Chutar o peso com impulso.",
 "i": "leg-extension",
 "f": 2,
 "m": [
 "quadriceps"
],
 "n": []
},
 "Afundo com halteres": {
 "g": "Quadríceps",
 "q": "Halteres",
 "p": [
 "De pé, halteres ao lado do corpo. Dê um passo à frente.",
 "Desça até os dois joelhos ficarem perto de 90°.",
 "Empurre com o pé da frente para voltar e troque a perna."
],
 "x": "Deixar o joelho da frente cair para dentro.",
 "i": "db-lunge",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Passada": {
 "g": "Quadríceps",
 "q": "Halteres",
 "p": [
 "Com espaço à frente, segure os halteres e mantenha o tronco ereto.",
 "Dê um passo e desça até o joelho de trás quase tocar o chão.",
 "Levante já levando a outra perna à frente, caminhando."
],
 "x": "Passos curtos demais, que sobrecarregam o joelho.",
 "i": "walking-lunge",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gluteus_medius",
 "hamstrings"
]
},
 "Agachamento búlgaro": {
 "g": "Quadríceps",
 "q": "Halteres",
 "p": [
 "Apoie o peito do pé de trás no banco e afaste o pé da frente.",
 "Desça na vertical, com o tronco levemente inclinado.",
 "Suba empurrando com o pé da frente. Faça todas e troque."
],
 "x": "Dar impulso com a perna de trás.",
 "i": "bulgarian-split-squat",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Subida no banco": {
 "g": "Quadríceps",
 "q": "Halteres",
 "p": [
 "Pise com o pé inteiro em um banco firme, na altura do joelho ou mais baixo.",
 "Incline um pouco o tronco e concentre o peso na perna de cima.",
 "Suba até ficar em pé e desça devagar com a mesma perna."
],
 "x": "Empurrar com a perna que está no chão.",
 "i": "step-ups",
 "f": 2,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gastrocnemius",
 "gluteus_medius",
 "hamstrings"
]
},
 "Mesa flexora": {
 "g": "Posterior",
 "q": "Máquina",
 "p": [
 "Deite com os joelhos logo fora do apoio e o rolo acima do calcanhar.",
 "Mantenha o quadril colado no banco.",
 "Dobre os joelhos trazendo o rolo em direção ao glúteo e desça devagar."
],
 "x": "Levantar o quadril para ajudar.",
 "i": "leg-curl",
 "f": 2,
 "m": [
 "hamstrings"
],
 "n": [
 "gastrocnemius"
]
},
 "Cadeira flexora": {
 "g": "Posterior",
 "q": "Máquina",
 "p": [
 "Alinhe o joelho com o eixo da máquina e trave o apoio sobre as coxas.",
 "Parta com as pernas quase estendidas.",
 "Dobre os joelhos puxando o rolo para baixo e volte controlando."
],
 "x": "Deixar o peso puxar a perna de volta.",
 "i": "seated-leg-curl",
 "f": 2,
 "m": [
 "hamstrings"
],
 "n": [
 "gastrocnemius"
]
},
 "Flexora em pé": {
 "g": "Posterior",
 "q": "Máquina",
 "p": [
 "De pé, apoie a coxa na almofada e o rolo acima do calcanhar.",
 "Segure nas barras e mantenha o quadril parado.",
 "Dobre o joelho levando o calcanhar ao glúteo, desça e troque a perna."
],
 "x": "Inclinar o tronco durante a subida.",
 "i": "single-leg-lying-leg-curl",
 "f": 2,
 "m": [
 "hamstrings"
],
 "n": [
 "gastrocnemius"
],
 "a": "A imagem mostra a versão deitada, com uma perna. Em pé, a flexão do joelho é a mesma."
},
 "Stiff com barra": {
 "g": "Posterior",
 "q": "Barra",
 "p": [
 "De pé, barra junto às coxas e joelhos levemente dobrados.",
 "Leve o quadril para trás e desça a barra rente às pernas, com a coluna reta.",
 "Ao sentir alongar atrás da coxa, suba contraindo os glúteos."
],
 "x": "Arredondar as costas para descer mais.",
 "i": "stiff-leg-deadlift-i",
 "f": 2,
 "m": [
 "hamstrings",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae",
 "trapezius"
]
},
 "Stiff com halteres": {
 "g": "Posterior",
 "q": "Halteres",
 "p": [
 "De pé, halteres à frente das coxas e joelhos levemente dobrados.",
 "Empurre o quadril para trás e desça os halteres perto das pernas.",
 "Suba levando o quadril à frente até ficar ereto."
],
 "x": "Transformar em agachamento, dobrando os joelhos.",
 "i": "dumbbell-romanian-deadlift",
 "f": 2,
 "m": [
 "hamstrings",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae",
 "forearm_flexors"
]
},
 "Levantamento terra romeno": {
 "g": "Posterior",
 "q": "Barra",
 "p": [
 "Comece em pé com a barra nas mãos e as escápulas firmes.",
 "Desça empurrando o quadril para trás, até a metade da canela ou antes.",
 "Volte estendendo o quadril, com a barra sempre rente ao corpo."
],
 "x": "Encostar a barra no chão e perder a tensão.",
 "i": "romanian-deadlift",
 "f": 2,
 "m": [
 "hamstrings",
 "gluteus_maximus"
],
 "n": [
 "erector_spinae"
]
},
 "Bom dia": {
 "g": "Posterior",
 "q": "Barra",
 "p": [
 "Barra leve no alto das costas, pés na largura do quadril.",
 "Incline o tronco levando o quadril para trás, com a coluna reta.",
 "Pare antes de perder a postura e suba contraindo os glúteos."
],
 "x": "Usar carga alta antes de dominar o movimento.",
 "i": "good-morning",
 "f": 2,
 "m": [
 "hamstrings",
 "erector_spinae",
 "gluteus_maximus"
],
 "n": []
},
 "Flexora ajoelhado na máquina": {
 "g": "Posterior",
 "q": "Máquina",
 "p": [
 "Apoie um joelho e os antebraços na máquina e encaixe o rolo acima do calcanhar.",
 "Mantenha o quadril parado e o tronco firme.",
 "Dobre o joelho levando o calcanhar ao glúteo, desça devagar e troque a perna."
],
 "x": "Levantar o quadril para ajudar.",
 "i": "single-leg-lying-leg-curl",
 "f": 2,
 "m": [
 "hamstrings"
],
 "n": [
 "gastrocnemius"
],
 "a": "A imagem mostra a versão deitada, com uma perna. Ajoelhado, a flexão do joelho é a mesma."
},
 "Elevação pélvica com barra": {
 "g": "Glúteos",
 "q": "Barra",
 "p": [
 "Apoie as escápulas no banco e a barra, com proteção, sobre o quadril.",
 "Pés na largura do quadril, de modo que a canela fique vertical no alto.",
 "Suba o quadril até alinhar com o tronco, aperte os glúteos e desça."
],
 "x": "Arquear a lombar no alto. O queixo fica levemente para baixo.",
 "i": "hip-thrust",
 "f": 2,
 "m": [
 "gluteus_maximus",
 "gluteus_medius"
],
 "n": [
 "hamstrings"
]
},
 "Elevação pélvica no Smith": {
 "g": "Glúteos",
 "q": "Smith",
 "p": [
 "Posicione o banco atrás da barra guiada e proteja o quadril.",
 "Apoie as escápulas, destrave e desça o quadril.",
 "Suba até alinhar o corpo, segure um instante e desça devagar."
],
 "x": "Empurrar com a ponta dos pés.",
 "i": "smith-machine-hip-thrust",
 "f": 2,
 "m": [
 "gluteus_maximus",
 "gluteus_medius"
],
 "n": [
 "hamstrings"
]
},
 "Ponte de glúteos": {
 "g": "Glúteos",
 "q": "Peso do corpo",
 "p": [
 "Deite de costas, joelhos dobrados e pés perto do quadril.",
 "Contraia o abdômen e os glúteos antes de subir.",
 "Suba o quadril até alinhar joelhos e ombros, segure e desça."
],
 "x": "Subir usando a lombar.",
 "i": "glute-bridge",
 "f": 2,
 "m": [
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Cadeira abdutora": {
 "g": "Glúteos",
 "q": "Máquina",
 "p": [
 "Sente com as costas apoiadas e as almofadas do lado de fora dos joelhos.",
 "Parta com as pernas juntas.",
 "Abra até onde conseguir com controle, segure um instante e volte."
],
 "x": "Deixar as placas baterem na volta.",
 "i": "hip-abduction",
 "f": 2,
 "m": [
 "gluteus_medius"
],
 "n": [
 "abductors"
]
},
 "Cadeira adutora": {
 "g": "Glúteos",
 "q": "Máquina",
 "p": [
 "Sente com as costas apoiadas e as almofadas do lado de dentro dos joelhos.",
 "Parta com as pernas abertas, em uma posição confortável.",
 "Feche as pernas apertando a parte interna das coxas e volte devagar."
],
 "x": "Começar aberto demais e sentir dor na virilha.",
 "i": "hip-adduction",
 "f": 2,
 "m": [
 "adductors"
],
 "n": []
},
 "Glúteo na polia (coice)": {
 "g": "Glúteos",
 "q": "Polia",
 "p": [
 "Prenda a caneleira na polia baixa e apoie as mãos à frente.",
 "Incline um pouco o tronco e firme o abdômen.",
 "Leve a perna para trás contraindo o glúteo, volte e depois troque."
],
 "x": "Arquear a lombar para subir mais a perna.",
 "i": "cable-kickback",
 "f": 2,
 "m": [
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
]
},
 "Glúteo máquina": {
 "g": "Glúteos",
 "q": "Máquina",
 "p": [
 "Apoie o tronco e as mãos na máquina e posicione o pé ou tornozelo no apoio.",
 "Mantenha o quadril alinhado, sem girar.",
 "Empurre a perna para trás, segure um instante e volte devagar."
],
 "x": "Girar o quadril para ganhar amplitude.",
 "i": "cable-kickback",
 "f": 2,
 "m": [
 "gluteus_maximus"
],
 "n": [
 "hamstrings"
],
 "a": "A imagem mostra a versão no cabo. Na máquina, você empurra o apoio para trás."
},
 "Abdução na polia": {
 "g": "Glúteos",
 "q": "Polia",
 "p": [
 "De lado para a polia baixa, prenda o cabo no tornozelo de fora e segure no apoio.",
 "Fique com o corpo ereto e o abdômen firme.",
 "Afaste a perna para o lado e volte resistindo ao cabo. Depois troque."
],
 "x": "Inclinar o tronco para o lado contrário.",
 "i": "standing-hip-abduction",
 "f": 2,
 "m": [
 "abductors",
 "gluteus_medius"
],
 "n": [
 "gluteus_maximus"
],
 "a": "A imagem mostra o movimento sem o cabo. Na polia, ele fica preso no tornozelo de fora."
},
 "Agachamento sumô": {
 "g": "Glúteos",
 "q": "Halteres",
 "p": [
 "Pés bem afastados, pontas para fora, e halter pendurado entre as pernas.",
 "Desça com o tronco ereto e os joelhos na direção dos pés.",
 "Suba empurrando o chão e contraindo os glúteos."
],
 "x": "Deixar os joelhos fecharem na subida.",
 "i": "db-sumo-squat",
 "f": 2,
 "m": [
 "gluteus_maximus",
 "quadriceps"
],
 "n": [
 "adductors",
 "gluteus_medius",
 "hamstrings"
]
},
 "Levantamento terra sumô": {
 "g": "Glúteos",
 "q": "Barra",
 "p": [
 "Pés bem afastados, canelas perto da barra e mãos por dentro das pernas.",
 "Abra os joelhos, abaixe o quadril e deixe a coluna reta.",
 "Empurre o chão até ficar em pé e desça com a barra rente ao corpo."
],
 "x": "Subir o quadril antes do peito.",
 "i": "sumo-deadlift",
 "f": 2,
 "m": [
 "gluteus_maximus",
 "quadriceps"
],
 "n": [
 "erector_spinae",
 "hamstrings"
]
},
 "Panturrilha em pé": {
 "g": "Panturrilha",
 "q": "Máquina",
 "p": [
 "Apoie a ponta dos pés no degrau e deixe os calcanhares para fora.",
 "Desça os calcanhares até alongar a panturrilha.",
 "Suba o máximo que puder, segure um instante e desça devagar."
],
 "x": "Quicar no fundo do movimento.",
 "i": "machine-calf-raise",
 "f": 2,
 "m": [
 "gastrocnemius",
 "soleus"
],
 "n": []
},
 "Panturrilha sentado": {
 "g": "Panturrilha",
 "q": "Máquina",
 "p": [
 "Sente com a almofada sobre as coxas e a ponta dos pés na plataforma.",
 "Destrave e desça os calcanhares com controle.",
 "Suba ao máximo, segure um instante e repita."
],
 "x": "Fazer só meia amplitude.",
 "i": "seated-calf-raise",
 "f": 2,
 "m": [
 "soleus"
],
 "n": [
 "gastrocnemius"
]
},
 "Panturrilha no leg press": {
 "g": "Panturrilha",
 "q": "Máquina",
 "p": [
 "Apoie só a ponta dos pés na base da plataforma, joelhos quase estendidos.",
 "Deixe os dedos virem na sua direção até alongar.",
 "Empurre com a ponta dos pés e volte devagar."
],
 "x": "Destravar a máquina ou deixar os pés escorregarem.",
 "i": "hack-squat-calf-raise",
 "f": 2,
 "m": [
 "gastrocnemius",
 "soleus"
],
 "n": [],
 "a": "A imagem mostra outra máquina. No leg press, empurre a plataforma só com a ponta dos pés."
},
 "Abdominal supra": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Deite com as pernas apoiadas e as mãos ao lado da cabeça.",
 "Contraia o abdômen e mantenha a lombar no chão.",
 "Suba os ombros do chão soltando o ar e desça devagar."
],
 "x": "Puxar o pescoço com as mãos.",
 "i": "crunches",
 "f": 2,
 "m": [
 "rectus_abdominis"
],
 "n": [
 "obliques"
]
},
 "Abdominal infra": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Deite de costas, braços ao lado do corpo e joelhos dobrados.",
 "Traga os joelhos em direção ao peito.",
 "Suba o quadril do chão contraindo o abdômen e desça com controle."
],
 "x": "Usar o embalo das pernas.",
 "i": "reverse-crunches",
 "f": 2,
 "m": [
 "rectus_abdominis"
],
 "n": [
 "hip_flexors",
 "obliques",
 "transverse_abdominis"
]
},
 "Abdominal na polia": {
 "g": "Abdômen",
 "q": "Polia",
 "p": [
 "De frente ou de costas para a polia alta, segure a corda junto à cabeça.",
 "Mantenha o quadril parado durante todo o movimento.",
 "Enrole o tronco levando os cotovelos em direção às coxas e volte devagar."
],
 "x": "Puxar com os braços em vez do abdômen.",
 "i": "cable-crunch",
 "f": 2,
 "m": [
 "rectus_abdominis"
],
 "n": [
 "obliques",
 "transverse_abdominis"
]
},
 "Abdominal bicicleta": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Deite com as mãos ao lado da cabeça e as pernas fora do chão.",
 "Leve um cotovelo em direção ao joelho contrário.",
 "Troque os lados com calma, estendendo a outra perna."
],
 "x": "Fazer rápido demais e puxar o pescoço.",
 "i": "bicycle-crunch",
 "f": 2,
 "m": [
 "rectus_abdominis",
 "obliques"
],
 "n": [
 "hip_flexors"
]
},
 "Rotação russa": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Sente, incline o tronco para trás e mantenha as costas retas.",
 "Segure um peso ou bola junto ao corpo.",
 "Gire o tronco de um lado para o outro com controle."
],
 "x": "Mover só os braços, sem girar o tronco.",
 "i": "russian-twist",
 "f": 2,
 "m": [
 "rectus_abdominis",
 "obliques"
],
 "n": [
 "hip_flexors"
]
},
 "Elevação de pernas": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Pendure-se na barra com os ombros firmes.",
 "Parta com as pernas estendidas e o corpo parado.",
 "Suba as pernas até a altura do quadril e desça devagar. Joelhos dobrados deixam mais fácil."
],
 "x": "Balançar o corpo entre as repetições.",
 "i": "hanging-leg-raise",
 "f": 2,
 "m": [
 "rectus_abdominis",
 "hip_flexors"
],
 "n": [
 "obliques"
]
},
 "Roda abdominal": {
 "g": "Abdômen",
 "q": "Acessório",
 "p": [
 "De joelhos, segure a roda abaixo dos ombros e contraia abdômen e glúteos.",
 "Role para a frente até onde conseguir manter a lombar firme.",
 "Volte puxando com o abdômen."
],
 "x": "Deixar a lombar afundar.",
 "i": "ab-wheel-rollout",
 "f": 2,
 "m": [
 "rectus_abdominis",
 "transverse_abdominis"
],
 "n": [
 "anterior_deltoid",
 "latissimus_dorsi",
 "obliques",
 "serratus_anterior"
]
},
 "Prancha": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Apoie os antebraços, com os cotovelos sob os ombros.",
 "Alinhe cabeça, quadril e calcanhares.",
 "Segure o tempo indicado respirando normalmente."
],
 "x": "Prender a respiração ou deixar o quadril cair.",
 "i": "plank",
 "f": 1,
 "m": [
 "rectus_abdominis",
 "transverse_abdominis"
],
 "n": [
 "erector_spinae"
]
},
 "Prancha lateral": {
 "g": "Abdômen",
 "q": "Peso do corpo",
 "p": [
 "Deite de lado, apoie o antebraço ou a mão e empilhe os pés.",
 "Suba o quadril até o corpo ficar reto.",
 "Segure o tempo indicado e troque o lado."
],
 "x": "Deixar o quadril cair ou girar à frente.",
 "i": "side-plank",
 "f": 1,
 "m": [
 "obliques",
 "transverse_abdominis"
],
 "n": [
 "gluteus_medius",
 "rectus_abdominis"
]
},
 "Caminhada interna": {"g": "Cardio", "q": "Máquina", "p": ["Suba com a esteira parada e comece devagar.", "Caminhe com o tronco ereto, passos naturais e o olhar à frente.", "Nos minutos finais, reduza a velocidade aos poucos."], "x": "Apoiar o peso do corpo nas barras.", "i": "caminhada-interna-seu", "f": 1, "m": ["quadriceps", "gastrocnemius"], "n": ["gluteus_maximus", "hamstrings", "soleus"]},
 "Caminhada inclinada": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Comece no plano por alguns minutos para aquecer.",
 "Aumente a inclinação aos poucos, até um ritmo em que ainda consiga falar.",
 "Nos minutos finais, reduza inclinação e velocidade."
],
 "x": "Pendurar-se no apoio das mãos.",
 "i": "incline-treadmill-walk",
 "f": 1,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gastrocnemius",
 "hamstrings",
 "soleus"
]
},
 "Corrida interna": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Aqueça caminhando por 3 a 5 minutos.",
 "Corra com passos curtos, tronco ereto e ombros soltos.",
 "Desacelere por alguns minutos antes de parar."
],
 "x": "Aumentar velocidade e tempo na mesma semana.",
 "i": "treadmill-running",
 "f": 1,
 "m": [
 "quadriceps",
 "gastrocnemius"
],
 "n": [
 "gluteus_maximus",
 "hamstrings",
 "hip_flexors",
 "soleus"
]
},
 "Bicicleta interna": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Ajuste o banco para o joelho ficar levemente dobrado com o pedal embaixo.",
 "Pedale com o tronco firme e os ombros soltos.",
 "Mude a carga ou o ritmo para variar a intensidade."
],
 "x": "Banco baixo demais, que sobrecarrega o joelho.",
 "i": "stationary-bike",
 "f": 1,
 "m": [
 "quadriceps"
],
 "n": [
 "gastrocnemius",
 "gluteus_maximus",
 "hamstrings",
 "soleus"
]
},
 "Elíptico": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Apoie o pé inteiro no pedal e segure as hastes.",
 "Movimente braços e pernas juntos, com o tronco ereto.",
 "Aumente a resistência aos poucos."
],
 "x": "Inclinar o corpo sobre o painel.",
 "i": "elliptical-trainer",
 "f": 1,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gastrocnemius",
 "hamstrings",
 "latissimus_dorsi",
 "pectoralis_major"
]
},
 "Escada": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Suba na máquina em velocidade baixa e encontre o ritmo.",
 "Pise com o pé inteiro em cada degrau.",
 "Mantenha o tronco ereto, usando o apoio só para equilíbrio."
],
 "x": "Apoiar o peso do corpo nas mãos.",
 "i": "stair-climber",
 "f": 1,
 "m": [
 "quadriceps",
 "gluteus_maximus"
],
 "n": [
 "gastrocnemius",
 "gluteus_medius",
 "hamstrings",
 "soleus"
]
},
 "Remo ergométrico": {
 "g": "Cardio",
 "q": "Máquina",
 "p": [
 "Prenda os pés e comece com os joelhos dobrados e os braços estendidos.",
 "Empurre com as pernas, depois incline o tronco e por fim puxe os braços.",
 "Volte na ordem inversa: braços, tronco e pernas."
],
 "x": "Puxar com os braços antes de empurrar com as pernas.",
 "i": "rowing-machine",
 "f": 2,
 "m": [
 "quadriceps",
 "latissimus_dorsi"
],
 "n": [
 "biceps_brachii",
 "erector_spinae",
 "gluteus_maximus",
 "hamstrings"
]
},
 "Pular corda": {
 "g": "Cardio",
 "q": "Acessório",
 "p": [
 "Ajuste a corda: pisando no meio, as pontas chegam às axilas.",
 "Gire com os punhos, cotovelos perto do corpo.",
 "Salte baixo, aterrissando na ponta dos pés."
],
 "x": "Saltar alto demais ou cair com os calcanhares.",
 "i": "jump-rope",
 "f": 1,
 "m": [
 "gastrocnemius",
 "soleus"
],
 "n": [
 "forearm_flexors",
 "quadriceps"
]
}
};
/* l = exercício da ampliação: imagens em pacotes à parte; u = contado por tempo */
Object.assign(window.EXS,{"Rosca de punho com halteres":{"g":"Antebraço","q":"Halteres","p":["Sentado, apoie os antebraços nas coxas com as palmas para cima.","Deixe os punhos descerem até alongar.","Suba só os punhos e desça devagar."],"x":"Levantar os antebraços do apoio.","i":"dumbbell-wrist-curl","f":2,"m":["forearm_flexors"],"n":["brachioradialis"],"l":1},
"Rosca de punho na polia":{"g":"Antebraço","q":"Polia","p":["Segure a barra da polia baixa com as palmas para cima e apoie os antebraços.","Deixe os punhos descerem com controle.","Suba os punhos, segure um instante e volte."],"x":"Puxar com os cotovelos em vez dos punhos.","i":"cable-wrist-curl","f":2,"m":["forearm_flexors"],"n":[],"l":1},
"Rosca de punho com barra W":{"g":"Antebraço","q":"Barra W","p":["Apoie os antebraços com as palmas para cima e os punhos para fora do apoio.","Desça a barra com controle.","Suba só os punhos."],"x":"Usar carga alta e encurtar o movimento.","i":"ez-bar-wrist-curl","f":2,"m":["forearm_flexors"],"n":[],"l":1},
"Rosca de punho inversa com halteres":{"g":"Antebraço","q":"Halteres","p":["Apoie os antebraços com as palmas para baixo.","Deixe os punhos descerem.","Suba o dorso das mãos e desça devagar."],"x":"Usar a mesma carga da rosca normal. Aqui ela é menor.","i":"db-reverse-wrist-curl","f":2,"m":["forearm_extensors"],"n":[],"l":1},
"Rosca inversa com halteres":{"g":"Antebraço","q":"Halteres","p":["Em pé, segure os halteres com as palmas para baixo.","Suba dobrando os cotovelos, com os punhos retos.","Desça devagar até quase estender."],"x":"Dobrar os punhos na subida.","i":"db-reverse-curl","f":2,"m":["brachialis","forearm_extensors"],"n":["biceps_brachii"],"l":1},
"Rosca inversa com barra W":{"g":"Antebraço","q":"Barra W","p":["Em pé, segure a barra com as palmas para baixo.","Suba sem mover os cotovelos para a frente.","Desça devagar."],"x":"Balançar o corpo para ajudar.","i":"ez-bar-reverse-curl","f":2,"m":["brachialis","forearm_extensors"],"n":["biceps_brachii"],"l":1},
"Rolo de punho":{"g":"Antebraço","q":"Rolo com peso","p":["Segure o rolo à frente do corpo com as duas mãos.","Gire um punho de cada vez para enrolar a corda.","Desenrole devagar até o peso descer."],"x":"Deixar o peso cair na volta.","i":"wrist-roller","f":2,"m":["forearm_extensors","forearm_flexors"],"n":["anterior_deltoid"],"l":1},
"Caminhada do fazendeiro":{"g":"Antebraço","q":"Halteres","p":["Segure um halter pesado em cada mão, braços ao lado do corpo.","Caminhe com passos curtos e tronco firme.","Mantenha a pegada até o fim do tempo."],"x":"Encolher os ombros ou inclinar o tronco.","i":"dumbbell-farmers-walk","f":1,"m":["forearm_flexors","trapezius"],"n":["gluteus_maximus","obliques","quadriceps","rectus_abdominis"],"l":1,"u":"seg"},
"Caminhada com peso de um lado":{"g":"Antebraço","q":"Kettlebell","p":["Segure o peso em uma só mão, ao lado do corpo.","Caminhe sem deixar o tronco inclinar.","Troque de mão e repita."],"x":"Pender para o lado do peso.","i":"suitcase-carry","f":1,"m":["forearm_flexors","obliques"],"n":["erector_spinae","gluteus_medius","quadriceps","trapezius"],"l":1,"u":"seg"},
"Suspensão na barra":{"g":"Antebraço","q":"Barra fixa","p":["Segure a barra com as mãos na largura dos ombros.","Tire os pés do chão e fique pendurado com os braços estendidos.","Segure até o fim do tempo e desça com cuidado."],"x":"Soltar o corpo de uma vez no final.","i":"dead-hang","f":1,"m":["forearm_flexors"],"n":["latissimus_dorsi","rectus_abdominis","trapezius"],"l":1,"u":"seg"},
"Pinça com anilha":{"g":"Antebraço","q":"Anilha","p":["Segure a anilha só com a ponta dos dedos e o polegar.","Deixe o braço estendido ao lado do corpo.","Segure até o fim do tempo."],"x":"Apoiar a anilha na palma da mão.","i":"plate-pinch","f":2,"m":["forearm_flexors"],"n":["trapezius"],"l":1,"u":"seg"},
"Rosca de punho com kettlebell":{"g":"Antebraço","q":"Kettlebell","p":["Apoie o antebraço com a palma para cima, segurando a alça.","Deixe o punho descer com controle.","Suba só o punho."],"x":"Tirar o antebraço do apoio.","i":"kettlebell-wrist-curl","f":2,"m":["forearm_flexors"],"n":[],"l":1},
"Encolhimento com barra":{"g":"Trapézio","q":"Barra","p":["Em pé, segure a barra à frente das coxas, braços estendidos.","Suba os ombros em direção às orelhas.","Segure um instante e desça devagar."],"x":"Girar os ombros ou dobrar os cotovelos.","i":"shrug","f":2,"m":["trapezius"],"n":["rhomboids"],"l":1},
"Encolhimento no Smith":{"g":"Trapézio","q":"Smith","p":["Segure a barra do Smith com os braços estendidos.","Suba os ombros o máximo que conseguir.","Desça devagar."],"x":"Dar impulso com as pernas.","i":"smith-machine-shrug","f":2,"m":["trapezius"],"n":["forearm_flexors"],"l":1},
"Encolhimento na máquina":{"g":"Trapézio","q":"Máquina","p":["Segure as alças com os braços estendidos.","Suba os ombros em linha reta.","Segure um instante e desça com controle."],"x":"Dobrar os cotovelos para subir a carga.","i":"plate-loaded-shrug","f":2,"m":["trapezius"],"n":["forearm_flexors"],"l":1},
"Encolhimento no banco inclinado":{"g":"Trapézio","q":"Halteres","p":["Apoie o peito no banco inclinado com os halteres pendurados.","Junte as escápulas subindo os ombros.","Desça devagar até alongar."],"x":"Tirar o peito do banco.","i":"chest-supported-dumbbell-shrug","f":2,"m":["trapezius"],"n":["posterior_deltoid","rhomboids"],"l":1},
"Encolhimento com barra W":{"g":"Trapézio","q":"Barra W","p":["Em pé, segure a barra à frente das coxas.","Suba os ombros sem dobrar os braços.","Desça devagar."],"x":"Projetar o pescoço para a frente.","i":"ez-bar-shrug","f":2,"m":["trapezius"],"n":["rhomboids"],"l":1},
"Encolhimento com kettlebells":{"g":"Trapézio","q":"Kettlebell","p":["Segure um kettlebell em cada mão ao lado do corpo.","Suba os ombros em direção às orelhas.","Desça com controle."],"x":"Encurtar o movimento por excesso de carga.","i":"kettlebell-shrug","f":2,"m":["trapezius"],"n":["forearm_flexors"],"l":1},
"Panturrilha unilateral":{"g":"Panturrilha","q":"Peso do corpo","p":["Apoie a ponta de um pé em um degrau e segure em algo firme.","Desça o calcanhar até alongar.","Suba o máximo que conseguir e repita do outro lado."],"x":"Fazer rápido e sem amplitude.","i":"single-leg-calf-raise","f":2,"m":["gastrocnemius"],"n":["soleus"],"l":1},
"Panturrilha no Smith":{"g":"Panturrilha","q":"Smith","p":["Com a barra nos ombros, apoie a ponta dos pés em um degrau.","Desça os calcanhares até alongar.","Suba na ponta dos pés e segure um instante."],"x":"Dobrar os joelhos para ajudar.","i":"smith-machine-calf-raise","f":2,"m":["gastrocnemius"],"n":["soleus"],"l":1},
"Panturrilha com halteres":{"g":"Panturrilha","q":"Halteres","p":["Em pé, segure um halter em cada mão.","Suba na ponta dos pés.","Segure um instante e desça devagar."],"x":"Jogar o corpo para a frente.","i":"dumbbell-calf-raise","f":2,"m":["gastrocnemius","soleus"],"n":["forearm_flexors"],"l":1},
"Panturrilha com barra":{"g":"Panturrilha","q":"Barra","p":["Apoie a barra no trapézio, pés na largura do quadril.","Suba na ponta dos pés.","Desça devagar."],"x":"Perder o equilíbrio por excesso de carga.","i":"barbell-calf-raise","f":2,"m":["gastrocnemius"],"n":["soleus"],"l":1},
"Panturrilha burrinho na máquina":{"g":"Panturrilha","q":"Máquina","p":["Incline o tronco no apoio, com a ponta dos pés na plataforma.","Desça os calcanhares até alongar.","Suba o máximo que conseguir."],"x":"Dobrar os joelhos.","i":"plate-loaded-donkey-calf-raise","f":2,"m":["gastrocnemius"],"n":["soleus"],"l":1},
"Panturrilha livre":{"g":"Panturrilha","q":"Peso do corpo","p":["Em pé, pés na largura do quadril.","Suba na ponta dos pés.","Segure um instante e desça devagar."],"x":"Fazer com impulso.","i":"bodyweight-calf-raise","f":2,"m":["gastrocnemius"],"n":["soleus"],"l":1},
"Tibial com kettlebell":{"g":"Panturrilha","q":"Kettlebell","p":["Sentado, prenda o peso na ponta do pé.","Puxe a ponta do pé em direção à canela.","Desça devagar."],"x":"Mover a perna toda em vez do tornozelo.","i":"kettlebell-tibialis-raise","f":2,"m":["tibialis_anterior"],"n":[],"l":1},
"Rosca direta com barra W":{"g":"Bíceps","q":"Barra W","p":["Em pé, segure a barra com as palmas para cima.","Suba dobrando os cotovelos, sem movê-los para a frente.","Desça devagar."],"x":"Balançar o tronco.","i":"ez-bar-curl","f":2,"m":["biceps_brachii"],"n":["brachialis","brachioradialis"],"l":1},
"Rosca martelo na polia com corda":{"g":"Bíceps","q":"Polia","p":["Segure a corda na polia baixa com as palmas viradas uma para a outra.","Suba mantendo os cotovelos ao lado do corpo.","Desça com controle."],"x":"Abrir os cotovelos.","i":"cable-hammer-curl","f":2,"m":["biceps_brachii","brachialis","brachioradialis"],"n":["forearm_flexors"],"l":1},
"Rosca na máquina":{"g":"Bíceps","q":"Máquina","p":["Ajuste o banco e apoie os braços no encosto.","Dobre os cotovelos até contrair o bíceps.","Volte devagar sem soltar o peso."],"x":"Tirar os braços do apoio.","i":"machine-bicep-curl","f":2,"m":["biceps_brachii"],"n":["brachialis"],"l":1},
"Rosca Scott na máquina":{"g":"Bíceps","q":"Máquina","p":["Apoie os braços inteiros no encosto.","Suba até contrair o bíceps.","Desça devagar até quase estender."],"x":"Estender o cotovelo de uma vez embaixo.","i":"machine-preacher-curl","f":2,"m":["biceps_brachii"],"n":["brachialis"],"l":1},
"Rosca Scott com halter":{"g":"Bíceps","q":"Halteres","p":["Apoie o braço no banco Scott com a palma para cima.","Suba o halter até contrair.","Desça devagar."],"x":"Tirar o braço do apoio.","i":"db-preacher-curl","f":2,"m":["biceps_brachii"],"n":["brachialis","brachioradialis"],"l":1},
"Rosca sentado com halteres":{"g":"Bíceps","q":"Halteres","p":["Sentado, deixe os halteres ao lado do corpo.","Suba com as palmas para cima.","Desça devagar."],"x":"Balançar as costas.","i":"seated-dumbbell-curl","f":2,"m":["biceps_brachii"],"n":["brachialis","brachioradialis"],"l":1},
"Rosca spider":{"g":"Bíceps","q":"Halteres","p":["Apoie o peito no banco inclinado, com os braços pendurados.","Suba sem mover os cotovelos.","Desça até estender."],"x":"Levar os cotovelos para trás.","i":"spider-curl","f":2,"m":["biceps_brachii"],"n":["brachialis"],"l":1},
"Rosca martelo inclinada":{"g":"Bíceps","q":"Halteres","p":["Deite no banco inclinado com os braços pendurados.","Suba com as palmas viradas uma para a outra.","Desça devagar."],"x":"Levar os ombros para a frente.","i":"incline-hammer-curl","f":2,"m":["biceps_brachii","brachialis"],"n":["forearm_flexors"],"l":1},
"Rosca martelo cruzada":{"g":"Bíceps","q":"Halteres","p":["Em pé, segure os halteres ao lado do corpo.","Suba um halter em direção ao ombro oposto.","Desça e troque de braço."],"x":"Girar o tronco junto.","i":"cross-body-hammer-curl","f":2,"m":["brachialis","brachioradialis"],"n":["biceps_brachii","forearm_flexors"],"l":1},
"Rosca martelo no banco Scott":{"g":"Bíceps","q":"Halteres","p":["Apoie o braço no banco Scott com o polegar para cima.","Suba o halter sem virar o punho.","Desça devagar."],"x":"Estender o cotovelo com tranco.","i":"preacher-hammer-curl","f":2,"m":["brachialis","brachioradialis"],"n":["biceps_brachii"],"l":1},
"Rosca Zottman":{"g":"Bíceps","q":"Halteres","p":["Suba os halteres com as palmas para cima.","No alto, vire as palmas para baixo.","Desça devagar e vire de novo embaixo."],"x":"Descer rápido. A descida é a parte principal.","i":"zottman-curl","f":2,"m":["biceps_brachii"],"n":["brachialis","brachioradialis","forearm_extensors"],"l":1},
"Rosca arrastada com barra":{"g":"Bíceps","q":"Barra","p":["Segure a barra encostada no corpo.","Suba arrastando a barra pelo tronco, com os cotovelos para trás.","Desça pelo mesmo caminho."],"x":"Afastar a barra do corpo.","i":"drag-curl","f":2,"m":["biceps_brachii"],"n":["brachialis"],"l":1},
"Rosca direta pegada fechada":{"g":"Bíceps","q":"Barra","p":["Segure a barra com as mãos mais próximas que os ombros.","Suba sem mover os cotovelos.","Desça devagar."],"x":"Balançar o tronco.","i":"close-grip-barbell-curl","f":2,"m":["biceps_brachii"],"n":["brachialis","brachioradialis"],"l":1},
"Barra fixa supinada":{"g":"Bíceps","q":"Barra fixa","p":["Segure a barra com as palmas para você.","Puxe até o queixo passar da barra.","Desça devagar até estender os braços."],"x":"Usar impulso das pernas.","i":"chin-ups","f":2,"m":["biceps_brachii","latissimus_dorsi"],"n":["rhomboids"],"l":1},
"Tríceps testa com barra W":{"g":"Tríceps","q":"Barra W","p":["Deitado, segure a barra acima dos ombros.","Dobre os cotovelos e desça a barra perto da testa.","Estenda os braços sem mover os cotovelos."],"x":"Abrir os cotovelos.","i":"ez-bar-lying-tricep-extension","f":2,"m":["triceps_brachii"],"n":[],"l":1},
"Tríceps testa com halteres":{"g":"Tríceps","q":"Halteres","p":["Deitado, segure os halteres acima dos ombros.","Dobre os cotovelos e desça ao lado da cabeça.","Estenda os braços."],"x":"Mover os ombros em vez dos cotovelos.","i":"db-skull-crusher","f":2,"m":["triceps_brachii"],"n":[],"l":1},
"Tríceps unilateral na polia":{"g":"Tríceps","q":"Polia","p":["Segure a alça da polia alta com o cotovelo ao lado do corpo.","Estenda o braço para baixo.","Volte devagar e repita do outro lado."],"x":"Afastar o cotovelo do corpo.","i":"single-arm-tricep-pushdown","f":2,"m":["triceps_brachii"],"n":["forearm_extensors"],"l":1},
"Tríceps coice na polia":{"g":"Tríceps","q":"Polia","p":["Incline o tronco com o braço ao lado do corpo.","Estenda o cotovelo para trás.","Volte devagar."],"x":"Baixar o cotovelo durante o movimento.","i":"cable-tricep-kickback","f":2,"m":["triceps_brachii"],"n":["posterior_deltoid"],"l":1},
"Tríceps na máquina":{"g":"Tríceps","q":"Máquina","p":["Ajuste o banco e apoie os cotovelos.","Estenda os braços até contrair o tríceps.","Volte devagar."],"x":"Tirar os cotovelos do apoio.","i":"machine-triceps-extension","f":2,"m":["triceps_brachii"],"n":[],"l":1},
"Mergulho sentado na máquina":{"g":"Tríceps","q":"Máquina","p":["Sente com as costas apoiadas e segure as alças.","Empurre para baixo até estender os braços.","Suba com controle."],"x":"Encolher os ombros.","i":"seated-dip-machine","f":2,"m":["triceps_brachii"],"n":["anterior_deltoid","pectoralis_major"],"l":1},
"Tríceps francês com barra W":{"g":"Tríceps","q":"Barra W","p":["Segure a barra acima da cabeça com os braços estendidos.","Dobre os cotovelos e desça atrás da cabeça.","Estenda os braços."],"x":"Arquear a lombar.","i":"ez-bar-overhead-extension","f":2,"m":["triceps_brachii"],"n":[],"l":1},
"Tríceps francês unilateral":{"g":"Tríceps","q":"Halteres","p":["Segure o halter acima da cabeça com um braço.","Desça atrás da cabeça dobrando o cotovelo.","Estenda e repita do outro lado."],"x":"Abrir o cotovelo para o lado.","i":"single-arm-dumbbell-overhead-tricep-extension","f":2,"m":["triceps_brachii"],"n":["obliques"],"l":1},
"Flexão diamante":{"g":"Tríceps","q":"Peso do corpo","p":["Apoie as mãos juntas embaixo do peito.","Desça com os cotovelos perto do corpo.","Empurre até estender os braços."],"x":"Deixar o quadril cair.","i":"diamond-push-ups","f":2,"m":["pectoralis_major","triceps_brachii"],"n":["anterior_deltoid","serratus_anterior"],"l":1},
"Crucifixo inverso na máquina":{"g":"Ombros","q":"Máquina","p":["Sente de frente para o encosto e segure as alças.","Abra os braços para trás com os cotovelos levemente dobrados.","Volte devagar."],"x":"Encolher os ombros.","i":"machine-reverse-fly","f":2,"m":["posterior_deltoid"],"n":["rhomboids","trapezius"],"l":1},
"Crucifixo inverso na polia":{"g":"Ombros","q":"Polia","p":["Segure as alças cruzadas na altura dos ombros.","Abra os braços para trás.","Volte com controle."],"x":"Dobrar demais os cotovelos.","i":"cable-reverse-fly","f":2,"m":["posterior_deltoid"],"n":["rhomboids","trapezius"],"l":1},
"Elevação lateral sentado":{"g":"Ombros","q":"Halteres","p":["Sentado, deixe os halteres ao lado do corpo.","Suba os braços até a altura dos ombros.","Desça devagar."],"x":"Subir com impulso do tronco.","i":"seated-dumbbell-lateral-raise","f":2,"m":["lateral_deltoid"],"n":["anterior_deltoid","trapezius"],"l":1},
"Elevação lateral na máquina":{"g":"Ombros","q":"Máquina","p":["Ajuste o banco e encoste os braços nos apoios.","Suba até a altura dos ombros.","Desça com controle."],"x":"Encolher os ombros no alto.","i":"plate-loaded-lateral-raise","f":2,"m":["lateral_deltoid"],"n":["anterior_deltoid","trapezius"],"l":1},
"Elevação frontal na polia":{"g":"Ombros","q":"Polia","p":["De costas para a polia baixa, segure a alça.","Suba o braço à frente até a altura do ombro.","Desça devagar."],"x":"Inclinar o tronco para trás.","i":"cable-front-raise","f":2,"m":["anterior_deltoid"],"n":["lateral_deltoid","pectoralis_major"],"l":1},
"Elevação frontal com barra":{"g":"Ombros","q":"Barra","p":["Segure a barra à frente das coxas.","Suba com os braços quase estendidos até a altura dos ombros.","Desça devagar."],"x":"Dar impulso com a lombar.","i":"barbell-front-raise","f":2,"m":["anterior_deltoid"],"n":["lateral_deltoid","pectoralis_major","serratus_anterior"],"l":1},
"Desenvolvimento no Smith":{"g":"Ombros","q":"Smith","p":["Posicione a barra na altura dos ombros.","Empurre para cima até quase estender os braços.","Desça até a altura do queixo."],"x":"Arquear a lombar.","i":"smith-machine-shoulder-press","f":2,"m":["anterior_deltoid","lateral_deltoid"],"n":["trapezius","triceps_brachii"],"l":1},
"Desenvolvimento unilateral na máquina":{"g":"Ombros","q":"Máquina","p":["Sente com as costas apoiadas e segure uma alça.","Empurre para cima.","Desça devagar e repita do outro lado."],"x":"Girar o tronco para o lado.","i":"single-arm-machine-shoulder-press","f":2,"m":["anterior_deltoid","lateral_deltoid"],"n":["trapezius","triceps_brachii"],"l":1},
"Remada alta na polia":{"g":"Ombros","q":"Polia","p":["Segure a barra da polia baixa à frente das coxas.","Puxe com os cotovelos para cima e para fora.","Desça devagar."],"x":"Subir os cotovelos muito acima dos ombros.","i":"cable-upright-row","f":2,"m":["lateral_deltoid","trapezius"],"n":["anterior_deltoid","biceps_brachii"],"l":1},
"Remada alta com halteres":{"g":"Ombros","q":"Halteres","p":["Segure os halteres à frente das coxas.","Suba com os cotovelos para fora até a altura dos ombros.","Desça devagar."],"x":"Usar carga alta e forçar os punhos.","i":"dumbbell-upright-row","f":2,"m":["lateral_deltoid","trapezius"],"n":["anterior_deltoid","biceps_brachii","rhomboids"],"l":1},
"Desenvolvimento landmine":{"g":"Ombros","q":"Barra","p":["Segure a ponta da barra na altura do peito.","Empurre para cima e para a frente.","Desça com controle."],"x":"Arquear a lombar.","i":"landmine-press","f":2,"m":["anterior_deltoid","pectoralis_major"],"n":["serratus_anterior","triceps_brachii"],"l":1},
"Rotação externa na polia":{"g":"Ombros","q":"Polia","p":["Com o cotovelo dobrado e junto ao corpo, segure a alça.","Gire o antebraço para fora.","Volte devagar."],"x":"Afastar o cotovelo do corpo.","i":"cable-external-rotation","f":2,"m":["infraspinatus_teres_minor"],"n":["posterior_deltoid"],"l":1},
"Supino reto no Smith":{"g":"Peito","q":"Smith","p":["Deitado, alinhe a barra com o meio do peito.","Desça a barra com controle.","Empurre até quase estender os braços."],"x":"Tirar os pés do chão.","i":"smith-machine-bench-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":1},
"Supino inclinado no Smith":{"g":"Peito","q":"Smith","p":["No banco inclinado, alinhe a barra com a parte alta do peito.","Desça com controle.","Empurre até quase estender os braços."],"x":"Abrir demais os cotovelos.","i":"smith-machine-incline-bench-press","f":2,"m":["anterior_deltoid","pectoralis_major"],"n":["triceps_brachii"],"l":1},
"Supino declinado com halteres":{"g":"Peito","q":"Halteres","p":["Prenda os pés no banco declinado.","Desça os halteres ao lado do peito.","Empurre até quase estender os braços."],"x":"Bater os halteres no alto.","i":"decline-bench-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":1},
"Supino na polia":{"g":"Peito","q":"Polia","p":["De costas para a polia, segure as alças na altura do peito.","Empurre para a frente.","Volte até alongar o peito."],"x":"Arquear a lombar.","i":"cable-chest-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","serratus_anterior","triceps_brachii"],"l":1},
"Pullover com halter":{"g":"Peito","q":"Halteres","p":["Deitado, segure o halter acima do peito.","Leve para trás da cabeça com os cotovelos levemente dobrados.","Volte até acima do peito."],"x":"Dobrar demais os cotovelos.","i":"db-pullover","f":2,"m":["latissimus_dorsi","pectoralis_major"],"n":["triceps_brachii"],"l":1},
"Crucifixo declinado":{"g":"Peito","q":"Halteres","p":["No banco declinado, segure os halteres acima do peito.","Abra os braços até alongar.","Feche como se abraçasse."],"x":"Descer demais e forçar os ombros.","i":"decline-db-fly","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid"],"l":1},
"Flexão com mãos elevadas":{"g":"Peito","q":"Peso do corpo","p":["Apoie as mãos em um banco.","Desça o peito até perto do banco.","Empurre com o corpo reto."],"x":"Deixar o quadril cair.","i":"incline-push-ups","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":1},
"Flexão com pés elevados":{"g":"Peito","q":"Peso do corpo","p":["Apoie os pés em um banco e as mãos no chão.","Desça o peito com controle.","Empurre até estender os braços."],"x":"Deixar a lombar afundar.","i":"decline-push-up","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":1},
"Flexão de joelhos":{"g":"Peito","q":"Peso do corpo","p":["Apoie os joelhos e as mãos no chão.","Desça o peito até perto do chão.","Empurre com o tronco reto."],"x":"Empinar o quadril.","i":"knee-push-ups","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","rectus_abdominis","triceps_brachii"],"l":1},
"Svend press com anilha":{"g":"Peito","q":"Anilha","p":["Aperte a anilha entre as mãos na frente do peito.","Estenda os braços sem parar de apertar.","Volte devagar."],"x":"Perder a pressão nas mãos.","i":"svend-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":1},
"Puxada pegada fechada":{"g":"Costas","q":"Polia","p":["Sente com as coxas presas e segure a barra com as mãos próximas.","Puxe até a parte alta do peito.","Volte até alongar."],"x":"Jogar o tronco para trás.","i":"close-grip-lat-pulldown","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","brachialis","posterior_deltoid","rhomboids"],"l":1},
"Puxada unilateral":{"g":"Costas","q":"Polia","p":["Segure a alça com um braço.","Puxe o cotovelo em direção ao quadril.","Volte devagar e repita do outro lado."],"x":"Girar o tronco.","i":"one-arm-lat-pulldown","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","posterior_deltoid","rhomboids"],"l":1},
"Remada baixa unilateral":{"g":"Costas","q":"Polia","p":["Sentado, segure a alça com um braço.","Puxe o cotovelo para trás junto ao corpo.","Volte até alongar e troque de lado."],"x":"Girar o tronco para puxar.","i":"one-arm-seated-cable-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","posterior_deltoid","trapezius"],"l":1},
"Remada baixa pegada aberta":{"g":"Costas","q":"Polia","p":["Sentado, segure a barra com as mãos afastadas.","Puxe em direção ao peito com os cotovelos abertos.","Volte com controle."],"x":"Balançar o tronco.","i":"wide-grip-seated-cable-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","posterior_deltoid"],"l":1},
"Remada no banco inclinado com halteres":{"g":"Costas","q":"Halteres","p":["Apoie o peito no banco inclinado.","Puxe os halteres com os cotovelos para trás.","Desça até estender os braços."],"x":"Tirar o peito do banco.","i":"chest-supported-db-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","posterior_deltoid"],"l":1},
"Remada curvada no Smith":{"g":"Costas","q":"Smith","p":["Incline o tronco com as costas retas.","Puxe a barra até o abdômen.","Desça com controle."],"x":"Arredondar as costas.","i":"smith-machine-bent-over-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","erector_spinae","trapezius"],"l":1},
"Remada curvada com halteres":{"g":"Costas","q":"Halteres","p":["Incline o tronco com as costas retas.","Puxe os halteres até ao lado do abdômen.","Desça devagar."],"x":"Subir o tronco a cada repetição.","i":"bent-over-db-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","posterior_deltoid","trapezius"],"l":1},
"Remada curvada supinada":{"g":"Costas","q":"Barra","p":["Segure a barra com as palmas para a frente e incline o tronco.","Puxe até o abdômen.","Desça com controle."],"x":"Arredondar as costas.","i":"reverse-grip-bent-over-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","erector_spinae","trapezius"],"l":1},
"Remada Pendlay":{"g":"Costas","q":"Barra","p":["Com o tronco quase paralelo ao chão, segure a barra no chão.","Puxe com força até o peito.","Devolva a barra ao chão a cada repetição."],"x":"Arredondar a lombar.","i":"pendlay-row","f":2,"m":["latissimus_dorsi","rhomboids","trapezius"],"n":["biceps_brachii","erector_spinae","posterior_deltoid"],"l":1},
"Remada invertida":{"g":"Costas","q":"Barra","p":["Deite embaixo da barra e segure com os braços estendidos.","Puxe o peito até a barra com o corpo reto.","Desça devagar."],"x":"Deixar o quadril cair.","i":"inverted-row","f":2,"m":["latissimus_dorsi","rhomboids","trapezius"],"n":["biceps_brachii","posterior_deltoid","rectus_abdominis"],"l":1},
"Barra fixa pegada neutra":{"g":"Costas","q":"Barra fixa","p":["Segure as alças com as palmas viradas uma para a outra.","Puxe até o queixo passar das mãos.","Desça devagar."],"x":"Balançar as pernas.","i":"neutral-grip-pull-ups","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","brachialis","forearm_flexors","rhomboids"],"l":1},
"Barra fixa pegada aberta":{"g":"Costas","q":"Barra fixa","p":["Segure a barra com as mãos mais afastadas que os ombros.","Puxe o peito em direção à barra.","Desça até estender."],"x":"Fazer meia repetição.","i":"wide-grip-pull-ups","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","posterior_deltoid","rhomboids","trapezius"],"l":1},
"Extensão lombar na máquina":{"g":"Costas","q":"Máquina","p":["Sente com as costas no apoio.","Empurre para trás até alinhar o tronco.","Volte devagar."],"x":"Passar do ponto e arquear a lombar.","i":"machine-back-extension","f":2,"m":["erector_spinae"],"n":["gluteus_maximus","hamstrings"],"l":1},
"Levantamento terra parcial":{"g":"Costas","q":"Barra","p":["Com a barra apoiada na altura dos joelhos, segure firme.","Suba estendendo o quadril com as costas retas.","Desça com controle."],"x":"Arredondar as costas.","i":"rack-pull","f":2,"m":["erector_spinae","gluteus_maximus","hamstrings","trapezius"],"n":["forearm_flexors","latissimus_dorsi"],"l":1},
"Cadeira extensora unilateral":{"g":"Quadríceps","q":"Máquina","p":["Ajuste o apoio acima do tornozelo.","Estenda uma perna até contrair a coxa.","Desça devagar e troque."],"x":"Soltar o peso na descida.","i":"single-leg-extension","f":2,"m":["quadriceps"],"n":[],"l":1},
"Leg press horizontal":{"g":"Quadríceps","q":"Máquina","p":["Sente com as costas e o quadril apoiados.","Empurre até quase estender os joelhos.","Volte com controle."],"x":"Travar os joelhos no final.","i":"horizontal-leg-press","f":2,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1},
"Leg press unilateral":{"g":"Quadríceps","q":"Máquina","p":["Apoie um pé no centro da plataforma.","Desça com controle.","Empurre sem travar o joelho e troque."],"x":"Deixar o joelho cair para dentro.","i":"single-leg-press","f":2,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1},
"Leg press pés juntos":{"g":"Quadríceps","q":"Máquina","p":["Apoie os pés próximos no centro da plataforma.","Desça sem tirar o quadril do encosto.","Empurre com o pé inteiro."],"x":"Tirar a lombar do encosto.","i":"close-stance-leg-press","f":2,"m":["quadriceps"],"n":["gluteus_maximus","hamstrings"],"l":1},
"Agachamento búlgaro no Smith":{"g":"Quadríceps","q":"Smith","p":["Apoie o pé de trás no banco, com a barra nos ombros.","Desça dobrando o joelho da frente.","Suba empurrando o chão."],"x":"Deixar o joelho cair para dentro.","i":"smith-machine-bulgarian-split","f":2,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1},
"Afundo no Smith":{"g":"Quadríceps","q":"Smith","p":["Com a barra nos ombros, dê um passo à frente.","Desça os dois joelhos.","Suba sem tirar os pés do lugar."],"x":"Inclinar o tronco para a frente.","i":"smith-machine-split-squat","f":2,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1},
"Afundo com barra":{"g":"Quadríceps","q":"Barra","p":["Com a barra no trapézio, dê um passo à frente.","Desça até o joelho de trás chegar perto do chão.","Suba e troque de perna."],"x":"Dar um passo curto demais.","i":"barbell-lunge","f":2,"m":["gluteus_maximus","quadriceps"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":1},
"Afundo para trás com halteres":{"g":"Quadríceps","q":"Halteres","p":["Segure os halteres ao lado do corpo.","Dê um passo para trás e desça.","Volte empurrando com a perna da frente."],"x":"Apoiar o peso na perna de trás.","i":"reverse-lunge","f":2,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1},
"Agachamento com pausa":{"g":"Quadríceps","q":"Barra","p":["Desça como no agachamento livre.","Segure dois segundos embaixo.","Suba com força."],"x":"Relaxar o tronco na pausa.","i":"pause-squat","f":2,"m":["gluteus_maximus","quadriceps"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":1},
"Sissy squat":{"g":"Quadríceps","q":"Peso do corpo","p":["Segure em algo firme e suba na ponta dos pés.","Leve os joelhos à frente inclinando o corpo para trás.","Volte contraindo a coxa."],"x":"Dobrar o quadril. Evite se tiver dor no joelho.","i":"sissy-squat","f":2,"m":["quadriceps"],"n":["hip_flexors","rectus_abdominis"],"l":1},
"Agachamento sem peso":{"g":"Quadríceps","q":"Peso do corpo","p":["Pés na largura dos ombros.","Desça levando o quadril para trás.","Suba empurrando o chão."],"x":"Tirar os calcanhares do chão.","i":"bodyweight-squat","f":2,"m":["gluteus_maximus","quadriceps"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":1},
"Agachamento na parede":{"g":"Quadríceps","q":"Peso do corpo","p":["Encoste as costas na parede.","Desça até os joelhos ficarem em 90°.","Segure até o fim do tempo."],"x":"Apoiar as mãos nas coxas.","i":"wall-sit","f":1,"m":["gluteus_maximus","quadriceps"],"n":["hamstrings"],"l":1,"u":"seg"},
"Stiff no Smith":{"g":"Posterior","q":"Smith","p":["Segure a barra à frente das coxas.","Desça levando o quadril para trás, costas retas.","Suba contraindo os glúteos."],"x":"Arredondar as costas.","i":"smith-machine-rdl","f":2,"m":["hamstrings"],"n":["erector_spinae","gluteus_maximus","trapezius"],"l":1},
"Stiff unilateral com halter":{"g":"Posterior","q":"Halteres","p":["Apoie em uma perna com o joelho levemente dobrado.","Incline o tronco levando a outra perna para trás.","Volte contraindo o glúteo."],"x":"Girar o quadril.","i":"single-leg-romanian-deadlift","f":2,"m":["gluteus_maximus","hamstrings"],"n":["erector_spinae","gluteus_medius"],"l":1},
"Flexão nórdica":{"g":"Posterior","q":"Peso do corpo","p":["De joelhos, prenda os tornozelos.","Desça o corpo reto o mais devagar que conseguir.","Use as mãos para ajudar a voltar."],"x":"Dobrar o quadril na descida.","i":"nordic-hamstring-curl","f":2,"m":["hamstrings"],"n":["gastrocnemius","gluteus_maximus"],"l":1},
"Flexora na bola":{"g":"Posterior","q":"Bola","p":["Deitado, apoie os calcanhares na bola e suba o quadril.","Puxe a bola em direção ao corpo.","Volte devagar com o quadril alto."],"x":"Deixar o quadril cair.","i":"ball-leg-curl","f":2,"m":["hamstrings"],"n":["gastrocnemius","gluteus_maximus"],"l":1},
"Bom dia no Smith":{"g":"Posterior","q":"Smith","p":["Com a barra no trapézio, joelhos levemente dobrados.","Incline o tronco levando o quadril para trás.","Suba com as costas retas."],"x":"Arredondar as costas.","i":"smith-machine-good-morning","f":2,"m":["erector_spinae","hamstrings"],"n":["gluteus_maximus"],"l":1},
"Elevação pélvica na máquina":{"g":"Glúteos","q":"Máquina","p":["Apoie as costas e prenda o cinto ou apoio no quadril.","Suba o quadril até alinhar o tronco.","Segure um instante e desça."],"x":"Arquear a lombar no alto.","i":"plate-loaded-glute-drive","f":2,"m":["gluteus_maximus"],"n":["gluteus_medius","hamstrings","quadriceps"],"l":1},
"Elevação pélvica com halter":{"g":"Glúteos","q":"Halteres","p":["Apoie as costas no banco e o halter no quadril.","Suba até alinhar o tronco.","Desça devagar."],"x":"Empurrar com a ponta dos pés.","i":"dumbbell-hip-thrust","f":2,"m":["gluteus_maximus"],"n":["hamstrings","quadriceps"],"l":1},
"Elevação pélvica unilateral":{"g":"Glúteos","q":"Banco","p":["Apoie as costas no banco e tire um pé do chão.","Suba o quadril com a outra perna.","Desça devagar e troque."],"x":"Deixar o quadril cair para um lado.","i":"single-leg-hip-thrust","f":2,"m":["gluteus_maximus"],"n":["gluteus_medius","hamstrings","quadriceps"],"l":1},
"Pull through na polia":{"g":"Glúteos","q":"Polia","p":["De costas para a polia baixa, passe a corda entre as pernas.","Leve o quadril para trás.","Volte contraindo os glúteos."],"x":"Puxar com os braços.","i":"cable-pull-through","f":2,"m":["gluteus_maximus","hamstrings"],"n":["erector_spinae"],"l":1},
"Leg press pés altos":{"g":"Glúteos","q":"Máquina","p":["Apoie os pés na parte alta da plataforma.","Desça com controle.","Empurre com os calcanhares."],"x":"Tirar o quadril do encosto.","i":"high-foot-leg-press","f":2,"m":["gluteus_maximus"],"n":["hamstrings","quadriceps"],"l":1},
"Leg press pés afastados":{"g":"Glúteos","q":"Máquina","p":["Apoie os pés afastados, pontas para fora.","Desça com os joelhos na direção dos pés.","Empurre sem travar."],"x":"Deixar os joelhos caírem para dentro.","i":"wide-stance-leg-press","f":2,"m":["adductors"],"n":["gluteus_maximus","hamstrings","quadriceps"],"l":1},
"Caminhada lateral com elástico":{"g":"Glúteos","q":"Elástico","p":["Coloque o elástico acima dos joelhos e dobre um pouco as pernas.","Dê passos para o lado sem perder a tensão.","Volte para o outro lado."],"x":"Deixar os joelhos fecharem.","i":"banded-lateral-walk","f":2,"m":["gluteus_medius"],"n":["gluteus_maximus","quadriceps"],"l":1},
"Abdução sentado com elástico":{"g":"Glúteos","q":"Elástico","p":["Sentado, coloque o elástico acima dos joelhos.","Abra os joelhos contra o elástico.","Volte devagar."],"x":"Inclinar o corpo para ajudar.","i":"banded-seated-hip-abduction","f":2,"m":["gluteus_medius"],"n":["gluteus_maximus"],"l":1},
"Glúteo quatro apoios":{"g":"Glúteos","q":"Peso do corpo","p":["Apoie mãos e joelhos no chão.","Leve uma perna para trás e para cima.","Desça devagar e repita."],"x":"Arquear a lombar.","i":"glute-kickback","f":2,"m":["gluteus_maximus"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":1},
"Abdominal na máquina":{"g":"Abdômen","q":"Máquina","p":["Sente e segure as alças.","Feche o tronco aproximando o peito do quadril.","Volte devagar."],"x":"Puxar com os braços.","i":"machine-seated-crunch","f":2,"m":["rectus_abdominis"],"n":["obliques","transverse_abdominis"],"l":1},
"Abdominal no banco declinado":{"g":"Abdômen","q":"Banco","p":["Prenda os pés no banco declinado.","Suba o tronco contraindo o abdômen.","Desça devagar."],"x":"Puxar o pescoço com as mãos.","i":"decline-crunch","f":2,"m":["rectus_abdominis"],"n":["hip_flexors","obliques"],"l":1},
"Elevação de joelhos na barra":{"g":"Abdômen","q":"Barra fixa","p":["Pendurado, segure firme na barra.","Suba os joelhos em direção ao peito.","Desça devagar."],"x":"Balançar o corpo.","i":"hanging-knee-raise","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["forearm_flexors","obliques"],"l":1},
"Elevação de joelhos na paralela":{"g":"Abdômen","q":"Paralela","p":["Apoie os antebraços e as costas no encosto.","Suba os joelhos em direção ao peito.","Desça devagar."],"x":"Usar impulso.","i":"captains-chair-knee-raise","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["obliques","transverse_abdominis"],"l":1},
"Elevação de pernas deitado":{"g":"Abdômen","q":"Peso do corpo","p":["Deitado, mãos ao lado do corpo.","Suba as pernas quase estendidas.","Desça sem tirar a lombar do chão."],"x":"Arquear a lombar.","i":"lying-leg-raise","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["obliques","transverse_abdominis"],"l":1},
"Abdominal completo":{"g":"Abdômen","q":"Peso do corpo","p":["Deitado, joelhos dobrados.","Suba o tronco até sentar.","Desça devagar."],"x":"Puxar o pescoço.","i":"sit-ups","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["obliques"],"l":1},
"Abdominal canivete":{"g":"Abdômen","q":"Peso do corpo","p":["Deitado, estenda braços e pernas.","Suba os dois ao mesmo tempo até quase se tocarem.","Desça com controle."],"x":"Cair de uma vez na descida.","i":"v-ups","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["obliques","transverse_abdominis"],"l":1},
"Pallof press na polia":{"g":"Abdômen","q":"Polia","p":["De lado para a polia, segure a alça no peito.","Estenda os braços sem deixar o tronco girar.","Volte e repita do outro lado."],"x":"Deixar o quadril girar.","i":"cable-pallof-press","f":2,"m":["obliques","transverse_abdominis"],"n":["anterior_deltoid","erector_spinae","gluteus_medius","rectus_abdominis"],"l":1},
"Inclinação lateral com halter":{"g":"Abdômen","q":"Halteres","p":["Segure um halter em uma mão.","Incline o tronco para o lado do peso.","Volte e troque de lado."],"x":"Inclinar para a frente.","i":"dumbbell-side-bend","f":2,"m":["obliques"],"n":["erector_spinae","transverse_abdominis"],"l":1},
"Escalador":{"g":"Abdômen","q":"Peso do corpo","p":["Fique na posição de flexão.","Traga um joelho de cada vez em direção ao peito.","Mantenha o quadril baixo."],"x":"Subir o quadril.","i":"mountain-climbers","f":2,"m":["hip_flexors","rectus_abdominis"],"n":["obliques","quadriceps"],"l":1,"u":"seg"},
"Dead bug":{"g":"Abdômen","q":"Peso do corpo","p":["Deitado, braços para cima e joelhos em 90°.","Estenda o braço e a perna opostos.","Volte e troque de lado."],"x":"Tirar a lombar do chão.","i":"dead-bug","f":2,"m":["rectus_abdominis","transverse_abdominis"],"n":["hip_flexors"],"l":1}});
/* desenhos próprios: antes usavam a imagem de outro exercício */
for(const[n,i]of Object.entries({"Crossover no cabo baixo": "cable-low-fly", "Flexora ajoelhado na máquina": "kneeling-machine-leg-curl", "Flexora em pé": "standing-machine-leg-curl", "Rosca de punho por trás com barra": "behind-back-wrist-curl", "Tríceps no cabo com pegada supinada": "supinated-tricep-pushdown", "Puxada alta na máquina": "machine-lat-pulldown", "Glúteo máquina": "machine-glute-kickback", "Panturrilha no leg press": "leg-press-calf-raise"}))Object.assign(window.EXS[n],{i,f:2,l:1,a:''});
/* v = movimento completo animado */
Object.assign(window.EXS['Tríceps no cabo com pegada supinada'],{v:1,p:['De frente para a polia alta, segure a barra com as palmas para cima, na altura do peito.','Com os cotovelos colados ao corpo, desça a barra até esticar os braços.','Segure um instante e volte devagar até a altura do peito.'],x:'Afastar os cotovelos do corpo ou dobrar os punhos.'});
/* 60 exercícios novos (dez/2026), imagens RepDB */
Object.assign(window.EXS,{"Supino reto com pegada aberta":{"g":"Peito","q":"Barra","p":["Deite no banco e segure a barra bem mais aberta que os ombros.","Desça a barra até encostar de leve no meio do peito.","Empurre para cima sem travar os cotovelos."],"x":"Abrir os cotovelos a 90° e forçar o ombro.","i":"wide-grip-bench-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":2},
"Supino reto com pausa":{"g":"Peito","q":"Barra","p":["Deite no banco com as escápulas juntas e os pés firmes.","Desça a barra até o peito e pare 1 a 2 segundos.","Empurre forte para cima sem quicar."],"x":"Deixar a barra afundar ou quicar no peito.","i":"paused-bench-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":2},
"Supino no chão com barra":{"g":"Peito","q":"Barra","p":["Deite no chão sob a barra, joelhos dobrados.","Desça a barra até os braços encostarem no chão.","Pare um instante e empurre para cima."],"x":"Bater os cotovelos no chão com força.","i":"floor-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":2},
"Supino no chão com halteres":{"g":"Peito","q":"Halteres","p":["Deite no chão com um halter em cada mão, sobre o peito.","Desça até os braços tocarem o chão.","Pare um instante e empurre os halteres para cima."],"x":"Deixar os halteres caírem para os lados.","i":"dumbbell-floor-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":2},
"Supino unilateral com halter":{"g":"Peito","q":"Halteres","p":["Deite no banco com um halter em uma mão e a outra no quadril.","Desça o halter até a linha do peito.","Empurre para cima sem girar o tronco e troque de lado."],"x":"Deixar o corpo tombar para o lado do peso.","i":"single-arm-dumbbell-bench-press","f":2,"m":["pectoralis_major","triceps_brachii"],"n":["anterior_deltoid","obliques","serratus_anterior"],"l":2},
"Supino declinado no Smith":{"g":"Peito","q":"Smith","p":["Prenda os pés no banco declinado sob a barra do Smith.","Destrave e desça a barra até a parte de baixo do peito.","Empurre para cima e trave a barra ao terminar."],"x":"Descer a barra até o pescoço.","i":"smith-machine-decline-bench-press","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","triceps_brachii"],"l":2},
"Paralelas com peso":{"g":"Peito","q":"Paralela","p":["Prenda o peso no cinto e suba nas paralelas com os braços esticados.","Incline o tronco à frente e desça até os ombros ficarem na altura dos cotovelos.","Empurre para cima até esticar os braços."],"x":"Descer fundo demais e forçar o ombro.","i":"weighted-dips","f":2,"m":["pectoralis_major","triceps_brachii"],"n":["anterior_deltoid"],"l":2},
"Mergulho na barra reta":{"g":"Peito","q":"Barra fixa","p":["Apoie as mãos na barra reta, braços esticados e corpo à frente.","Dobre os cotovelos e desça o peito até perto da barra.","Empurre para cima até esticar os braços."],"x":"Balançar as pernas para subir.","i":"straight-bar-dips","f":2,"m":["pectoralis_major"],"n":["triceps_brachii"],"l":2},
"Flexão com mãos afastadas":{"g":"Peito","q":"Peso do corpo","p":["Apoie as mãos bem mais abertas que os ombros.","Desça o peito até perto do chão com o corpo reto.","Empurre o chão e suba."],"x":"Deixar o quadril cair.","i":"wide-grip-push-ups","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","serratus_anterior","triceps_brachii"],"l":2},
"Flexão com déficit":{"g":"Peito","q":"Peso do corpo","p":["Apoie as mãos em dois apoios baixos, como anilhas ou blocos.","Desça o peito abaixo da linha das mãos.","Empurre para cima com o corpo reto."],"x":"Descer além do que o ombro aguenta.","i":"deficit-push-ups","f":2,"m":["pectoralis_major"],"n":["anterior_deltoid","serratus_anterior","triceps_brachii"],"l":2},
"Remada curvada no cabo":{"g":"Costas","q":"Polia","p":["Segure a barra da polia baixa e incline o tronco à frente, costas retas.","Puxe a barra até a barriga, juntando as escápulas.","Volte devagar até esticar os braços."],"x":"Arredondar as costas.","i":"cable-bent-over-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","posterior_deltoid"],"l":2},
"Remada ajoelhado no cabo":{"g":"Costas","q":"Polia","p":["Ajoelhe de frente para a polia e segure o puxador.","Puxe até a altura da barriga, com os cotovelos junto ao corpo.","Volte devagar sem jogar o tronco para trás."],"x":"Usar o balanço do tronco para puxar.","i":"kneeling-cable-row","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","posterior_deltoid","rhomboids","trapezius"],"l":2},
"Remada renegada":{"g":"Costas","q":"Halteres","p":["Fique em prancha com as mãos nos halteres e os pés afastados.","Puxe um halter até a cintura sem girar o quadril.","Apoie de volta e troque de lado."],"x":"Girar o quadril a cada puxada.","i":"renegade-row","f":2,"m":["latissimus_dorsi","rhomboids"],"n":["biceps_brachii","obliques","rectus_abdominis"],"l":2},
"Pullover com barra":{"g":"Costas","q":"Barra","p":["Deite no banco e segure a barra sobre o peito, cotovelos levemente dobrados.","Leve a barra para trás da cabeça até sentir alongar.","Volte até a linha do peito."],"x":"Dobrar e esticar os cotovelos durante o movimento.","i":"barbell-pullover","f":2,"m":["latissimus_dorsi","pectoralis_major"],"n":["triceps_brachii"],"l":2},
"Pullover com anilha":{"g":"Costas","q":"Anilha","p":["Deite no banco segurando a anilha com as duas mãos sobre o peito.","Leve a anilha para trás da cabeça com os braços quase esticados.","Volte até a linha do peito."],"x":"Arquear muito a lombar.","i":"plate-pullover","f":2,"m":["latissimus_dorsi","pectoralis_major"],"n":["serratus_anterior","triceps_brachii"],"l":2},
"Puxada por trás":{"g":"Costas","q":"Máquina","p":["Sente na puxada e segure a barra aberta.","Puxe a barra até a nuca, com a cabeça levemente à frente.","Volte devagar até esticar os braços."],"x":"Forçar o pescoço para a frente. Se doer o ombro, faça a puxada pela frente.","i":"behind-the-neck-lat-pulldown","f":2,"m":["latissimus_dorsi"],"n":["posterior_deltoid","rhomboids","trapezius"],"l":2},
"Barra fixa com pegada fechada":{"g":"Costas","q":"Barra fixa","p":["Segure a barra com as mãos próximas.","Puxe até o queixo passar a barra.","Desça devagar até esticar os braços."],"x":"Balançar o corpo para subir.","i":"close-grip-pull-ups","f":2,"m":["latissimus_dorsi","biceps_brachii"],"n":["rhomboids"],"l":2},
"Barra fixa negativa":{"g":"Costas","q":"Barra fixa","p":["Suba com ajuda de um banco até o queixo passar a barra.","Desça o mais devagar que conseguir, uns 3 a 5 segundos.","Volte ao banco e repita."],"x":"Soltar o corpo de uma vez.","i":"negative-pull-ups","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","forearm_flexors","posterior_deltoid","rhomboids"],"l":2},
"Barra fixa com peso":{"g":"Costas","q":"Barra fixa","p":["Prenda o peso no cinto e segure a barra.","Puxe até o queixo passar a barra.","Desça com controle até esticar os braços."],"x":"Usar peso que faz você encurtar o movimento.","i":"weighted-pull-up","f":2,"m":["latissimus_dorsi"],"n":["biceps_brachii","posterior_deltoid","rhomboids","trapezius"],"l":2},
"Levantamento terra com halteres":{"g":"Costas","q":"Halteres","p":["Fique em pé com um halter de cada lado dos pés.","Dobre quadril e joelhos, costas retas, e segure os halteres.","Suba empurrando o chão até ficar ereto."],"x":"Arredondar as costas para pegar o peso.","i":"dumbbell-deadlift","f":2,"m":["erector_spinae","gluteus_maximus","hamstrings"],"n":["latissimus_dorsi","quadriceps","trapezius"],"l":2},
"Levantamento terra com déficit":{"g":"Costas","q":"Barra","p":["Suba numa anilha ou plataforma baixa com a barra sobre os pés.","Segure a barra com as costas retas e o peito aberto.","Suba empurrando o chão e estenda o quadril no final."],"x":"Arredondar a lombar no começo da subida.","i":"deficit-deadlift","f":2,"m":["erector_spinae","gluteus_maximus","hamstrings"],"n":["latissimus_dorsi","quadriceps","trapezius"],"l":2},
"Super-homem":{"g":"Costas","q":"Peso do corpo","p":["Deite de barriga para baixo com os braços esticados à frente.","Tire braços, peito e pernas do chão ao mesmo tempo.","Segure um instante e desça devagar."],"x":"Jogar a cabeça para trás.","i":"superman","f":2,"m":["erector_spinae","gluteus_maximus"],"n":["hamstrings"],"l":2},
"Desenvolvimento unilateral com halter":{"g":"Ombros","q":"Halteres","p":["Em pé ou sentado, segure um halter na altura do ombro.","Empurre para cima até esticar o braço.","Desça devagar e troque de lado."],"x":"Inclinar o tronco para o lado.","i":"one-arm-dumbbell-shoulder-press","f":2,"m":["anterior_deltoid","triceps_brachii"],"n":["lateral_deltoid","obliques","serratus_anterior","trapezius"],"l":2},
"Desenvolvimento por trás":{"g":"Ombros","q":"Barra","p":["Sente com a barra apoiada atrás da nuca, pegada aberta.","Empurre a barra para cima até esticar os braços.","Desça devagar até a altura das orelhas."],"x":"Descer a barra até a nuca. Se doer o ombro, faça pela frente.","i":"behind-the-neck-press","f":2,"m":["anterior_deltoid","lateral_deltoid"],"n":["trapezius","triceps_brachii"],"l":2},
"Push press com barra":{"g":"Ombros","q":"Barra","p":["Segure a barra na frente dos ombros, pés na largura do quadril.","Dobre um pouco os joelhos e use o impulso das pernas.","Empurre a barra para cima e desça com controle."],"x":"Arquear a lombar no final.","i":"push-press","f":2,"m":["anterior_deltoid","lateral_deltoid"],"n":["quadriceps","triceps_brachii"],"l":2},
"Elevação lateral deitado de lado":{"g":"Ombros","q":"Halteres","p":["Deite de lado no banco inclinado, halter na mão de cima.","Suba o braço de lado até a linha do ombro.","Desça devagar e troque de lado."],"x":"Subir o braço acima do ombro.","i":"side-lying-lateral-raise","f":2,"m":["lateral_deltoid"],"n":["trapezius"],"l":2},
"Remada para ombro posterior com barra":{"g":"Ombros","q":"Barra","p":["Incline o tronco à frente e segure a barra aberta.","Puxe a barra até o peito, cotovelos bem abertos.","Desça devagar."],"x":"Fechar os cotovelos junto ao corpo, o que puxa com as costas.","i":"barbell-rear-delt-row","f":2,"m":["posterior_deltoid"],"n":["latissimus_dorsi","rhomboids","trapezius"],"l":2},
"Tríceps testa com barra":{"g":"Tríceps","q":"Barra","p":["Deite no banco com a barra reta sobre o peito, braços esticados.","Dobre só os cotovelos e desça a barra até a testa.","Estique os braços de volta."],"x":"Abrir os cotovelos.","i":"skull-crusher","f":2,"m":["triceps_brachii"],"n":[],"l":2},
"Supino fechado com halteres":{"g":"Tríceps","q":"Halteres","p":["Deite com os halteres encostados um no outro sobre o peito.","Desça mantendo os cotovelos junto ao corpo.","Empurre para cima sem separar os halteres."],"x":"Abrir os cotovelos.","i":"close-grip-db-bench-press","f":2,"m":["triceps_brachii"],"n":["anterior_deltoid","pectoralis_major"],"l":2},
"Supino inclinado fechado":{"g":"Tríceps","q":"Barra","p":["Deite no banco inclinado e segure a barra na largura dos ombros.","Desça a barra até a parte de cima do peito, cotovelos junto ao corpo.","Empurre para cima até esticar os braços."],"x":"Pegada fechada demais, forçando os punhos.","i":"close-grip-incline-bench","f":2,"m":["triceps_brachii"],"n":["anterior_deltoid","pectoralis_major"],"l":2},
"Agachamento no caixote com barra":{"g":"Quadríceps","q":"Barra","p":["Barra nas costas, fique em pé na frente de um caixote ou banco.","Desça até sentar de leve no caixote, sem relaxar.","Suba empurrando o chão."],"x":"Despencar no caixote.","i":"barbell-box-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["adductors","erector_spinae","hamstrings"],"l":2},
"Agachamento com calcanhar elevado":{"g":"Quadríceps","q":"Barra","p":["Apoie os calcanhares numa anilha ou calço, barra nas costas.","Desça com os joelhos indo à frente e o tronco reto.","Suba empurrando o chão."],"x":"Tirar os calcanhares do apoio.","i":"heel-elevated-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["adductors","erector_spinae","hamstrings"],"l":2},
"Agachamento frontal no Smith":{"g":"Quadríceps","q":"Smith","p":["Apoie a barra do Smith na frente dos ombros, cotovelos altos.","Desça com o tronco reto até as coxas ficarem paralelas ao chão.","Suba empurrando o chão."],"x":"Deixar os cotovelos caírem.","i":"smith-machine-front-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":2},
"Agachamento frontal com halteres":{"g":"Quadríceps","q":"Halteres","p":["Apoie um halter em cada ombro, cotovelos à frente.","Desça com o tronco reto.","Suba empurrando o chão."],"x":"Inclinar o tronco à frente.","i":"dumbbell-front-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["erector_spinae","hamstrings","rectus_abdominis"],"l":2},
"Agachamento com halteres":{"g":"Quadríceps","q":"Halteres","p":["Fique em pé com um halter em cada mão, braços ao lado do corpo.","Desça como se fosse sentar, costas retas.","Suba empurrando o chão."],"x":"Joelhos caindo para dentro.","i":"db-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["hamstrings"],"l":2},
"Agachamento Zercher":{"g":"Quadríceps","q":"Barra","p":["Segure a barra na dobra dos cotovelos, junto ao peito.","Desça com o tronco reto até as coxas ficarem paralelas ao chão.","Suba empurrando o chão."],"x":"Arredondar as costas.","i":"zercher-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["biceps_brachii","erector_spinae","hamstrings"],"l":2},
"Afundo parado com halteres":{"g":"Quadríceps","q":"Halteres","p":["Fique com uma perna à frente e outra atrás, halteres nas mãos.","Desça o joelho de trás em direção ao chão.","Suba sem mexer os pés e troque de perna no final."],"x":"Joelho da frente caindo para dentro.","i":"dumbbell-split-squat","f":2,"m":["quadriceps","gluteus_maximus"],"n":["gluteus_medius","hamstrings"],"l":2},
"Afundo para trás com barra":{"g":"Quadríceps","q":"Barra","p":["Barra nas costas, pés juntos.","Dê um passo para trás e desça o joelho de trás perto do chão.","Volte à posição inicial e alterne as pernas."],"x":"Inclinar o tronco à frente.","i":"barbell-reverse-lunge","f":2,"m":["quadriceps","gluteus_maximus"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":2},
"Afundo lateral":{"g":"Quadríceps","q":"Peso do corpo","p":["Fique em pé com os pés juntos.","Dê um passo largo para o lado e dobre esse joelho, outra perna esticada.","Empurre o chão para voltar e alterne."],"x":"Tirar o calcanhar do chão.","i":"side-lunge","f":2,"m":["quadriceps","gluteus_maximus"],"n":["gluteus_medius","hamstrings","hip_flexors"],"l":2},
"Empurrar trenó":{"g":"Quadríceps","q":"Trenó","p":["Segure as hastes do trenó com o corpo inclinado à frente.","Empurre com passos curtos e firmes.","Mantenha o ritmo até o fim da distância."],"x":"Arredondar as costas.","i":"sled-push","f":1,"m":["quadriceps","gastrocnemius","gluteus_maximus"],"n":["hamstrings","rectus_abdominis","triceps_brachii"],"l":2},
"Nórdico reverso":{"g":"Quadríceps","q":"Peso do corpo","p":["Ajoelhe com o tronco reto e os pés presos ou apoiados.","Incline o corpo para trás devagar, sem dobrar o quadril.","Volte usando a frente das coxas."],"x":"Dobrar o quadril para facilitar.","i":"reverse-nordic-curl","f":2,"m":["quadriceps"],"n":["hip_flexors","rectus_abdominis"],"l":2},
"Agachamento sumô com barra":{"g":"Glúteos","q":"Barra","p":["Barra nas costas, pés bem afastados e pontas para fora.","Desça com o tronco reto e os joelhos na direção dos pés.","Suba empurrando o chão e contraia os glúteos."],"x":"Joelhos caindo para dentro.","i":"sumo-squat","f":2,"m":["gluteus_maximus","quadriceps"],"n":["erector_spinae","gluteus_medius","hamstrings"],"l":2},
"Ponte de glúteos com barra":{"g":"Glúteos","q":"Barra","p":["Deite no chão com a barra sobre o quadril e os joelhos dobrados.","Suba o quadril até alinhar com os joelhos.","Segure um instante e desça devagar."],"x":"Arquear a lombar em vez de subir com o glúteo.","i":"barbell-glute-bridge","f":2,"m":["gluteus_maximus"],"n":["hamstrings"],"l":2},
"Ponte de glúteos unilateral":{"g":"Glúteos","q":"Peso do corpo","p":["Deite com um pé no chão e a outra perna esticada para cima.","Suba o quadril empurrando com o pé apoiado.","Desça devagar e troque de perna."],"x":"Deixar o quadril cair para um lado.","i":"single-leg-glute-bridge","f":2,"m":["gluteus_maximus"],"n":["erector_spinae","hamstrings"],"l":2},
"Abdução em quatro apoios":{"g":"Glúteos","q":"Peso do corpo","p":["Fique em quatro apoios, mãos sob os ombros.","Abra uma perna dobrada para o lado até a altura do quadril.","Desça devagar e troque de lado."],"x":"Girar o tronco junto.","i":"fire-hydrant","f":2,"m":["abductors","gluteus_medius"],"n":["gluteus_maximus","transverse_abdominis"],"l":2},
"Abdução deitado com joelhos dobrados":{"g":"Glúteos","q":"Peso do corpo","p":["Deite de lado com os joelhos dobrados e os pés juntos.","Abra o joelho de cima sem separar os pés.","Feche devagar e troque de lado."],"x":"Rolar o quadril para trás.","i":"clamshells","f":2,"m":["abductors","gluteus_medius"],"n":["gluteus_maximus"],"l":2},
"Abdução de quadril deitado de lado":{"g":"Glúteos","q":"Peso do corpo","p":["Deite de lado com as pernas esticadas.","Suba a perna de cima, com o pé reto.","Desça devagar e troque de lado."],"x":"Girar o pé para cima.","i":"side-lying-hip-abduction","f":2,"m":["abductors","gluteus_medius"],"n":[],"l":2},
"Adução de quadril deitado de lado":{"g":"Glúteos","q":"Peso do corpo","p":["Deite de lado e apoie o pé de cima à frente.","Suba a perna de baixo, esticada.","Desça devagar e troque de lado."],"x":"Balançar a perna.","i":"side-lying-hip-adduction","f":2,"m":["adductors"],"n":[],"l":2},
"Pés na barra":{"g":"Abdômen","q":"Barra fixa","p":["Pendure-se na barra com os braços esticados.","Suba as pernas até os pés tocarem a barra.","Desça devagar, sem balançar."],"x":"Usar o balanço do corpo.","i":"toes-to-bar","f":2,"m":["rectus_abdominis","hip_flexors"],"n":["forearm_flexors","latissimus_dorsi","obliques"],"l":2},
"Dragon flag":{"g":"Abdômen","q":"Peso do corpo","p":["Deite no banco e segure firme atrás da cabeça.","Suba o corpo reto, apoiado só nos ombros.","Desça devagar sem dobrar o quadril."],"x":"Dobrar o quadril ao descer.","i":"dragon-flag","f":2,"m":["rectus_abdominis"],"n":["erector_spinae","hip_flexors","obliques","transverse_abdominis"],"l":2},
"Abdominal no banco puxando as pernas":{"g":"Abdômen","q":"Peso do corpo","p":["Sente na ponta do banco, mãos atrás e pernas esticadas.","Traga os joelhos ao peito inclinando o tronco à frente.","Estique as pernas de volta."],"x":"Encostar os pés no chão entre as repetições.","i":"bench-leg-pull-in","f":2,"m":["rectus_abdominis"],"n":["hip_flexors","obliques"],"l":2},
"Abdominal cruzado":{"g":"Abdômen","q":"Peso do corpo","p":["Deite com uma mão atrás da cabeça e os joelhos dobrados.","Suba o tronco levando o cotovelo ao joelho oposto.","Desça devagar e troque de lado."],"x":"Puxar o pescoço com a mão.","i":"cross-body-crunch","f":2,"m":["obliques"],"n":["rectus_abdominis"],"l":2},
"Abdominal tocando os calcanhares":{"g":"Abdômen","q":"Peso do corpo","p":["Deite com os joelhos dobrados e os ombros levemente fora do chão.","Incline o tronco para o lado e toque o calcanhar.","Alterne os lados."],"x":"Apoiar a cabeça no chão entre as repetições.","i":"heel-touches","f":2,"m":["rectus_abdominis","obliques"],"n":[],"l":2},
"Batida de pernas":{"g":"Abdômen","q":"Peso do corpo","p":["Deite com as pernas esticadas e um pouco acima do chão.","Suba e desça as pernas alternando, em movimentos curtos.","Mantenha a lombar no chão."],"x":"Tirar a lombar do chão.","i":"flutter-kicks","f":2,"m":["rectus_abdominis","hip_flexors"],"n":["transverse_abdominis"],"l":2},
"Tesoura":{"g":"Abdômen","q":"Peso do corpo","p":["Deite com as pernas esticadas e um pouco acima do chão.","Cruze uma perna sobre a outra, alternando.","Mantenha a lombar no chão."],"x":"Prender a respiração.","i":"scissor-kicks","f":2,"m":["rectus_abdominis","hip_flexors"],"n":["obliques","transverse_abdominis"],"l":2},
"Prancha com joelho ao peito":{"g":"Abdômen","q":"Peso do corpo","p":["Fique em prancha alta, mãos sob os ombros.","Traga um joelho em direção ao peito.","Volte e alterne."],"x":"Subir o quadril.","i":"plank-knee-tuck","f":2,"m":["rectus_abdominis","hip_flexors"],"n":["anterior_deltoid","obliques","serratus_anterior","transverse_abdominis"],"l":2},
"Canoa":{"g":"Abdômen","q":"Peso do corpo","p":["Deite de costas e tire ombros e pernas do chão.","Braços esticados atrás da cabeça e lombar colada no chão.","Segure o tempo indicado."],"x":"Deixar a lombar sair do chão.","i":"hollow-body-hold","f":1,"m":["rectus_abdominis"],"n":["hip_flexors","obliques","transverse_abdominis"],"l":2,"u":"seg"},
"Roda abdominal com barra":{"g":"Abdômen","q":"Barra","p":["Ajoelhe com as mãos na barra carregada com anilhas redondas.","Role a barra à frente o máximo que conseguir com as costas retas.","Volte usando o abdômen."],"x":"Deixar a lombar afundar.","i":"barbell-ab-rollout","f":2,"m":["rectus_abdominis"],"n":["latissimus_dorsi","obliques","transverse_abdominis"],"l":2},
"Prancha Copenhagen":{"g":"Abdômen","q":"Banco","p":["Deite de lado e apoie a perna de cima no banco.","Suba o quadril até o corpo ficar reto.","Segure o tempo e troque de lado."],"x":"Deixar o quadril cair.","i":"copenhagen-plank","f":1,"m":["adductors","obliques"],"n":["gluteus_medius","transverse_abdominis"],"l":2},
"Perdigueiro":{"g":"Abdômen","q":"Peso do corpo","p":["Fique em quatro apoios, mãos sob os ombros.","Estique um braço e a perna oposta ao mesmo tempo.","Volte e troque de lado."],"x":"Girar o quadril.","i":"bird-dog","f":2,"m":["erector_spinae","transverse_abdominis"],"n":["gluteus_maximus"],"l":2}});
/* trocas preferidas: aparecem primeiro em Trocar */
Object.assign(window.EXS['Panturrilha em pé'],{t:['Panturrilha sentado','Panturrilha no leg press','Panturrilha no Smith']});Object.assign(window.EXS['Panturrilha sentado'],{t:['Panturrilha em pé','Panturrilha no leg press']});
/* imagens do personagem do usuário (animadas) */
Object.assign(window.EXS['Puxada frontal'],{i:'puxada-frontal-seu2',f:1,l:2,a:'',bg:'#171717'});
Object.assign(window.EXS['Elevação lateral'],{i:'elevacao-lateral-seu',f:1,l:2,a:'',bg:'#191919'});
Object.assign(window.EXS['Pulldown com braços estendidos'],{i:'pulldown-bracos-seu',f:1,l:2,a:'',bg:'#1b1b1b'});
Object.assign(window.EXS['Rosca concentrada'],{i:'rosca-concentrada-seu',f:1,l:2,a:'',bg:'#181718'});
Object.assign(window.EXS['Remada máquina'],{i:'remada-maquina-seu',f:1,l:2,a:'',bg:'#141414'});
/* novo: pedido do usuário */
Object.assign(window.EXS,{"Rosca direta com halteres":{"g":"Bíceps","q":"Halteres","p":["Em pé, um halter em cada mão, braços esticados e palmas para a frente.","Dobre os dois cotovelos juntos e suba os halteres até a altura dos ombros.","Desça devagar até esticar os braços."],"x":"Balançar o tronco ou afastar os cotovelos do corpo.","i":"","f":1,"m":["biceps_brachii"],"n":["brachialis","forearm_flexors"],"l":2}});
Object.assign(window.EXS['Rosca direta com halteres'],{i:'rosca-halteres-seu',f:1,l:2,a:'',bg:'#151414'});
Object.assign(window.EXS['Rosca alternada'],{i:'rosca-alternada-seu',f:1,l:2,a:'',bg:'#141414'});
Object.assign(window.EXS['Rosca direta com barra'],{i:'rosca-barra-seu',f:1,l:2,a:'',bg:'#141414'});
Object.assign(window.EXS['Panturrilha em pé'],{i:'panturrilha-pe-seu',f:1,l:2,a:'',bg:'#141414'});
Object.assign(window.EXS['Cadeira extensora'],{i:'cadeira-extensora-seu',f:1,l:2,a:'',bg:'#181818'});
Object.assign(window.EXS['Desenvolvimento máquina'],{i:'desenvolvimento-maquina-seu',f:1,l:2,a:'',bg:'#1c1c1c'});
Object.assign(window.EXS['Crossover na polia'],{i:'crossover-alto-seu',f:1,l:2,a:'',bg:'#181616'});
Object.assign(window.EXS['Supino inclinado com barra'],{i:'supino-inclinado-seu',f:1,l:2,a:'',bg:'#1b1b1b'});
Object.assign(window.EXS['Encolhimento por trás com barra'],{i:'encolhimento-tras-seu',f:1,l:2,a:'',bg:'#161716'});
Object.assign(window.EXS['Cadeira adutora'],{i:'cadeira-adutora-seu',f:1,l:2,a:'',bg:'#1b1b1b'});
Object.assign(window.EXS['Encolhimento com halteres'],{i:'encolhimento-halteres-seu',f:1,l:2,a:'',bg:'#191918'});
Object.assign(window.EXS['Flexora ajoelhado na máquina'],{i:'flexora-ajoelhado-seu',f:1,l:2,a:'',bg:'#181818'});
Object.assign(window.EXS['Rosca martelo'],{i:'rosca-martelo-seu2',f:1,l:2,v:0,a:'',bg:'#1c1c1c'});
Object.assign(window.EXS['Tríceps na polia com barra'],{i:'triceps-cabo-seu2',f:1,l:2,v:0,a:'',bg:'#1b1b1b'});
Object.assign(window.EXS['Tríceps no cabo com pegada supinada'],{i:'triceps-supinada-seu',f:1,l:2,v:0,a:'',bg:'#191619'});
Object.assign(window.EXS['Afundo para trás com halteres'],{i:'afundo-tras-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Mesa flexora'],{i:'mesa-flexora-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Leg press unilateral'],{i:'leg-unilateral-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Crucifixo inverso na máquina'],{i:'crucifixo-inverso-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Supino reto com barra'],{i:'supino-reto-seu',f:1,l:2,v:0,a:'',bg:'#141313'});
Object.assign(window.EXS['Prancha'],{i:'prancha-seu',f:1,l:2,v:0,a:'',bg:'#141313'});
Object.assign(window.EXS['Corrida interna'],{i:'corrida-esteira-seu',f:1,l:2,v:0,a:'',bg:'#161615'});
Object.assign(window.EXS['Extensão lombar'],{i:'extensao-lombar-seu',f:1,l:2,v:0,a:'',bg:'#141313'});
Object.assign(window.EXS['Agachamento sumô'],{i:'agachamento-sumo-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Afundo com halteres'],{i:'afundo-halteres-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Agachamento livre'],{i:'agachamento-livre-seu',f:1,l:2,v:0,a:'',bg:'#131314'});
Object.assign(window.EXS['Mergulho assistido na máquina'],{i:'mergulho-assistido-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Rosca de punho sentado com barra'],{i:'punho-sentado-seu',f:1,l:2,v:0,a:'',bg:'#0f0f0e'});
Object.assign(window.EXS['Rosca de punho por trás com barra'],{i:'punho-tras-seu',f:1,l:2,v:0,a:'',bg:'#0d0d0d'});
Object.assign(window.EXS['Cadeira flexora'],{i:'cadeira-flexora-seu',f:1,l:2,v:0,a:'',bg:'#141413'});
Object.assign(window.EXS['Tríceps francês com corda no cabo'],{i:'triceps-frances-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Crossover no cabo baixo'],{i:'crossover-baixo-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Remada baixa na polia'],{i:'remada-baixa-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Agachamento búlgaro'],{i:'bulgaro-seu',f:1,l:2,v:0,a:'',bg:'#100f10'});
Object.assign(window.EXS['Cadeira extensora unilateral'],{i:'extensora-unilateral-seu',f:1,l:2,v:0,a:'',bg:'#141413'});
Object.assign(window.EXS['Rosca sentado com halteres'],{i:'rosca-sentado-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Cadeira abdutora'],{i:'cadeira-abdutora-seu',f:1,l:2,v:0,a:'',bg:'#0c080b'});
Object.assign(window.EXS['Agachamento hack'],{i:'agachamento-hack-seu',f:1,l:2,v:0,a:'',bg:'#05070c'});
Object.assign(window.EXS['Voador (peck deck)'],{i:'voador-seu',f:1,l:2,v:0,a:'',bg:'#181718'});
Object.assign(window.EXS['Leg press 45°'],{i:'leg-press-seu',f:1,l:2,v:0,a:'',bg:'#0c0b0b'});
Object.assign(window.EXS['Puxada alta na máquina'],{i:'puxada-maquina-seu',f:1,l:2,v:0,a:'',bg:'#0c0b0b'});
Object.assign(window.EXS['Agachamento búlgaro'],{fm:{i:'bulgaro-fem',f:1,l:3,v:0,a:'',bg:'#0c0c0b'}});
Object.assign(window.EXS['Agachamento livre'],{fm:{i:'agachamento-livre-fem',f:1,l:3,v:0,a:'',bg:'#0f0e0d'}});
Object.assign(window.EXS['Afundo com halteres'],{fm:{i:'afundo-halteres-fem',f:1,l:3,v:0,a:'',bg:'#0b0b0b'}});
Object.assign(window.EXS['Agachamento sumô'],{fm:{i:'agachamento-sumo-fem',f:1,l:3,v:0,a:'',bg:'#0b0b0b'}});
Object.assign(window.EXS['Supino reto com barra'],{fm:{i:'supino-reto-fem',f:1,l:3,v:0,a:'',bg:'#0e0f0e'}});
Object.assign(window.EXS['Prancha'],{fm:{i:'prancha-fem',f:1,l:3,v:0,a:'',bg:'#0b0b0b'}});
Object.assign(window.EXS['Corrida interna'],{fm:{i:'corrida-esteira-fem',f:1,l:3,v:0,a:'',bg:'#050505'}});
Object.assign(window.EXS['Cadeira extensora'],{fm:{i:'cadeira-extensora-fem',f:1,l:3,v:0,a:'',bg:'#0b0b0b'}});
Object.assign(window.EXS['Extensão lombar'],{fm:{i:'extensao-lombar-fem',f:1,l:3,v:0,a:'',bg:'#090807'}});
Object.assign(window.EXS['Crucifixo inverso na máquina'],{fm:{i:'crucifixo-inverso-fem',f:1,l:3,v:0,a:'',bg:'#131210'}});
Object.assign(window.EXS['Remada baixa na polia'],{fm:{i:'remada-baixa-fem',f:1,l:3,v:0,a:'',bg:'#100e0d'}});
Object.assign(window.EXS['Puxada frontal'],{fm:{i:'puxada-frontal-fem',f:1,l:3,v:0,a:'',bg:'#101115'}});
Object.assign(window.EXS['Tríceps na polia com barra'],{fm:{i:'triceps-cabo-fem',f:1,l:3,v:0,a:'',bg:'#0b0d0c'}});
Object.assign(window.EXS['Leg press unilateral'],{fm:{i:'leg-unilateral-fem',f:1,l:3,v:0,a:'',bg:'#131113'}});
Object.assign(window.EXS['Voador (peck deck)'],{fm:{i:'voador-fem',f:1,l:3,v:0,a:'',bg:'#090d15'}});
Object.assign(window.EXS['Tríceps francês com corda no cabo'],{fm:{i:'triceps-frances-fem',f:1,l:3,v:0,a:'',bg:'#1d1b1b'}});
Object.assign(window.EXS['Supino inclinado com barra'],{fm:{i:'supino-inclinado-fem',f:1,l:3,v:0,a:'',bg:'#151413'}});
Object.assign(window.EXS['Rosca sentado com halteres'],{fm:{i:'rosca-sentado-fem',f:1,l:3,v:0,a:'',bg:'#161617'}});
Object.assign(window.EXS['Panturrilha sentado'],{i:'panturrilha-sentado-seu',f:1,l:2,v:0,a:'',bg:'#0e1217'});
Object.assign(window.EXS['Mesa flexora'],{fm:{i:'mesa-flexora-fem',f:1,l:3,v:0,a:'',bg:'#161616'}});
Object.assign(window.EXS['Cadeira extensora unilateral'],{fm:{i:'extensora-unilateral-fem',f:1,l:3,v:0,a:'',bg:'#131313'}});
Object.assign(window.EXS['Caminhada interna'],{i:'caminhada-interna-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Bicicleta interna'],{i:'bicicleta-interna-seu',f:1,l:2,v:0,a:'',bg:'#35312c'});
Object.assign(window.EXS['Cadeira adutora'],{fm:{i:'cadeira-adutora-fem',f:1,l:3,v:0,a:'',bg:'#151312'}});
Object.assign(window.EXS['Rosca inversa'],{i:'rosca-inversa-seu',f:1,l:2,v:0,a:'',bg:'#0f0f0f'});
Object.assign(window.EXS['Tríceps na polia com corda'],{i:'triceps-corda-seu',f:1,l:2,v:0,a:'',bg:'#1a1a1a'});
Object.assign(window.EXS['Glúteo na polia (coice)'],{fm:{i:'gluteo-polia-fem',f:1,l:3,v:0,a:'',bg:'#1b1b19'}});
Object.assign(window.EXS['Elevação lateral sentado'],{fm:{i:'elevacao-sentado-fem',f:1,l:3,v:0,a:'',bg:'#141413'}});
Object.assign(window.EXS['Desenvolvimento com halteres'],{fm:{i:'desenvolvimento-halteres-fem',f:1,l:3,v:0,a:'',bg:'#0c0b0a'}});
Object.assign(window.EXS['Crucifixo inverso'],{fm:{i:'crucifixo-halteres-fem',f:1,l:3,v:0,a:'',bg:'#181414'}});
Object.assign(window.EXS['Cadeira abdutora'],{fm:{i:'cadeira-abdutora-fem',f:1,l:3,v:0,a:'',bg:'#231615'}});
Object.assign(window.EXS['Supino reto com halteres'],{i:'supino-halteres-seu',f:1,l:2,v:0,a:'',bg:'#121110'});
Object.assign(window.EXS['Remada curvada com barra'],{i:'remada-curvada-seu',f:1,l:2,v:0,a:'',bg:'#111110'});
Object.assign(window.EXS['Stiff com barra'],{i:'stiff-barra-seu',f:1,l:2,v:0,a:'',bg:'#0b0b09'});
Object.assign(window.EXS['Elevação frontal'],{i:'elevacao-frontal-seu',f:1,l:2,v:0,a:'',bg:'#11100e'});
Object.assign(window.EXS['Elevação pélvica com barra'],{fm:{i:'elevacao-pelvica-fem',f:1,l:3,v:0,a:'',bg:'#1d1915'}});
Object.assign(window.EXS['Agachamento no Smith'],{fm:{i:'agachamento-smith-fem',f:1,l:3,v:0,a:'',bg:'#13120f'}});
Object.assign(window.EXS['Barra fixa'],{i:'barra-fixa-seu',f:1,l:2,v:0,a:'',bg:'#141414'});
Object.assign(window.EXS['Supino inclinado com halteres'],{i:'supino-inclinado-halteres-seu',f:1,l:2,v:0,a:'',bg:'#131313'});
Object.assign(window.EXS['Passada'],{fm:{i:'passada-fem',f:1,l:3,v:0,a:'',bg:'#090909'}});
