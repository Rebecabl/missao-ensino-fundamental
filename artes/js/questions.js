'use strict';

const TOPICS = {
  s: 'O que é som e música',
  q: 'Propriedades do som',
  r: 'Ritmo, melodia e harmonia',
  i: 'Instrumentos e música brasileira'
};
const LEVELS = ['Fácil', 'Intermediário', 'Desafiador'];
const QUESTIONS = [];

function question(topic, level, sub, type, prompt, answer, choices, explanation, tip) {
  QUESTIONS.push({
    id: topic + (QUESTIONS.filter(q => q.topic === topic).length + 1),
    topic, level, sub, type, prompt, answer, choices, explanation, tip
  });
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Como o som é produzido fisicamente?', 'Pela vibração de algum corpo ou objeto que se propaga até nossos ouvidos', 'Pela vibração de algum corpo ou objeto que se propaga até nossos ouvidos|Pela mistura de tintas no papel|Pelo brilho das estrelas', 'Todo som nasce de uma vibração (cordas, ar, pele de tambor, voz).', 'Lembre da garganta vibrando quando falamos.'],
  ['Na música, qual é a importância do silêncio (pausas)?', 'Ajuda a organizar o ritmo e destacar os sons', 'Ajuda a organizar o ritmo e destacar os sons|Não serve para nada|Significa que a música quebrou', 'Música é feita da combinação equilibrada de sons e silêncios.', 'Sem pausas, não há ritmo claro.'],
  ['O que é paisagem sonora?', 'O conjunto de todos os sons percebidos em um ambiente', 'O conjunto de todos os sons percebidos em um ambiente|Uma pintura de montanhas|Um tipo de pincel largo', 'Cada lugar (campo, cidade, escola, praia) tem sua paisagem sonora.', 'Feche os olhos e ouça o ambiente.'],
  ['Qual destes é um som natural?', 'Barulho da chuva caindo e trovão', 'Barulho da chuva caindo e trovão|Buzina de carro|Som de guitarra elétrica', 'Sons naturais surgem da natureza sem ação humana.', 'Não foi produzido por máquinas ou instrumentos.'],
  ['Qual destes é um som cultural (produzido por objeto ou ação humana)?', 'Batida de tambor em uma festa', 'Batida de tambor em uma festa|Canto de bem-te-vi|Vento nas árvores', 'Instrumentos e aparelhos humanos produzem sons culturais.', 'Foi criado por pessoas.'],
  ['O que diferencia uma música de sons soltos sem organização?', 'Na música os sons e silêncios são organizados intencionalmente no tempo', 'Na música os sons e silêncios são organizados intencionalmente no tempo|A música só pode ser tocada em volume máximo|Sons soltos não vibram', 'Organização rítmica e melódica transforma som em música.', 'Pense em intenção e organização.'],
  ['Qual é a paisagem sonora típica de uma sala de aula silenciosa em leitura?', 'Folhas virando e respiração tranquila', 'Folhas virando e respiração tranquila|Tratores e britadeiras|Ondas gigantes do mar', 'Cada situação gera sons característicos.', 'Imagine a cena da leitura silenciosa.'],
  ['A voz humana também é um instrumento musical capaz de produzir notas e ritmos.', 'Verdadeiro', 'Verdadeiro|Falso', 'Ao cantar, usamos as pregas vocais vibrando com controle de altura e ritmo.', 'Cantar é fazer música com o próprio corpo.'],
  ['Objetos do cotidiano, como colheres e baldes, podem ser usados para fazer música.', 'Verdadeiro', 'Verdadeiro|Falso', 'Qualquer objeto que vibre bem pode virar instrumento alternativo.', 'Muitos grupos musicais usam sucata e objetos comuns.'],
  ['No espaço sideral (vácuo, sem ar), o som viaja mais rápido do que na sala de aula.', 'Falso', 'Verdadeiro|Falso', 'O som precisa de um meio material (como o ar ou a água) para se propagar.', 'No vácuo completo não há ar para vibrar.'],
  ['O silêncio absoluto em uma pausa musical faz parte da composição.', 'Verdadeiro', 'Verdadeiro|Falso', 'As pausas têm duração medida e são escritas na partitura.', 'Pausa também é música!'],
  ['Sons muito altos por muito tempo podem prejudicar nossa audição.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cuidar da saúde auditiva evitando volumes excessivos é muito importante.', 'Use fones de ouvido em volume moderado.']
]) {
  question('s', options.startsWith('Verdadeiro') ? 1 : 0, 'Som, silêncio e ambiente', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione cada som à sua classificação.', [['Chuva e vento', 'Som natural'], ['Piano e flauta', 'Som cultural'], ['Pausa na canção', 'Silêncio']], 'Sons naturais vêm da natureza; culturais vêm da ação humana.'],
  ['Relacione o ambiente à sua paisagem sonora.', [['Floresta', 'Pássaros e folhas ao vento'], ['Avenida movimentada', 'Motores e buzinas'], ['Biblioteca', 'Silêncio e páginas virando']], 'Cada espaço tem sua marca sonora.'],
  ['Relacione os conceitos iniciais.', [['Vibração', 'Origem física do som'], ['Paisagem sonora', 'Conjunto de sons de um lugar'], ['Música', 'Sons e silêncios organizados']], 'Esses conceitos são a base da educação musical.']
]) question('s', 2, 'Conceitos sonoros', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe a origem de cada som.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Qual propriedade do som indica se ele é GRAVE (grosso) ou AGUDO (fino)?', 'Altura', 'Altura|Intensidade|Duração', 'Na música, “som alto” é agudo e “som baixo” é grave.', 'Não confunda altura com volume!'],
  ['Qual propriedade do som indica se ele é FORTE ou FRACO (volume)?', 'Intensidade', 'Intensidade|Altura|Timbre', 'Intensidade relaciona-se à força/amplitude da vibração.', 'Aumentar o volume da TV muda a intensidade.'],
  ['Qual propriedade do som indica se ele é LONGO ou CURTO no tempo?', 'Duração', 'Duração|Timbre|Altura', 'Duração mede quanto tempo o som permanece audível.', 'Compare uma palma (curta) com uma sirene (longa).'],
  ['Qual propriedade permite distinguir a voz de duas pessoas diferentes cantando a mesma nota?', 'Timbre', 'Timbre|Duração|Intensidade', 'O timbre é a “assinatura” única de cada voz ou instrumento.', 'É o que diferencia um violão de uma flauta na mesma nota.'],
  ['O canto fino de um passarinho é um exemplo de som:', 'Agudo', 'Agudo|Grave|Mudo', 'Sons finos têm maior frequência e são chamados de agudos.', 'Compare o passarinho (agudo) com o trovão (grave).'],
  ['O som grosso de um tambor grande (bumbo) é um exemplo de som:', 'Grave', 'Grave|Agudo|Curtíssimo sempre', 'Sons grossos têm vibrações mais lentas e são graves.', 'Compare o bumbo com o apito fino.'],
  ['Um sussurro tem intensidade:', 'Fraca (suave)', 'Fraca (suave)|Forte|Infinita', 'Sussurrar produz um som de baixo volume (fraco).', 'Intensidade fraca = som suave.'],
  ['Uma batida rápida de palma é um exemplo de som:', 'Curto', 'Curto|Longo|Contínuo', 'O som da palma começa e termina quase no mesmo instante.', 'Observe o tempo de duração.'],
  ['Quando diminuímos o volume do celular para não incomodar, estamos diminuindo a:', 'Intensidade do som', 'Intensidade do som|Duração da música|Altura das notas', 'Volume corresponde à intensidade sonora.', 'Volume alto = forte; volume baixo = fraco.'],
  ['Se uma cantora segura uma nota por 8 segundos, essa nota tem duração longa.', 'Verdadeiro', 'Verdadeiro|Falso', 'Manter o som por vários segundos caracteriza duração longa.', 'Duração mede o tempo do som.'],
  ['Altura e intensidade são exatamente a mesma coisa na música.', 'Falso', 'Verdadeiro|Falso', 'Altura é grave/agudo; intensidade é forte/fraco (volume).', 'Um som agudo pode ser tocado bem fraquinho!'],
  ['Dois instrumentos diferentes podem tocar a mesma nota com a mesma duração e mesmo volume, e ainda assim reconhecermos cada um pelo timbre.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cada instrumento tem timbre próprio por causa do material e formato.', 'É por isso que distinguimos violino de flauta.']
]) {
  question('q', options.startsWith('Verdadeiro') ? 1 : 0, 'As 4 propriedades do som', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione cada propriedade aos seus opostos.', [['Altura', 'Grave ou agudo'], ['Intensidade', 'Forte ou fraco'], ['Duração', 'Longo ou curto']], 'Essas três propriedades são comparadas por pares de opostos.'],
  ['Relacione os exemplos às propriedades.', [['Reconhecer a voz da mãe', 'Timbre'], ['Aumentar o volume', 'Intensidade'], ['Nota de apito bem fina', 'Altura (aguda)']], 'Cada situação destaca uma propriedade do som.'],
  ['Relacione os sons do cotidiano.', [['Trovão', 'Som grave e forte'], ['Sussurro', 'Som de intensidade fraca'], ['Estalo de dedos', 'Som de duração curta']], 'Observe como classificamos sons reais.']
]) question('q', 2, 'Classificação sonora', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Lembre da definição de cada propriedade.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que é a pulsação em uma música?', 'A batida regular e constante que marca o tempo da música', 'A batida regular e constante que marca o tempo da música|O nome do cantor|O material do tambor', 'É a pulsação que seguimos quando batemos o pé no compasso.', 'Compare com as batidas do coração.'],
  ['O que é melodia?', 'Sequência de notas musicais tocadas uma após a outra formando a linha cantada', 'Sequência de notas musicais tocadas uma após a outra formando a linha cantada|Vários instrumentos guardados na caixa|Apenas o volume da música', 'Quando cantarolamos uma música, fazemos sua melodia.', 'Notas em sequência no tempo.'],
  ['O que é harmonia?', 'Combinação de sons tocados simultaneamente (acordes) acompanhando a melodia', 'Combinação de sons tocados simultaneamente (acordes) acompanhando a melodia|Uma pausa longa|Apenas uma palma solta', 'Acordes de violão ou piano criam a harmonia.', 'Vários sons juntos ao mesmo tempo.'],
  ['O que é percussão corporal?', 'Fazer ritmos e música usando palmas, pés, peito e estalos do próprio corpo', 'Fazer ritmos e música usando palmas, pés, peito e estalos do próprio corpo|Tocar apenas piano elétrico|Desenhar instrumentos no caderno', 'Nosso corpo é um instrumento rítmico completo.', 'Não precisa de nenhum objeto externo.'],
  ['Quando uma música fica mais rápida ou mais devagar, mudamos o:', 'Andamento (velocidade)', 'Andamento (velocidade)|Timbre|Formato do palco', 'Andamento é a velocidade da pulsação musical.', 'Pense em andar rápido ou devagar.'],
  ['Para que serve uma partitura não convencional (com desenhos e símbolos)?', 'Registrar sons e ideias musicais de maneira criativa e fácil de entender', 'Registrar sons e ideias musicais de maneira criativa e fácil de entender|Substituir o violão|Medir a altura da sala', 'Crianças e compositores usam gráficos sonoros para criar música.', 'Linhas e formas podem representar som longo, curto, agudo ou grave.'],
  ['Na partitura tradicional, as notas musicais são escritas em um conjunto de 5 linhas chamado:', 'Pentagrama (pauta musical)', 'Pentagrama (pauta musical)|Tabuada|Rosa dos ventos', 'O pentagrama tem 5 linhas e 4 espaços onde escrevemos as notas.', '“Penta” significa cinco.'],
  ['Quais são as 7 notas musicais tradicionais da escala?', 'Dó, Ré, Mi, Fá, Sol, Lá, Si', 'Dó, Ré, Mi, Fá, Sol, Lá, Si|A, E, I, O, U|Um, Dois, Três, Quatro', 'Essas sete notas se repetem em alturas mais graves ou agudas.', 'Começa em Dó e termina em Si.'],
  ['Cantar em coro (várias pessoas juntas) exige ouvir os colegas para manter o ritmo e a afinação.', 'Verdadeiro', 'Verdadeiro|Falso', 'Ouvir o grupo harmoniza vozes e mantém todos no mesmo tempo.', 'Música em grupo é escuta e cooperação.'],
  ['O ritmo só existe em músicas com bateria eletrônica.', 'Falso', 'Verdadeiro|Falso', 'Toda música tem organização rítmica — mesmo cantada apenas com a voz ou palmas.', 'Até uma cantiga de roda tem ritmo!'],
  ['Na melodia, as notas podem subir (ficar mais agudas), descer (ficar mais graves) ou repetir.', 'Verdadeiro', 'Verdadeiro|Falso', 'Esse movimento cria o desenho melódico da canção.', 'Perceba quando a voz sobe ou desce ao cantar.'],
  ['A improvisação musical permite inventar ritmos ou melodias na hora, de forma criativa.', 'Verdadeiro', 'Verdadeiro|Falso', 'Improvisar desenvolve escuta, criatividade e ritmo.', 'Brincar de responder palmas em roda é uma improvisação rítmica!']
]) {
  question('r', options.startsWith('Verdadeiro') ? 1 : 0, 'Elementos da música', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os elementos da música à sua definição.', [['Ritmo', 'Organização de sons curtos e longos no tempo'], ['Melodia', 'Sequência de notas cantadas uma após a outra'], ['Harmonia', 'Sons simultâneos que formam acordes']], 'Ritmo, melodia e harmonia são pilares da música.'],
  ['Relacione símbolos criativos ao som representado.', [['Linha ondulada longa', 'Som contínuo e longo'], ['Três pontos curtos', 'Três batidas curtas'], ['Desenho subindo para o alto', 'Som ficando mais agudo']], 'Na partitura gráfica, a forma visual traduz o som.'],
  ['Relacione conceitos musicais.', [['Pulsação', 'Batida regular da música'], ['Andamento', 'Velocidade da música (rápida ou lenta)'], ['Pentagrama', '5 linhas da partitura tradicional']], 'Esses termos organizam a leitura musical.']
]) question('r', 2, 'Leitura e criação musical', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe a função de cada elemento.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Qual é a família do tambor, do pandeiro e do triângulo?', 'Percussão', 'Percussão|Sopro|Cordas', 'Eles produzem som ao serem batidos, sacudidos ou raspados.', 'São os principais responsáveis pelo ritmo.'],
  ['Qual é a família da flauta, do trompete e do saxofone?', 'Sopro', 'Sopro|Percussão|Cordas', 'O som nasce da vibração do ar soprado pelo músico.', 'Todos precisam de sopro de ar.'],
  ['Qual é a família do violão, do violino e da harpa?', 'Cordas', 'Cordas|Sopro|Percussão', 'O som vem da vibração de cordas esticadas.', 'Podem ser dedilhadas ou tocadas com arco.'],
  ['O berimbau é um instrumento muito ligado a qual manifestação cultural brasileira?', 'Capoeira', 'Capoeira|Ópera italiana|Valsa vienense', 'O berimbau conduz o ritmo da roda de capoeira.', 'Tem origem ligada às tradições africanas no Brasil.'],
  ['Quais instrumentos formam a base tradicional do forró / baião nordestino?', 'Sanfona, triângulo e zabumba', 'Sanfona, triângulo e zabumba|Violino, harpa e trompa|Bateria e guitarra apenas', 'Esse trio ficou famoso com Luiz Gonzaga.', 'Mistura sopro/fole com percussão.'],
  ['Um chocalho feito com garrafa PET e sementes é um exemplo de instrumento:', 'Construído com material reciclável (alternativo)', 'Construído com material reciclável (alternativo)|Eletrônico digital|De sopro metálico', 'Reaproveitar embalagens estimula a criatividade e a sustentabilidade.', 'Funciona por percussão ao sacudir.'],
  ['Por que um tambor grande produz som mais grave que um tamborzinho pequeno?', 'Porque sua pele e corpo maiores vibram mais devagar', 'Porque sua pele e corpo maiores vibram mais devagar|Porque é pintado de azul|Porque não tem ar dentro', 'Objetos maiores geralmente produzem sons mais graves; menores produzem sons mais agudos.', 'Compare o violão com o contrabaixo ou bumbo com tamborim.'],
  ['O samba, o frevo, o choro e o maracatu são ritmos musicais brasileiros.', 'Verdadeiro', 'Verdadeiro|Falso', 'O Brasil possui uma das tradições musicais mais ricas do mundo.', 'Cada região tem ritmos e danças marcantes.'],
  ['Na flauta doce, tampar ou abrir os furinhos muda a altura (nota) do som.', 'Verdadeiro', 'Verdadeiro|Falso', 'Mudar os furos altera o tamanho da coluna de ar que vibra dentro do tubo.', 'Mais furos tampados = som mais grave.'],
  ['O piano tem teclas por fora, mas produz som por dentro quando martelinhos batem em cordas esticadas.', 'Verdadeiro', 'Verdadeiro|Falso', 'Por isso é classificado como instrumento de cordas percutidas (e teclas).', 'Dentro do piano há dezenas de cordas de aço!'],
  ['O maracá é um chocalho tradicional utilizado por muitos povos indígenas brasileiros.', 'Verdadeiro', 'Verdadeiro|Falso', 'Instrumentos indígenas usam sementes, cabaças, madeiras e bambus.', 'Marca o ritmo de cantos e danças indígenas.'],
  ['Instrumentos musicais só podem ser tocados se tiverem bateria ou tomada elétrica.', 'Falso', 'Verdadeiro|Falso', 'Instrumentos acústicos (como violão, flauta e tambor) funcionam sem eletricidade.', 'A música existe há milhares de anos antes da eletricidade!']
]) {
  question('i', options.startsWith('Verdadeiro') ? 1 : 0, 'Instrumentos e cultura', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os instrumentos à sua família.', [['Violão e violino', 'Cordas'], ['Flauta e trompete', 'Sopro'], ['Pandeiro e tambor', 'Percussão']], 'As três grandes famílias de instrumentos acústicos.'],
  ['Relacione os instrumentos à cultura brasileira.', [['Berimbau', 'Capoeira'], ['Sanfona e zabumba', 'Baião / Forró'], ['Maracá', 'Tradição indígena']], 'Cada instrumento conta parte da história musical do Brasil.'],
  ['Relacione o tamanho/tensão ao som produzido.', [['Corda mais fina e esticada', 'Som mais agudo'], ['Tambor grande (bumbo)', 'Som mais grave'], ['Chocalho de garrafa PET', 'Percussão com material reciclável']], 'Tamanho e tensão influenciam a altura do som.']
]) question('i', 2, 'Famílias instrumentais', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe como cada instrumento produz seu som.');
