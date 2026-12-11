'use strict';

const TOPICS = {
  p: 'Paisagens e espaço',
  m: 'Cartografia e orientação',
  n: 'Relevo, clima e água',
  b: 'Brasil e meio ambiente',
  r: 'Regiões do Brasil'
};
const LEVELS = ['Fácil', 'Intermediário', 'Desafiador'];
const QUESTIONS = [];

function question(topic, level, sub, type, prompt, answer, choices, explanation, tip) {
  QUESTIONS.push({
    id: topic + (QUESTIONS.filter(q => q.topic === topic).length + 1),
    topic, level, sub, type, prompt, answer, choices, explanation, tip
  });
}

// =========================================================
// 1. PAISAGENS E ESPAÇO (p) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['O que é uma paisagem natural?', 'Aquela formada apenas por elementos da natureza, sem construções humanas', 'Aquela formada apenas por elementos da natureza, sem construções humanas|Uma rua com muitos prédios|Um shopping center', 'Florestas nativas, rios preservados e montanhas sem obras são paisagens naturais.', 'Procure um lugar sem construções feitas pelas pessoas.'],
  ['O que é uma paisagem cultural (humanizada)?', 'Aquela que foi transformada ou construída pelos seres humanos', 'Aquela que foi transformada ou construída pelos seres humanos|Um lugar onde nunca entrou ninguém|Apenas o fundo do mar', 'Cidades, estradas, pontes e plantações são exemplos de paisagens culturais.', 'Observe se há marcas do trabalho humano.'],
  ['Qual atividade econômica é mais comum no espaço rural (campo)?', 'Agricultura e criação de animais', 'Agricultura e criação de animais|Trânsito de metrôs|Grandes bancos e shoppings', 'No campo predominam atividades ligadas à terra e à natureza.', 'Pense na produção de alimentos.'],
  ['Qual atividade é mais concentrada no espaço urbano (cidade)?', 'Comércio, indústrias e prestação de serviços', 'Comércio, indústrias e prestação de serviços|Criação extensiva de gado|Extração de madeira em floresta virgem', 'As cidades reúnem lojas, hospitais, escolas, fábricas e serviços.', 'Pense no que existe no centro de uma cidade.'],
  ['Como campo e cidade se relacionam?', 'São interdependentes: um precisa do que o outro produz', 'São interdependentes: um precisa do que o outro produz|Não têm nenhuma ligação|Só a cidade ajuda o campo', 'O campo fornece alimentos e matérias-primas; a cidade fornece máquinas, serviços e produtos industrializados.', 'Um depende do outro diariamente.'],
  ['Qual destes é um elemento natural da paisagem?', 'Um rio e suas árvores nativas', 'Um rio e suas árvores nativas|Uma ponte de concreto|Um poste de iluminação', 'Rios e vegetação nativa surgem da natureza.', 'Não foi fabricado por pessoas.'],
  ['Qual destes é um elemento cultural (humano) da paisagem?', 'Uma rodovia asfaltada', 'Uma rodovia asfaltada|Uma cachoeira|Uma nuvem no céu', 'Rodovias são construídas pelo trabalho humano.', 'Pense no que foi construído pela engenharia.'],
  ['Qual recurso natural é renovável (se renova na natureza)?', 'Energia do vento (eólica)', 'Energia do vento (eólica)|Petróleo|Carvão mineral', 'O vento e o sol são fontes renováveis; petróleo e carvão demoram milhões de anos para se formar.', 'Pense no que não acaba com facilidade ao ser usado.'],
  ['Por que as pessoas transformam a paisagem ao longo do tempo?', 'Para atender às suas necessidades de moradia, transporte e produção', 'Para atender às suas necessidades de moradia, transporte e produção|Apenas para gastar tinta|Porque a paisagem nunca muda sozinha', 'Construir casas, escolas e estradas adapta o espaço à vida humana.', 'Relacione espaço geográfico e trabalho humano.'],
  ['As paisagens são estáticas e nunca mudam com o passar dos anos.', 'Falso', 'Verdadeiro|Falso', 'Tanto a ação humana quanto fenômenos naturais transformam as paisagens continuamente.', 'Compare fotos antigas e atuais de qualquer bairro.'],
  ['O lixo jogado nas ruas pode entupir bueiros e causar alagamentos nos dias de chuva.', 'Verdadeiro', 'Verdadeiro|Falso', 'O descarte incorreto bloqueia o escoamento da água da chuva.', 'Cuidar da limpeza urbana evita enchentes.'],
  ['A pecuária é a atividade ligada à:', 'Criação de animais como bois, porcos e aves', 'Criação de animais como bois, porcos e aves|Fabricação de computadores|Construção de metrôs', 'Pecuária envolve criação de rebanhos e animais no campo.', 'Lembre da diferença entre agricultura (plantas) e pecuária (animais).'],
  ['A agricultura é a atividade ligada ao:', 'Cultivo da terra para produzir alimentos e matérias-primas', 'Cultivo da terra para produzir alimentos e matérias-primas|Pesca em alto-mar|Venda em supermercados', 'Agricultura significa plantar e colher na terra.', 'Pense em plantações de milho, arroz e feijão.'],
  ['O extrativismo consiste em:', 'Retirar recursos diretamente da natureza (vegetal, animal ou mineral)', 'Retirar recursos diretamente da natureza (vegetal, animal ou mineral)|Construir prédios altos|Dar aulas na escola', 'Exemplos de extrativismo são a coleta de açaí, a pesca e a mineração.', '“Extrair” significa retirar diretamente da natureza.'],
  ['O petróleo e o minério de ferro são recursos naturais não renováveis.', 'Verdadeiro', 'Verdadeiro|Falso', 'Eles existem em quantidade limitada e levam milhões de anos para se formar.', 'Uma vez esgotados, não se repõem rapidamente.'],
  ['A arborização urbana (plantar árvores nas cidades) ajuda a:', 'Refrescar o ambiente e melhorar a qualidade do ar', 'Refrescar o ambiente e melhorar a qualidade do ar|Aumentar o calor das ruas|Poluir os rios', 'Árvores fazem sombra, umidificam o ar e abrigam pássaros.', 'Pense na diferença entre uma rua arborizada e uma sem árvores.'],
  ['O trabalho humano é o principal responsável pela transformação do espaço natural em espaço geográfico.', 'Verdadeiro', 'Verdadeiro|Falso', 'Ao trabalhar e construir, a sociedade organiza o espaço geográfico.', 'Espaço geográfico é o espaço modificado e vivido pela sociedade.']
]) {
  question('p', options.startsWith('Verdadeiro') ? 1 : 0, 'Paisagem e trabalho', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione os elementos ao tipo de paisagem.', [['Floresta nativa e cachoeira', 'Paisagem natural'], ['Avenida com prédios e pontes', 'Paisagem cultural'], ['Plantação organizada', 'Espaço rural modificado']], 'Elementos sem obra humana são naturais; com obras são culturais.'],
  ['Relacione cada atividade econômica à sua definição.', [['Agricultura', 'Cultivo de plantas e alimentos'], ['Pecuária', 'Criação de animais'], ['Extrativismo', 'Retirada direta de recursos da natureza']], 'Essas três atividades são fundamentais no espaço rural.'],
  ['Relacione os recursos naturais à sua classificação.', [['Luz solar e vento', 'Renováveis'], ['Petróleo e ouro', 'Não renováveis'], ['Bairro com escolas e ruas', 'Espaço urbano']], 'Recursos renováveis se repõem naturalmente em curto prazo.']
]) {
  question('p', 2, 'Organização do espaço', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe se há ação humana e se o recurso se renova.');
}

// =========================================================
// 2. CARTOGRAFIA E ORIENTAÇÃO (m) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Quais são os quatro pontos cardeais?', 'Norte, Sul, Leste e Oeste', 'Norte, Sul, Leste e Oeste|Cima, Baixo, Frente e Lado|Verão, Inverno, Outono e Primavera', 'Os quatro pontos cardeais orientam qualquer localização no planeta.', 'São representados pelas letras N, S, L e O.'],
  ['Em qual direção aproximada o Sol nasce todas as manhãs?', 'Leste', 'Leste|Oeste|Norte', 'O Leste é também chamado de Nascente ou Oriente.', 'Lembre de “Leste = nascente”.'],
  ['Em qual direção aproximada o Sol se põe no fim da tarde?', 'Oeste', 'Oeste|Leste|Sul', 'O Oeste é chamado de Poente ou Ocidente.', 'É o lado oposto ao Leste.'],
  ['Qual instrumento tem uma agulha imantada que aponta sempre para o Norte?', 'Bússola', 'Bússola|Termômetro|Régua', 'A bússola usa o magnetismo da Terra para indicar o Norte.', 'É muito usada em navegações e trilhas.'],
  ['Como se chama a figura presente nos mapas que mostra os pontos cardeais e colaterais?', 'Rosa dos ventos', 'Rosa dos ventos|Planta baixa|Escala numérica', 'A rosa dos ventos indica as direções (N, S, L, O, NE, SE, NO, SO).', 'Tem formato parecido com uma estrela de pontas.'],
  ['Qual ponto colateral fica exatamente entre o Norte e o Leste?', 'Nordeste', 'Nordeste|Sudeste|Sudoeste', 'Juntando Norte + Leste formamos o Nordeste (NE).', 'Combine os nomes Norte e Leste.'],
  ['Qual ponto colateral fica exatamente entre o Sul e o Oeste?', 'Sudoeste', 'Sudoeste|Nordeste|Noroeste', 'Sul + Oeste forma o Sudoeste (SO).', 'Combine Sul com Oeste.'],
  ['Qual é a função da legenda em um mapa?', 'Explicar o significado das cores, linhas e símbolos usados no mapa', 'Explicar o significado das cores, linhas e símbolos usados no mapa|Medir a temperatura do país|Substituir o título', 'Sem legenda não sabemos o que cada cor ou ícone representa.', 'Fica geralmente em um quadro no canto do mapa.'],
  ['Para que serve a escala em um mapa?', 'Mostrar quantas vezes o espaço real foi reduzido para caber no papel', 'Mostrar quantas vezes o espaço real foi reduzido para caber no papel|Indicar o nome do autor|Mostrar a hora local', 'A escala permite calcular distâncias reais a partir do mapa.', 'Relaciona o tamanho no desenho ao tamanho real.'],
  ['Qual visão é utilizada para desenhar mapas e plantas baixas?', 'Visão vertical (de cima para baixo)', 'Visão vertical (de cima para baixo)|Visão frontal (de frente)|Visão oblíqua (inclinada)', 'Na visão vertical observamos tudo diretamente de cima.', 'Imagine olhar de um avião direto para baixo.'],
  ['O desenho detalhado dos cômodos de uma casa vistos de cima chama-se:', 'Planta baixa', 'Planta baixa|Globo terrestre|Mapa-múndi', 'Arquitetos e engenheiros usam plantas baixas para projetar casas.', 'Representa espaços internos vistos de cima.'],
  ['Qual representação tem o formato esférico, mais parecido com o formato real do planeta Terra?', 'Globo terrestre', 'Globo terrestre|Planisfério|Croqui', 'O globo terrestre representa a Terra em três dimensões sem distorcer tanto as áreas.', 'Tem formato de esfera.'],
  ['O mapa plano que mostra toda a superfície da Terra de uma só vez chama-se:', 'Planisfério (mapa-múndi)', 'Planisfério (mapa-múndi)|Planta baixa|Bússola', 'O planisfério coloca todos os continentes e oceanos em uma folha plana.', '“Plani” lembra plano; “esfério” lembra esfera.'],
  ['Se você estiver de frente para o Norte, o que estará às suas costas?', 'Sul', 'Sul|Leste|Oeste', 'Norte e Sul são direções opostas.', 'Olhe para o lado contrário do Norte.'],
  ['O título de um mapa serve para informar:', 'Qual é o assunto ou o lugar representado no mapa', 'Qual é o assunto ou o lugar representado no mapa|Apenas a cor do oceano|A altura das montanhas', 'Ler o título é o primeiro passo para entender qualquer mapa.', 'Fica geralmente no topo do mapa.'],
  ['Um croqui é um desenho cartográfico simples e rápido feito à mão para localizar caminhos ou lugares.', 'Verdadeiro', 'Verdadeiro|Falso', 'O croqui não exige escala exata, mas ajuda a orientar trajetos.', 'É um esboço de localização.'],
  ['Os pontos colaterais ficam entre dois pontos cardeais vizinhos.', 'Verdadeiro', 'Verdadeiro|Falso', 'Nordeste, Sudeste, Noroeste e Sudoeste ficam entre os cardeais.', 'Observe a posição deles na rosa dos ventos.']
]) {
  question('m', options.startsWith('Verdadeiro') ? 1 : 0, 'Orientação e mapas', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada elemento do mapa à sua função.', [['Título', 'Informa o assunto do mapa'], ['Legenda', 'Explica símbolos e cores'], ['Escala', 'Indica a redução das medidas reais']], 'Título, legenda e escala são essenciais para ler um mapa.'],
  ['Relacione os pontos cardeais às referências do Sol e posições.', [['Leste', 'Direção onde o Sol nasce'], ['Oeste', 'Direção onde o Sol se põe'], ['Norte', 'Direção indicada pela bússola']], 'Use o movimento aparente do Sol e a bússola para se orientar.'],
  ['Relacione as representações cartográficas ao seu uso.', [['Globo terrestre', 'Representação esférica da Terra'], ['Planisfério', 'Mapa plano de todo o planeta'], ['Planta baixa', 'Desenho de casa ou sala vista de cima']], 'Cada representação serve para uma escala diferente.']
]) {
  question('m', 2, 'Leitura cartográfica', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada conceito ao seu papel.');
}

// =========================================================
// 3. RELEVO, CLIMA E ÁGUA (n) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['O que é o relevo terrestre?', 'As diferentes formas da superfície da Terra, como morros, vales e planícies', 'As diferentes formas da superfície da Terra, como morros, vales e planícies|A previsão da chuva de amanhã|A distância entre dois países', 'O relevo inclui montanhas, planaltos, planícies e depressões.', 'Observe as elevações e partes planas do terreno.'],
  ['Como se chama a forma de relevo mais baixa e relativamente plana, onde se acumulam sedimentos?', 'Planície', 'Planície|Montanha|Planalto', 'Planícies são comuns perto de grandes rios e do litoral.', 'O nome já lembra “plano”.'],
  ['Qual forma de relevo apresenta grandes altitudes e cumes bem elevados?', 'Montanha', 'Montanha|Planície|Depressão', 'Montanhas e cordilheiras são as maiores elevações do relevo.', 'Pense nos picos mais altos da Terra.'],
  ['Como se chama o lugar onde um rio começa (brota da terra)?', 'Nascente', 'Nascente|Foz|Ilha', 'A nascente é o ponto inicial de um rio.', '“Nascente” vem de nascer.'],
  ['Como se chama o lugar onde um rio deságua (no mar, em um lago ou em outro rio)?', 'Foz', 'Foz|Nascente|Cume', 'Todo rio segue seu curso da nascente até a foz.', 'É o final do caminho do rio.'],
  ['Qual é a principal diferença entre tempo atmosférico e clima?', 'O tempo muda rápido (diário); o clima é observado ao longo de muitos anos', 'O tempo muda rápido (diário); o clima é observado ao longo de muitos anos|Não há diferença|O clima muda de hora em hora', 'Chover hoje é tempo atmosférico; a região ser quente o ano todo é clima.', 'Pense em curto prazo (tempo) versus longo prazo (clima).'],
  ['No ciclo da água, como se chama a formação das nuvens quando o vapor esfria no alto?', 'Condensação', 'Condensação|Evaporação|Infiltração', 'O vapor de água se transforma em gotículas minúsculas que formam as nuvens.', 'Vapor virando gotinhas na nuvem é condensação.'],
  ['No ciclo da água, a queda da água das nuvens em forma de chuva chama-se:', 'Precipitação', 'Precipitação|Evaporação|Desmatamento', 'Chuva, granizo e neve são formas de precipitação.', 'É quando a água cai de volta para a superfície.'],
  ['A maior parte da água do planeta Terra é:', 'Água salgada (nos mares e oceanos)', 'Água salgada (nos mares e oceanos)|Água doce em torneiras|Água dos rios', 'Cerca de 97% da água da Terra é salgada.', 'Lembre da imensidão dos oceanos.'],
  ['O que são matas ciliares?', 'Florestas que crescem nas margens dos rios e protegem as águas', 'Florestas que crescem nas margens dos rios e protegem as águas|Árvores plantadas apenas em vasos|Nuvens carregadas de chuva', 'Assim como os cílios protegem os olhos, a mata ciliar protege os rios contra assoreamento.', 'Associe “ciliar” a “cílios” que protegem.'],
  ['Qual é o maior rio do Brasil em extensão e volume de água?', 'Rio Amazonas', 'Rio Amazonas|Rio Tietê|Rio Capibaribe', 'O Rio Amazonas nasce nos Andes e atravessa o Norte do Brasil.', 'Fica na maior floresta tropical do mundo.'],
  ['Um rio que corre apenas durante a época das chuvas e seca na estiagem é um rio:', 'Temporário (intermitente)', 'Temporário (intermitente)|Perene|Oceânico', 'Rios perenes têm água o ano todo; temporários secam em parte do ano.', 'Pense no sentido de “temporário”.'],
  ['A erosão do solo acontece quando chuvas e ventos desgastam e carregam a terra, especialmente onde não há vegetação.', 'Verdadeiro', 'Verdadeiro|Falso', 'As raízes das plantas ajudam a segurar o solo e evitar a erosão.', 'Sem árvores, a chuva leva a terra facilmente.'],
  ['No Brasil predominam climas quentes, como o tropical e o equatorial, por causa da localização do país.', 'Verdadeiro', 'Verdadeiro|Falso', 'A maior parte do território brasileiro fica próxima à Linha do Equador.', 'Por isso o Brasil tem verões quentes na maior parte do território.'],
  ['Economizar água e não poluir córregos ajuda a garantir água limpa para toda a população.', 'Verdadeiro', 'Verdadeiro|Falso', 'A água doce disponível é um recurso limitado e essencial à vida.', 'Preservar hoje garante água amanhã.'],
  ['Como se chama o terreno cercado de água por todos os lados?', 'Ilha', 'Ilha|Península|Planície', 'Uma ilha fica totalmente rodeada por água (de rio, lago ou mar).', 'Pense em Fernando de Noronha ou Ilhabela.'],
  ['O calor do Sol aquece a água dos rios e oceanos, fazendo-a subir em forma de vapor na etapa chamada:', 'Evaporação', 'Evaporação|Precipitação|Congelamento', 'A evaporação leva a água da superfície para a atmosfera.', 'É o início da subida da água no ciclo.']
]) {
  question('n', options.startsWith('Verdadeiro') ? 1 : 0, 'Relevo, clima e águas', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione as partes de um rio.', [['Nascente', 'Onde o rio começa'], ['Leito', 'Caminho por onde a água corre'], ['Foz', 'Onde o rio deságua']], 'Essas três partes descrevem o percurso de qualquer rio.'],
  ['Relacione as etapas do ciclo da água.', [['Evaporação', 'Água sobe como vapor pelo calor do Sol'], ['Condensação', 'Vapor forma nuvens no céu'], ['Precipitação', 'Água cai como chuva']], 'O ciclo da água renova continuamente a água doce.'],
  ['Relacione as formas de relevo.', [['Planície', 'Área baixa e relativamente plana'], ['Planalto', 'Área mais alta e irregular'], ['Montanha', 'Grande elevação com pico alto']], 'Essas formas compõem a superfície terrestre.']
]) {
  question('n', 2, 'Dinâmica da natureza', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada nome à sua característica natural.');
}

// =========================================================
// 4. BRASIL E MEIO AMBIENTE (b) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Quantas regiões formam a divisão oficial do Brasil feita pelo IBGE?', '5 regiões', '5 regiões|3 regiões|7 regiões', 'As 5 regiões são Norte, Nordeste, Centro-Oeste, Sudeste e Sul.', 'Conte: Norte, Nordeste, Centro-Oeste, Sudeste e Sul.'],
  ['Qual é a maior região do Brasil em extensão territorial?', 'Região Norte', 'Região Norte|Região Sul|Região Sudeste', 'A Região Norte abriga grande parte da Floresta Amazônica e ocupa quase metade do país.', 'É onde ficam Amazonas e Pará.'],
  ['Em qual região do Brasil fica o Distrito Federal (Brasília)?', 'Centro-Oeste', 'Centro-Oeste|Sudeste|Nordeste', 'Brasília, a capital do Brasil, localiza-se no Centro-Oeste.', 'Fica bem no centro do país.'],
  ['Qual região brasileira possui o maior número de estados (9 estados) e é banhada pelo Oceano Atlântico?', 'Nordeste', 'Nordeste|Sul|Centro-Oeste', 'Os 9 estados do Nordeste formam a região com mais estados no país.', 'Vai do Maranhão até a Bahia.'],
  ['Qual é a menor região do Brasil em área, composta por Paraná, Santa Catarina e Rio Grande do Sul?', 'Região Sul', 'Região Sul|Região Norte|Região Nordeste', 'A Região Sul tem 3 estados e apresenta temperaturas mais frias no inverno.', 'Fica na parte de baixo do mapa do Brasil.'],
  ['Qual região concentra as maiores cidades e indústrias do país (São Paulo, Rio de Janeiro, Minas Gerais e Espírito Santo)?', 'Região Sudeste', 'Região Sudeste|Região Norte|Região Sul', 'O Sudeste é a região mais populosa e industrializada do Brasil.', 'Reúne SP, RJ, MG e ES.'],
  ['Qual é o único bioma exclusivamente brasileiro, localizado principalmente no Nordeste e adaptado à seca?', 'Caatinga', 'Caatinga|Amazônia|Pampa', 'A Caatinga tem plantas resistentes à pouca chuva, como o mandacaru.', 'Tem vegetação adaptada ao clima semiárido.'],
  ['Qual bioma brasileiro é famoso por suas áreas alagadas e grande diversidade de aves, peixes e jacarés?', 'Pantanal', 'Pantanal|Caatinga|Pampa', 'O Pantanal fica no Centro-Oeste e alaga na época das cheias.', 'O nome lembra “pântano” / áreas alagadas.'],
  ['Qual bioma é formado por grandes campos naturais no Rio Grande do Sul?', 'Pampa', 'Pampa|Amazônia|Mata Atlântica', 'Os Pampas têm vegetação rasteira e criação de gado no Sul do país.', 'Fica no extremo sul do Brasil.'],
  ['Qual bioma recobre a região central do Brasil com árvores de troncos retorcidos e duas estações bem marcadas?', 'Cerrado', 'Cerrado|Caatinga|Pampa', 'O Cerrado é a savana brasileira e abriga nascentes de grandes rios.', 'Fica no Centro-Oeste e arredores.'],
  ['Qual bioma originalmente acompanhava quase todo o litoral brasileiro e hoje precisa de muita proteção?', 'Mata Atlântica', 'Mata Atlântica|Amazônia|Pantanal', 'A Mata Atlântica fica perto do Oceano Atlântico e sofreu muito desmatamento.', 'O nome vem do Oceano Atlântico.'],
  ['Na coleta seletiva, qual cor de lixeira representa o PAPEL?', 'Azul', 'Azul|Vermelho|Amarelo', 'Na padronização da coleta seletiva: azul = papel, vermelho = plástico, verde = vidro, amarelo = metal.', 'Azul lembra papel e papelão.'],
  ['Na coleta seletiva, qual cor de lixeira representa o VIDRO?', 'Verde', 'Verde|Azul|Vermelho', 'Verde é usado para garrafas e potes de vidro.', 'Pense em garrafas de vidro verde.'],
  ['Na coleta seletiva, qual cor de lixeira representa o METAL?', 'Amarelo', 'Amarelo|Verde|Azul', 'Amarelo identifica latas de alumínio e metais.', 'Lembre das latinhas na lixeira amarela.'],
  ['O que significam os “3 Rs” da sustentabilidade?', 'Reduzir, Reutilizar e Reciclar', 'Reduzir, Reutilizar e Reciclar|Correr, Rir e Repetir|Rasgar, Riscar e Retirar', 'Primeiro reduzimos o consumo, depois reutilizamos e por fim reciclamos.', 'São três ações para diminuir o lixo.'],
  ['O Brasil possui 26 estados e 1 Distrito Federal.', 'Verdadeiro', 'Verdadeiro|Falso', 'Ao todo são 27 unidades federativas no Brasil.', '26 estados + 1 Distrito Federal = 27.'],
  ['Usar energia solar e eólica ajuda a gerar eletricidade com menor impacto ambiental.', 'Verdadeiro', 'Verdadeiro|Falso', 'São fontes limpas e renováveis que não dependem de queimar combustíveis fósseis.', 'Sol e vento são energias limpas.']
]) {
  question('b', options.startsWith('Verdadeiro') ? 1 : 0, 'Regiões e sustentabilidade', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione os biomas brasileiros às suas características.', [['Amazônia', 'Maior floresta tropical do mundo'], ['Caatinga', 'Bioma exclusivo do Brasil em área semiárida'], ['Pantanal', 'Planície com grandes áreas alagadas']], 'O Brasil possui seis biomas ricos e variados.'],
  ['Relacione as cores da coleta seletiva ao material correto.', [['Azul', 'Papel'], ['Vermelho', 'Plástico'], ['Amarelo', 'Metal']], 'Separar o lixo facilita a reciclagem.'],
  ['Relacione as regiões do Brasil a estados que fazem parte delas.', [['Norte', 'Amazonas e Pará'], ['Sudeste', 'São Paulo e Minas Gerais'], ['Sul', 'Paraná e Rio Grande do Sul']], 'Conhecer os estados ajuda a localizar cada região no mapa.']
]) {
  question('b', 2, 'Brasil e preservação', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Combine cada região, bioma ou cor ao seu significado.');
}

// =========================================================
// 5. REGIÕES DO BRASIL (r) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Qual região do Brasil possui 7 estados, incluindo Amazonas, Pará e Tocantins?', 'Região Norte', 'Região Norte|Região Sul|Região Sudeste', 'Os 7 estados do Norte são AC, AM, AP, PA, RO, RR e TO.', 'É a maior região em extensão territorial.'],
  ['Em qual região os rios funcionam como verdadeiras “estradas” importantes para o transporte de pessoas e mercadorias?', 'Região Norte', 'Região Norte|Região Sul|Região Centro-Oeste', 'Na Amazônia, muitos deslocamentos dependem de barcos pelos rios.', 'Pense na Bacia Amazônica.'],
  ['Qual região possui 9 estados e tem a maior faixa de litoral do Brasil?', 'Região Nordeste', 'Região Nordeste|Região Centro-Oeste|Região Sul', 'Todos os 9 estados nordestinos são banhados pelo Oceano Atlântico.', 'Vai do Maranhão à Bahia.'],
  ['Qual sub-região do Nordeste é conhecida pelo clima semiárido e pelas chuvas irregulares?', 'Sertão', 'Sertão|Zona da Mata|Pantanal', 'O Sertão nordestino abriga o bioma Caatinga.', 'Fica no interior do Nordeste.'],
  ['Qual é a única região brasileira que NÃO é banhada pelo mar (oceano)?', 'Região Centro-Oeste', 'Região Centro-Oeste|Região Norte|Região Sul', 'Goiás, Mato Grosso, Mato Grosso do Sul e o Distrito Federal ficam todos no interior do continente.', 'Olhe o centro do mapa do Brasil.'],
  ['O Distrito Federal, onde fica Brasília, está localizado dentro da:', 'Região Centro-Oeste', 'Região Centro-Oeste|Região Sudeste|Região Nordeste', 'Brasília foi inaugurada em 1960 no Planalto Central.', 'Fica no centro do país, cercado por Goiás.'],
  ['Qual região concentra os estados de São Paulo, Rio de Janeiro, Minas Gerais e Espírito Santo?', 'Região Sudeste', 'Região Sudeste|Região Sul|Região Norte', 'Esses 4 estados formam a região mais populosa do país.', 'Reúne SP, RJ, MG e ES.'],
  ['Qual estado do Sudeste é o único que não tem saída direta para o mar?', 'Minas Gerais', 'Minas Gerais|Rio de Janeiro|Espírito Santo', 'SP, RJ e ES têm litoral; Minas Gerais fica no interior.', 'Lembre das praias de SP, RJ e ES.'],
  ['Qual é a menor região do Brasil em área territorial?', 'Região Sul', 'Região Sul|Região Norte|Região Nordeste', 'Paraná, Santa Catarina e Rio Grande do Sul formam a Região Sul.', 'São apenas 3 estados no extremo sul.'],
  ['Por estar abaixo do Trópico de Capricórnio, qual região tem estações do ano mais bem definidas e invernos mais frios?', 'Região Sul', 'Região Sul|Região Norte|Região Nordeste', 'No inverno, cidades serranas do Sul chegam a registrar geada e até neve.', 'Fica mais distante da Linha do Equador.'],
  ['Qual órgão oficial do governo brasileiro realiza o Censo e define a divisão regional do país?', 'IBGE', 'IBGE|ONU|FIFA', 'O Instituto Brasileiro de Geografia e Estatística (IBGE) organiza os dados e mapas oficiais do Brasil.', 'A sigla começa com Instituto Brasileiro de Geografia.'],
  ['O Pantanal, maior planície alagável do mundo, fica principalmente em qual região?', 'Centro-Oeste (MT e MS)', 'Centro-Oeste (MT e MS)|Sul (RS)|Nordeste (BA)', 'O Pantanal estende-se principalmente por Mato Grosso e Mato Grosso do Sul.', 'Fica no Centro-Oeste brasileiro.'],
  ['A Zona Franca de Manaus, importante polo industrial de eletrônicos, fica na Região:', 'Norte', 'Norte|Sudeste|Sul', 'Manaus é a capital do estado do Amazonas.', 'Manaus fica no coração da Região Norte.'],
  ['A Região Nordeste reúne expressões culturais como o frevo, o maracatu, o baião e a literatura de cordel.', 'Verdadeiro', 'Verdadeiro|Falso', 'Essas manifestações nasceram e floresceram nos estados nordestinos.', 'Pense nas festas juninas, no carnaval de Pernambuco e na música nordestina.'],
  ['A Região Sudeste é a menos populosa do Brasil.', 'Falso', 'Verdadeiro|Falso', 'Pelo contrário: o Sudeste concentra cerca de 40% de toda a população brasileira.', 'São Paulo e Rio de Janeiro ficam no Sudeste.'],
  ['O estado do Tocantins faz parte da Região Norte do Brasil.', 'Verdadeiro', 'Verdadeiro|Falso', 'Criado em 1988, o Tocantins integra a Região Norte na divisão oficial do IBGE.', 'Apesar de ficar próximo ao Centro-Oeste, pertence ao Norte.'],
  ['Cada uma das 5 regiões do Brasil apresenta semelhanças naturais, históricas e econômicas entre seus estados.', 'Verdadeiro', 'Verdadeiro|Falso', 'O IBGE agrupa os estados considerando características geográficas, sociais e econômicas em comum.', 'Regionalizar ajuda a planejar e estudar o país.']
]) {
  question('r', options.startsWith('Verdadeiro') ? 1 : 0, 'As 5 regiões do Brasil', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada região à sua característica marcante.', [['Norte', 'Maior região e Floresta Amazônica'], ['Nordeste', '9 estados e extenso litoral'], ['Centro-Oeste', 'Brasília e Pantanal']], 'Cada região tem identidade própria no território brasileiro.'],
  ['Relacione as regiões Sudeste e Sul aos seus destaques.', [['Sudeste', 'Maior população e polo industrial'], ['Sul', '3 estados e clima mais frio'], ['Distrito Federal', 'Sede do governo federal (Brasília)']], 'Observe a distribuição populacional e climática do país.'],
  ['Relacione os estados às suas capitais.', [['Amazonas (Norte)', 'Manaus'], ['Bahia (Nordeste)', 'Salvador'], ['Rio Grande do Sul (Sul)', 'Porto Alegre']], 'Conhecer estados e capitais facilita a leitura de mapas do Brasil.']
]) {
  question('r', 2, 'Mapa do Brasil', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Lembre da posição de cada estado no mapa.');
}
