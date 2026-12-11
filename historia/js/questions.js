'use strict';

const TOPICS = {
  f: 'Fontes históricas e tempo',
  p: 'Povos e formação do Brasil',
  c: 'Brasil Colônia e Independência',
  r: 'Cidadania e República',
  i: 'Imigração no Brasil',
  e: 'O fim da escravidão',
  d: 'Diversidade religiosa',
  k: 'Comunicação e fake news'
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
// 1. FONTES HISTÓRICAS E TEMPO (f) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['O que a História estuda principalmente?', 'As ações e transformações humanas ao longo do tempo', 'As ações e transformações humanas ao longo do tempo|Apenas cálculos geométricos|Somente o clima dos planetas', 'A História investiga como os grupos humanos viveram e mudaram com o tempo.', 'Pense no ser humano e no passar do tempo.'],
  ['Uma carta escrita há 80 anos é um exemplo de fonte:', 'Escrita', 'Escrita|Oral|Natural', 'Documentos em texto, como cartas e diários, são fontes escritas.', 'Observe que a informação está registrada em texto.'],
  ['Uma história contada por sua avó sobre a infância dela é uma fonte:', 'Oral', 'Oral|Escrita|Geológica', 'Relatos falados e entrevistas são fontes orais.', 'Lembre que “oral” vem de fala.'],
  ['Um vaso antigo encontrado por arqueólogos é uma fonte:', 'Material', 'Material|Oral|Digital', 'Objetos físicos produzidos por pessoas no passado são fontes materiais.', 'É algo que podemos tocar e observar como objeto.'],
  ['Uma fotografia antiga da sua cidade é uma fonte:', 'Visual', 'Visual|Sonora|Oral', 'Imagens como fotos, quadros e desenhos são fontes visuais.', 'Pense no sentido da visão.'],
  ['Quantos anos formam uma década?', '10 anos', '10 anos|100 anos|5 anos', 'Uma década equivale a um período de 10 anos.', 'Lembre da palavra “dez”.'],
  ['Quantos anos formam um século?', '100 anos', '100 anos|10 anos|1000 anos', 'Um século equivale a 100 anos.', 'Lembre de “cem”.'],
  ['Na linha do tempo, como os acontecimentos são organizados?', 'Do mais antigo para o mais recente', 'Do mais antigo para o mais recente|Em ordem alfabética|Sem seguir nenhuma ordem', 'A ordem cronológica começa nos fatos mais antigos e avança para os atuais.', 'Pense na sequência dos anos no calendário.'],
  ['O frevo, a capoeira e uma receita tradicional são exemplos de patrimônio:', 'Imaterial', 'Imaterial|Metálico|Privado', 'Saberes, danças, músicas e festas fazem parte do patrimônio cultural imaterial.', 'Não são prédios, mas tradições vivas.'],
  ['Um museu ou igreja histórica preservada é um exemplo de patrimônio:', 'Material', 'Material|Imaterial|Temporário', 'Construções e objetos preservados formam o patrimônio material.', 'São bens físicos que podemos visitar e ver.'],
  ['Para descobrir como era o uniforme da sua escola em 1990, qual fonte ajuda mais?', 'Uma foto antiga da turma de 1990', 'Uma foto antiga da turma de 1990|A previsão do tempo de hoje|Um livro de matemática', 'A fotografia mostra visualmente como as pessoas se vestiam na época.', 'Escolha a fonte que registra a imagem daquela época.'],
  ['Apenas documentos escritos por governantes servem como fonte histórica.', 'Falso', 'Verdadeiro|Falso', 'Cartas comuns, fotos, objetos, músicas e relatos orais também são fontes históricas valiosas.', 'Toda pista deixada pelas pessoas ajuda a contar a história.'],
  ['Se um fato ocorreu em 1950 e outro em 2010, qual aconteceu primeiro?', 'O de 1950', 'O de 1950|O de 2010|Aconteceram juntos', '1950 é anterior a 2010 na contagem dos anos.', 'O menor número na linha do tempo é o mais antigo.'],
  ['Um milênio equivale a quantos anos?', '1.000 anos', '1.000 anos|100 anos|500 anos', '“Milênio” vem de mil: 1.000 anos.', 'Associe “milênio” a “mil”.'],
  ['Quem são os profissionais que escavam e estudam objetos antigos deixados sob a terra?', 'Arqueólogos', 'Arqueólogos|Astrônomos|Meteorologistas', 'Os arqueólogos pesquisam vestígios materiais antigos.', 'Eles trabalham em sítios arqueológicos.'],
  ['O diário pessoal de uma criança escrito durante uma viagem é uma fonte histórica.', 'Verdadeiro', 'Verdadeiro|Falso', 'Diários revelam como as pessoas pensavam e viviam em determinado tempo.', 'Textos pessoais também são fontes escritas.'],
  ['Qual destas opções mostra uma mudança histórica nos meios de comunicação?', 'Passar das cartas de papel para mensagens instantâneas no celular', 'Passar das cartas de papel para mensagens instantâneas no celular|A água continuar molhada|O sol nascer no leste', 'A tecnologia criada pelos seres humanos mudou com o tempo.', 'Compare o que mudou na vida das pessoas.']
]) {
  question('f', options.startsWith('Verdadeiro') ? 1 : 0, 'Fontes e tempo histórico', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada exemplo ao tipo de fonte histórica.', [['Carta antiga', 'Fonte escrita'], ['Entrevista gravada', 'Fonte oral'], ['Moeda antiga', 'Fonte material']], 'Cartas são textos, entrevistas são falas e moedas são objetos.'],
  ['Relacione as medidas de tempo histórico.', [['Década', '10 anos'], ['Século', '100 anos'], ['Milênio', '1.000 anos']], 'Essas três unidades ajudam a situar grandes períodos históricos.'],
  ['Relacione os exemplos ao tipo de patrimônio cultural.', [['Centro histórico antigo', 'Patrimônio material'], ['Dança tradicional', 'Patrimônio imaterial'], ['Fotografia do século passado', 'Fonte visual']], 'Prédios são materiais, danças são imateriais e fotos são fontes visuais.']
]) {
  question('f', 2, 'Classificação de fontes', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe a natureza de cada vestígio.');
}

// =========================================================
// 2. POVOS E FORMAÇÃO DO BRASIL (p) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Antes da chegada dos portugueses em 1500, o território brasileiro:', 'Já era habitado por milhões de indígenas', 'Já era habitado por milhões de indígenas|Era completamente vazio|Era habitado apenas por europeus', 'Centenas de povos indígenas já viviam aqui há milhares de anos.', 'Lembre dos povos originários.'],
  ['Todos os povos indígenas do Brasil falavam exatamente a mesma língua.', 'Falso', 'Verdadeiro|Falso', 'Havia grande diversidade de línguas e costumes entre os diferentes povos indígenas.', 'Pense na variedade de povos espalhados pelo território.'],
  ['Qual alimento era muito cultivado pelos indígenas e faz parte da nossa culinária?', 'Mandioca', 'Mandioca|Trigo|Azeitona', 'A mandioca (e seus derivados como farinha e tapioca) é base da alimentação indígena.', 'Pense em tapioca e farinha.'],
  ['Palavras como “abacaxi”, “pipoca” e “jacaré” têm origem:', 'Indígena', 'Indígena|Inglesa|Japonesa', 'Muitas palavras de frutas, animais e lugares do português brasileiro vêm de línguas indígenas.', 'São termos ligados à natureza brasileira.'],
  ['Como os povos africanos foram trazidos para o Brasil durante o período colonial?', 'À força, como pessoas escravizadas', 'À força, como pessoas escravizadas|Como turistas em férias|Como reis convidados', 'Milhões de africanos foram sequestrados e trazidos à força nos navios negreiros.', 'Foi um processo violento de escravização.'],
  ['Qual destas manifestações culturais tem forte raiz afro-brasileira?', 'Capoeira e samba', 'Capoeira e samba|Valsa austríaca|Origami japonês', 'A capoeira e o samba nasceram da resistência e criatividade afro-brasileira.', 'Pense nas expressões musicais e corporais ligadas à cultura negra no Brasil.'],
  ['A partir do século XIX, o Brasil recebeu muitos imigrantes vindos de países como:', 'Itália, Alemanha e Japão', 'Itália, Alemanha e Japão|Marte e Lua|Apenas da Antártida', 'Milhões de imigrantes europeus, asiáticos e árabes vieram trabalhar no Brasil.', 'Pense nas colônias de imigrantes no Sul e Sudeste.'],
  ['A formação do povo brasileiro resulta principalmente da mistura e convivência entre:', 'Indígenas, africanos, europeus e outros imigrantes', 'Indígenas, africanos, europeus e outros imigrantes|Apenas portugueses|Apenas um único povo', 'Nossa cultura é plural e reúne contribuições de muitos povos.', 'Lembre dos três grupos principais e dos imigrantes.'],
  ['O respeito às terras indígenas é importante porque:', 'Garante a sobrevivência física e cultural desses povos', 'Garante a sobrevivência física e cultural desses povos|Impede o estudo da história|Acaba com a natureza', 'As terras indígenas protegem modos de vida tradicionais e também ajudam a preservar as florestas.', 'Relacione território, cultura e preservação.'],
  ['Pratos como o acarajé e palavras como “cafuné” e “moleque” mostram a influência:', 'Africana', 'Africana|Italiana|Alemã', 'A língua e a culinária brasileira têm forte marca dos povos africanos.', 'Pense na culinária baiana e em palavras do cotidiano.'],
  ['As aldeias indígenas atuais mantêm exatamente a mesma aparência de 500 anos atrás, sem poder usar nenhuma tecnologia.', 'Falso', 'Verdadeiro|Falso', 'Os povos indígenas são contemporâneos: mantêm suas tradições e também podem usar celular, computador e estudar em universidades.', 'Cultura é viva e muda sem deixar de ter identidade.'],
  ['Qual região brasileira recebeu grande número de imigrantes japoneses, especialmente para a agricultura?', 'Sudeste (como São Paulo) e parte do Sul', 'Sudeste (como São Paulo) e parte do Sul|Deserto do Saara|Polo Norte', 'São Paulo concentra a maior comunidade nipo-brasileira do mundo fora do Japão.', 'Pense onde há grandes bairros e colônias japonesas no Brasil.'],
  ['Valorizar a história afro-brasileira e indígena nas escolas ajuda a:', 'Combater o preconceito e reconhecer nossa verdadeira história', 'Combater o preconceito e reconhecer nossa verdadeira história|Criar divisão sem motivo|Esquecer o passado', 'Conhecer todas as matrizes culturais promove respeito e igualdade.', 'Educação histórica combate o racismo e o preconceito.'],
  ['Os povos indígenas utilizam os recursos da natureza pensando apenas no lucro imediato.', 'Falso', 'Verdadeiro|Falso', 'Tradicionalmente, os povos indígenas retiram da floresta o necessário para viver, respeitando os ciclos da natureza.', 'A relação indígena com a terra é de respeito e equilíbrio.'],
  ['Qual é o dia celebrado em abril no Brasil para valorizar e refletir sobre os povos indígenas?', '19 de abril', '19 de abril|25 de dezembro|7 de setembro', 'O Dia dos Povos Indígenas é lembrado em 19 de abril.', 'Acontece no mês de abril.'],
  ['O Dia da Consciência Negra é celebrado no Brasil em 20 de novembro em memória de:', 'Zumbi dos Palmares', 'Zumbi dos Palmares|Dom Pedro I|Tiradentes', '20 de novembro lembra a morte de Zumbi dos Palmares, símbolo da luta contra a escravidão.', 'Pense no líder do Quilombo dos Palmares.'],
  ['A diversidade cultural significa que existe apenas um jeito certo de viver e se vestir.', 'Falso', 'Verdadeiro|Falso', 'Diversidade cultural significa reconhecer e respeitar vários costumes, línguas e tradições.', '“Diversidade” vem de “diferentes”.']
]) {
  question('p', options.startsWith('Verdadeiro') ? 1 : 0, 'Diversidade e formação', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada herança cultural à sua origem principal.', [['Mandioca e palavra “pipoca”', 'Indígena'], ['Capoeira e acarajé', 'Africana'], ['Língua portuguesa', 'Europeia (portuguesa)']], 'Nossa cultura soma saberes indígenas, africanos e europeus.'],
  ['Relacione as datas comemorativas ao seu significado.', [['19 de abril', 'Dia dos Povos Indígenas'], ['20 de novembro', 'Dia da Consciência Negra'], ['13 de maio', 'Abolição da escravidão (1888)']], 'Cada data marca lutas e conquistas importantes na história do Brasil.'],
  ['Relacione o termo ao seu significado.', [['Escravização', 'Trabalho forçado sem liberdade'], ['Imigração', 'Mudança de pessoas para outro país'], ['Diversidade', 'Convivência de várias culturas']], 'Entender esses conceitos ajuda a ler a história com clareza.']
]) {
  question('p', 2, 'Heranças culturais', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada elemento à sua origem histórica.');
}

// =========================================================
// 3. BRASIL COLÔNIA E INDEPENDÊNCIA (c) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Em que ano os portugueses chegaram ao território que hoje é o Brasil?', '1500', '1500|1822|1889', 'A esquadra de Pedro Álvares Cabral chegou ao litoral baiano em 22 de abril de 1500.', 'É o início do século XVI.'],
  ['Quem comandou a expedição portuguesa que chegou ao Brasil em 1500?', 'Pedro Álvares Cabral', 'Pedro Álvares Cabral|Dom Pedro II|Zumbi dos Palmares', 'Pedro Álvares Cabral liderou a esquadra que partiu de Portugal.', 'O nome começa com Pedro Álvares.'],
  ['Qual foi o primeiro produto natural muito explorado pelos portugueses no Brasil?', 'Pau-brasil', 'Pau-brasil|Café|Petróleo', 'Do pau-brasil se extraía uma tinta vermelha valiosa na Europa.', 'Essa árvore deu nome ao nosso país.'],
  ['Como se chamava a troca de objetos (como espelhos e ferramentas) por madeira de pau-brasil?', 'Escambo', 'Escambo|Eleição|Imposto', 'Escambo é a troca direta de mercadorias sem usar dinheiro.', 'Não envolvia moedas ou dinheiro.'],
  ['Qual produto agrícola gerou grande riqueza nos engenhos do Brasil Colônia?', 'Cana-de-açúcar', 'Cana-de-açúcar|Soja|Trigo', 'O açúcar produzido nos engenhos nordestinos era vendido na Europa.', 'Do caldo dessa planta se faz o açúcar.'],
  ['O que eram os quilombos durante o período da escravidão?', 'Comunidades livres formadas por pessoas que fugiam da escravidão', 'Comunidades livres formadas por pessoas que fugiam da escravidão|Lojas de roupas|Navios de guerra portugueses', 'Os quilombos eram espaços de liberdade, resistência e organização.', 'O mais famoso foi o Quilombo dos Palmares.'],
  ['Qual foi o maior e mais famoso quilombo da história do Brasil?', 'Quilombo dos Palmares', 'Quilombo dos Palmares|Quilombo do Ipiranga|Quilombo de Lisboa', 'Localizado na Serra da Barriga (atual Alagoas), resistiu por quase um século.', 'Lembre de Zumbi dos Palmares.'],
  ['Quem foi o líder mais conhecido do Quilombo dos Palmares?', 'Zumbi dos Palmares', 'Zumbi dos Palmares|Dom João VI|Marechal Deodoro', 'Zumbi e Dandara lutaram pela liberdade no Quilombo dos Palmares.', 'Seu nome dá título ao Dia da Consciência Negra.'],
  ['No século XVIII, qual atividade econômica cresceu muito na região de Minas Gerais?', 'Mineração de ouro e diamantes', 'Mineração de ouro e diamantes|Plantação de soja|Pesca de baleias', 'A descoberta de ouro em Minas Gerais atraiu milhares de pessoas.', 'O próprio nome do estado já dá uma pista: “Minas”.'],
  ['Qual movimento colonial lutou pela independência em Minas Gerais no ano de 1789?', 'Inconfidência Mineira', 'Inconfidência Mineira|Proclamação da República|Semana de Arte Moderna', 'Tiradentes foi um dos participantes mais conhecidos desse movimento.', 'Aconteceu em Minas Gerais.'],
  ['Em que data o Brasil proclamou sua Independência de Portugal?', '7 de setembro de 1822', '7 de setembro de 1822|15 de novembro de 1889|22 de abril de 1500', 'Em 7 de setembro de 1822, o Brasil tornou-se independente.', 'É o feriado de 7 de setembro.'],
  ['Quem proclamou a Independência do Brasil em 1822?', 'Dom Pedro I', 'Dom Pedro I|Pedro Álvares Cabral|Getúlio Vargas', 'Dom Pedro I proclamou a Independência às margens do riacho Ipiranga.', 'Depois disso, ele se tornou o primeiro imperador do Brasil.'],
  ['Após a Independência em 1822, o Brasil passou a ser governado por um:', 'Imperador (Monarquia)', 'Imperador (Monarquia)|Presidente eleito|Governador-geral português', 'De 1822 a 1889 o Brasil foi um Império.', 'Dom Pedro I e Dom Pedro II foram imperadores.'],
  ['A abolição oficial da escravidão no Brasil aconteceu em 1888, por meio da:', 'Lei Áurea', 'Lei Áurea|Constituição de 1988|Carta de Caminha', 'Assinada em 13 de maio de 1888, após intensa luta abolicionista.', 'Essa lei ficou conhecida como Lei Áurea.'],
  ['Durante o período colonial, o Brasil podia comercializar livremente com qualquer país do mundo.', 'Falso', 'Verdadeiro|Falso', 'Pelo pacto colonial, a colônia só podia comercializar diretamente com a metrópole (Portugal).', 'Portugal controlava o comércio da colônia.'],
  ['O texto de Pero Vaz de Caminha escrito em 1500 contando sobre a chegada ao Brasil é uma fonte escrita famosa.', 'Verdadeiro', 'Verdadeiro|Falso', 'A Carta de Pero Vaz de Caminha é um dos primeiros registros escritos feitos pelos portugueses sobre o Brasil.', 'Ele era o escrivão da esquadra de Cabral.'],
  ['O que mudou na vida do país com a Independência de 1822?', 'O Brasil deixou de obedecer ao governo de Portugal e passou a ter governo próprio', 'O Brasil deixou de obedecer ao governo de Portugal e passou a ter governo próprio|A língua oficial mudou para inglês|O território diminuiu pela metade', 'Independência política significa autonomia para governar o próprio país.', 'Deixou de ser colônia portuguesa.']
]) {
  question('c', options.startsWith('Verdadeiro') ? 1 : 0, 'Colônia e Independência', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione os marcos históricos aos seus anos.', [['Chegada dos portugueses', '1500'], ['Independência do Brasil', '1822'], ['Abolição da escravidão', '1888']], '1500 inicia a colonização, 1822 a independência e 1888 a abolição.'],
  ['Relacione os ciclos econômicos coloniais aos seus produtos.', [['Início do século XVI', 'Pau-brasil'], ['Engenhos do Nordeste', 'Cana-de-açúcar'], ['Século XVIII em Minas', 'Ouro']], 'Cada fase teve um produto principal explorado na colônia.'],
  ['Relacione os personagens históricos ao seu papel.', [['Pedro Álvares Cabral', 'Comandou a esquadra de 1500'], ['Zumbi dos Palmares', 'Liderou resistência no quilombo'], ['Dom Pedro I', 'Proclamou a Independência']], 'Cada personagem marcou um momento distinto da nossa história.']
]) {
  question('c', 2, 'Cronologia colonial', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Lembre a ordem dos acontecimentos.');
}

// =========================================================
// 4. CIDADANIA E REPÚBLICA (r) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Em que data foi proclamada a República no Brasil?', '15 de novembro de 1889', '15 de novembro de 1889|7 de setembro de 1822|22 de abril de 1500', 'Em 15 de novembro de 1889, o Brasil deixou de ser Império e virou República.', 'É o feriado de 15 de novembro.'],
  ['Quem foi o primeiro presidente da República do Brasil?', 'Marechal Deodoro da Fonseca', 'Marechal Deodoro da Fonseca|Dom Pedro I|Tiradentes', 'Deodoro da Fonseca liderou a Proclamação da República em 1889.', 'Ele era marechal do Exército.'],
  ['Qual é a diferença principal entre Monarquia e República?', 'Na Monarquia governa um rei ou imperador; na República o governante é eleito por tempo limitado', 'Na Monarquia governa um rei ou imperador; na República o governante é eleito por tempo limitado|Na República não existem leis|Na Monarquia todos votam para rei', 'Na República o poder vem do povo e os mandatos têm prazo definido.', 'Pense em imperador versus presidente.'],
  ['O que significa exercer a cidadania?', 'Ter direitos respeitados e cumprir deveres na sociedade', 'Ter direitos respeitados e cumprir deveres na sociedade|Apenas assistir à televisão|Morar em outro país', 'Cidadania une direitos (educação, saúde) e deveres (respeito, cuidado coletivo).', 'Lembre da relação entre direitos e deveres.'],
  ['Qual destes é um direito garantido a todas as crianças no Brasil?', 'Acesso à escola e à saúde', 'Acesso à escola e à saúde|Trabalhar em lugar perigoso|Dirigir automóveis aos 10 anos', 'A Constituição e o ECA garantem educação, saúde e proteção à infância.', 'Pense no que protege o desenvolvimento da criança.'],
  ['Qual destes é um dever de todo cidadão?', 'Respeitar as leis e cuidar dos espaços públicos', 'Respeitar as leis e cuidar dos espaços públicos|Jogar lixo nas ruas|Desrespeitar sinais de trânsito', 'Cuidar da cidade e respeitar o próximo garante boa convivência.', 'Dever é uma responsabilidade com o coletivo.'],
  ['Na democracia, qual é a principal forma de escolher prefeitos, governadores e presidentes?', 'Pelo voto livre e secreto', 'Pelo voto livre e secreto|Por herança de família|Por sorteio', 'O voto secreto garante que cada eleitor escolha livremente sem pressão.', 'Pense no dia das eleições.'],
  ['Como se chama a lei mais importante de um país, que organiza os direitos e o governo?', 'Constituição', 'Constituição|Receituário|Almanaque', 'Nenhuma outra lei pode contrariar a Constituição.', 'No Brasil temos a Constituição de 1988.'],
  ['Qual lei brasileira protege especialmente os direitos de crianças e adolescentes?', 'ECA (Estatuto da Criança e do Adolescente)', 'ECA (Estatuto da Criança e do Adolescente)|Código de Obras|Lei do Silêncio', 'O ECA foi criado em 1990 para garantir proteção integral à infância e adolescência.', 'Sua sigla tem três letras: E-C-A.'],
  ['Quais são os quatro símbolos oficiais do Brasil?', 'Bandeira Nacional, Hino Nacional, Armas Nacionais e Selo Nacional', 'Bandeira Nacional, Hino Nacional, Armas Nacionais e Selo Nacional|Apenas a bandeira e o futebol|Mapa, passaporte, moeda e hino', 'Esses quatro símbolos estão definidos em lei como símbolos oficiais da República.', 'Lembre da bandeira, do hino, do brasão (armas) e do selo.'],
  ['Na Bandeira do Brasil está escrita a frase:', 'Ordem e Progresso', 'Ordem e Progresso|Liberdade e Paz|União e Força', 'A faixa branca traz o lema “Ordem e Progresso”.', 'Observe o centro da bandeira brasileira.'],
  ['No Brasil, os jovens podem começar a votar facultativamente (se quiserem) a partir dos:', '16 anos', '16 anos|10 anos|25 anos', 'Aos 16 e 17 anos o voto é facultativo; a partir dos 18 anos é obrigatório.', 'É antes dos 18 anos.'],
  ['Os três poderes que organizam o governo na República brasileira são:', 'Executivo, Legislativo e Judiciário', 'Executivo, Legislativo e Judiciário|Norte, Sul e Leste|Escola, Hospital e Banco', 'O Legislativo faz as leis, o Executivo administra e o Judiciário julga conforme a lei.', 'Cada poder tem uma função para evitar concentração de poder.'],
  ['Qual poder é responsável por criar as leis da cidade, do estado ou do país?', 'Poder Legislativo', 'Poder Legislativo|Poder Judiciário|Poder Executivo', 'Vereadores, deputados e senadores fazem parte do Legislativo.', '“Legislativo” vem de “lei”.'],
  ['Na democracia, todas as pessoas são iguais perante a lei.', 'Verdadeiro', 'Verdadeiro|Falso', 'A igualdade jurídica é um princípio fundamental da democracia e da Constituição.', 'A lei vale para todos sem privilégios.'],
  ['Crianças podem ajudar na cidadania cuidando da escola, economizando água e respeitando os colegas.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cidadania se pratica desde cedo nas atitudes diárias de respeito e cuidado.', 'Atitudes cotidianas também constroem a comunidade.'],
  ['O voto feminino no Brasil só foi conquistado na década de 1930, após muita mobilização das mulheres.', 'Verdadeiro', 'Verdadeiro|Falso', 'Em 1932, as mulheres conquistaram o direito ao voto no Brasil.', 'Os direitos políticos foram ampliados com lutas históricas.']
]) {
  question('r', options.startsWith('Verdadeiro') ? 1 : 0, 'República e cidadania', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione os três poderes à sua função principal.', [['Poder Legislativo', 'Criar e aprovar leis'], ['Poder Executivo', 'Administrar o país, estado ou cidade'], ['Poder Judiciário', 'Julgar e garantir o cumprimento das leis']], 'A divisão em três poderes equilibra a democracia.'],
  ['Relacione cada item ao seu conceito.', [['Constituição', 'Lei máxima do país'], ['ECA', 'Proteção à criança e ao adolescente'], ['Voto', 'Escolha de representantes']], 'Esses instrumentos sustentam a cidadania brasileira.'],
  ['Relacione as datas republicanas ao que representam.', [['15 de novembro de 1889', 'Proclamação da República'], ['1932', 'Conquista do voto feminino'], ['1988', 'Constituição atual do Brasil']], 'A República brasileira passou por várias conquistas ao longo do tempo.']
]) {
  question('r', 2, 'Organização do país', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada termo à sua função.');
}

// =========================================================
// 5. IMIGRAÇÃO NO BRASIL (i) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Quem são os imigrantes?', 'Pessoas que deixam seu país de origem para morar em outro país', 'Pessoas que deixam seu país de origem para morar em outro país|Pessoas que viajam apenas por um fim de semana|Moradores que nunca saíram do bairro', 'Imigrante é quem entra em um novo país para viver, trabalhar ou estudar.', 'Diferencie turista (passeio curto) de imigrante (moradia).'],
  ['Qual foi um dos principais motivos que trouxe milhões de imigrantes ao Brasil entre os séculos XIX e XX?', 'Busca por trabalho, terra e melhores condições de vida', 'Busca por trabalho, terra e melhores condições de vida|Fugir do calor do verão|Procurar neve no litoral', 'Muitos fugiam de guerras, pobreza ou falta de emprego em seus países.', 'Pense em oportunidades de trabalho e segurança.'],
  ['Em São Paulo, muitos imigrantes italianos e espanhóis foram trabalhar inicialmente nas:', 'Lavouras de café e nas fábricas das cidades', 'Lavouras de café e nas fábricas das cidades|Minas de diamantes do Polo Sul|Plataformas de petróleo', 'Com o fim gradual da escravidão, os cafeicultores contrataram mão de obra imigrante.', 'O café era o principal produto do Sudeste naquele período.'],
  ['Em 1908, o navio Kasato Maru trouxe ao porto de Santos o primeiro grande grupo oficial de imigrantes:', 'Japoneses', 'Japoneses|Franceses|Suecos', 'O navio Kasato Maru marcou o início da imigração japonesa no Brasil.', 'Esse marco aconteceu em 1908 no litoral paulista.'],
  ['Quais regiões brasileiras receberam grande número de colônias alemãs e italianas no século XIX?', 'Sul e Sudeste', 'Sul e Sudeste|Apenas o centro da Amazônia|Somente Fernando de Noronha', 'Estados como Rio Grande do Sul, Santa Catarina, Paraná e São Paulo receberam muitos colonos.', 'Pense nas festas típicas do Sul e Sudeste.'],
  ['Os imigrantes sírios e libaneses ficaram muito conhecidos no Brasil por sua atuação no:', 'Comércio e na culinária (como esfirra e quibe)', 'Comércio e na culinária (como esfirra e quibe)|Transporte marítimo de gelo|Cultivo exclusivo de cacau', 'Muitos trabalharam como mascates (vendedores ambulantes) e abriram lojas pelas cidades.', 'Lembre dos pratos árabes famosos no Brasil.'],
  ['Qual destas comidas entrou no cardápio brasileiro por influência dos imigrantes italianos?', 'Pizza e macarrão', 'Pizza e macarrão|Acarajé e vatapá|Tapioca e beiju', 'Massas e pizzas vieram da tradição italiana e ganharam adaptações no Brasil.', 'Pense na culinária da Itália.'],
  ['Qual destes alimentos tem ligação com a imigração japonesa no Brasil?', 'Sushi e cultivo variado de hortaliças e frutas', 'Sushi e cultivo variado de hortaliças e frutas|Feijoada colonial|Pão de queijo mineiro', 'Além da culinária, agricultores japoneses modernizaram o cultivo de verduras e frutas no país.', 'Lembre dos hortifrutis e da culinária do Japão.'],
  ['As pessoas que saem de seu país fugindo de guerras, perseguições ou graves crises são chamadas de:', 'Refugiados', 'Refugiados|Turistas|Astronautas', 'Refugiados precisam de proteção e acolhimento em outros países.', 'Eles não saem por passeio, mas por necessidade de proteção.'],
  ['Atualmente, o Brasil recebe imigrantes vindos de países vizinhos e de outros continentes, como Venezuela, Haiti e Bolívia.', 'Verdadeiro', 'Verdadeiro|Falso', 'A imigração é um fenômeno contínuo na história e segue acontecendo hoje.', 'Pense nos movimentos migratórios recentes na América Latina.'],
  ['Os imigrantes que chegavam ao Brasil no século XIX nunca enfrentavam dificuldades de idioma ou de trabalho.', 'Falso', 'Verdadeiro|Falso', 'Eles enfrentavam saudade, barreiras no idioma e muitas vezes jornadas duras de trabalho.', 'Mudar de país envolve grandes desafios de adaptação.'],
  ['O prédio da Hospedaria dos Imigrantes, em São Paulo, hoje funciona como museu para preservar a memória da imigração.', 'Verdadeiro', 'Verdadeiro|Falso', 'O Museu da Imigração guarda documentos, objetos e histórias de quem chegou ao Brasil.', 'É uma importante fonte histórica sobre o tema.'],
  ['Qual atitude respeita os direitos dos imigrantes que vivem no Brasil hoje?', 'Garantir acesso à escola, à saúde e tratar com respeito', 'Garantir acesso à escola, à saúde e tratar com respeito|Proibir que falem sua língua materna em família|Impedir que trabalhem', 'Todos os seres humanos merecem respeito, acolhimento e direitos básicos.', 'Pense em empatia e direitos humanos.'],
  ['Como se chama o movimento de saída de pessoas de dentro do próprio Brasil de um estado ou região para outra (como do Nordeste para o Sudeste)?', 'Migração interna', 'Migração interna|Imigração espacial|Turismo internacional', 'Migração interna acontece dentro das fronteiras do mesmo país.', '“Interna” significa dentro do próprio país.'],
  ['Por que muitas famílias brasileiras migraram do campo para as cidades ao longo do século XX?', 'Em busca de empregos nas indústrias, escolas e serviços urbanos', 'Em busca de empregos nas indústrias, escolas e serviços urbanos|Porque a água dos rios acabou no campo|Porque era proibido plantar', 'Esse processo ficou conhecido como êxodo rural.', 'As cidades cresceram muito com a chegada de trabalhadores do campo.'],
  ['A palavra “emigrante” indica quem SAI de um país, e “imigrante” indica quem ENTRA em um país.', 'Verdadeiro', 'Verdadeiro|Falso', 'São dois olhares sobre a mesma viagem: quem parte emigra; quem chega imigra.', 'E = sair (exterior); I = entrar (ir para dentro).'],
  ['A mistura de tradições indígenas, africanas, portuguesas e de outros imigrantes tornou a cultura brasileira mais rica e variada.', 'Verdadeiro', 'Verdadeiro|Falso', 'Festas, músicas, vocabulário e gastronomia mostram essa pluralidade.', 'Diversidade fortalece a cultura do país.']
]) {
  question('i', options.startsWith('Verdadeiro') ? 1 : 0, 'Imigração e deslocamentos', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada grupo de imigrantes a uma contribuição cultural no Brasil.', [['Italianos', 'Pizza, macarrão e cultivo de café/uvas'], ['Japoneses', 'Horticultura e culinária como sushi'], ['Sírios e libaneses', 'Comércio, esfirra e quibe']], 'Cada povo trouxe saberes que enriqueceram o cotidiano brasileiro.'],
  ['Relacione os conceitos de migração.', [['Imigrante', 'Quem entra para morar em outro país'], ['Emigrante', 'Quem sai do seu país para viver fora'], ['Refugiado', 'Quem foge de guerras ou perseguições']], 'Entender cada termo ajuda a ler notícias e mapas históricos.'],
  ['Relacione os períodos migratórios no Brasil.', [['1908 (Kasato Maru)', 'Chegada organizada de imigrantes japoneses'], ['Século XIX', 'Grandes levas europeias para lavouras e colônias'], ['Século XXI', 'Chegada de venezuelanos, haitianos e outros povos']], 'A imigração faz parte tanto do passado quanto do presente do Brasil.']
]) {
  question('i', 2, 'História das imigrações', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada grupo ou termo ao seu contexto.');
}

// =========================================================
// 6. O FIM DA ESCRAVIDÃO (e) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Qual foi o último país das Américas a abolir oficialmente a escravidão?', 'Brasil', 'Brasil|México|Canadá', 'O Brasil só aboliu oficialmente a escravidão em 1888, sendo o último das Américas.', 'Lembre da data de 13 de maio de 1888.'],
  ['Em que data foi assinada a Lei Áurea, declarando o fim da escravidão no Brasil?', '13 de maio de 1888', '13 de maio de 1888|7 de setembro de 1822|15 de novembro de 1889', 'A Lei Áurea foi assinada em 13 de maio de 1888.', 'Aconteceu um ano antes da Proclamação da República.'],
  ['Quem assinou a Lei Áurea em 1888?', 'Princesa Isabel', 'Princesa Isabel|Pedro Álvares Cabral|Marechal Deodoro', 'A Princesa Isabel era regente do Império quando assinou a lei pressionada pelo movimento abolicionista.', 'Ela substituiu o pai, Dom Pedro II, naquele momento.'],
  ['O fim da escravidão aconteceu apenas por bondade de quem governava.', 'Falso', 'Verdadeiro|Falso', 'Ele foi conquistado após séculos de resistência negra, fugas, quilombos e forte campanha abolicionista.', 'Nunca esqueça o protagonismo de quem lutou pela liberdade.'],
  ['Qual lei de 1850 proibiu a entrada de novos africanos escravizados trazidos pelo oceano Atlântico?', 'Lei Eusébio de Queirós', 'Lei Eusébio de Queirós|Lei do Ventre Livre|Lei Áurea', 'A Lei Eusébio de Queirós encerrou o tráfico transatlântico de escravizados para o Brasil.', 'Ela foi aprovada em 1850, antes das leis de 1871 e 1885.'],
  ['O que determinava a Lei do Ventre Livre, aprovada em 1871?', 'Que os filhos de mulheres escravizadas nascidos a partir daquela data seriam livres', 'Que os filhos de mulheres escravizadas nascidos a partir daquela data seriam livres|Que todos os escravizados ganhariam terras|Que a República começava naquele ano', 'Apesar do nome, muitas crianças continuavam trabalhando até os 21 anos para os senhores.', '“Ventre livre” refere-se aos bebês que nasciam.'],
  ['O que estabelecia a Lei dos Sexagenários (1885)?', 'Liberdade aos escravizados com mais de 60 anos de idade', 'Liberdade aos escravizados com mais de 60 anos de idade|Proibição da pesca|Fim dos impostos sobre o açúcar', 'Na prática, poucas pessoas escravizadas chegavam aos 60 anos devido ao trabalho duro.', '“Sexagenário” significa pessoa de 60 anos ou mais.'],
  ['Quem foi Luiz Gama na luta pelo fim da escravidão?', 'Ex-escravizado, advogado e jornalista que libertou centenas de pessoas na Justiça', 'Ex-escravizado, advogado e jornalista que libertou centenas de pessoas na Justiça|Um navegador português de 1500|Um imperador romano', 'Luiz Gama é um dos maiores símbolos da luta abolicionista brasileira.', 'Ele usou as leis e os tribunais para conquistar liberdades.'],
  ['Qual cidade ou província brasileira aboliu a escravidão ainda em 1884, quatro anos antes da Lei Áurea?', 'Ceará', 'Ceará|São Paulo|Santa Catarina', 'O Ceará (com destaque para o jangadeiro Dragão do Mar) aboliu a escravidão em 1884.', 'Fica na Região Nordeste e ficou conhecido como “Terra da Luz”.'],
  ['O que aconteceu com a maioria das pessoas libertas logo após a Lei Áurea de 1888?', 'Não receberam terras, indenização ou apoio escolar, enfrentando muita desigualdade', 'Não receberam terras, indenização ou apoio escolar, enfrentando muita desigualdade|Receberam fazendas e salários altos do governo|Voltaram todas no dia seguinte para a Europa', 'A falta de políticas de inclusão gerou desigualdades que impactam a sociedade até hoje.', 'A lei deu liberdade jurídica, mas não garantiu condições materiais de vida.'],
  ['Qual escritor(a) brasileiro(a) escreveu o romance “Úrsula” (1859), denunciando a escravidão?', 'Maria Firmina dos Reis', 'Maria Firmina dos Reis|Pedro Álvares Cabral|Dom Pedro I', 'Maria Firmina dos Reis foi uma professora e escritora negra maranhense pioneira no abolicionismo.', 'Ela publicou o primeiro romance abolicionista escrito por uma mulher no Brasil.'],
  ['Como os quilombos contribuíram para enfraquecer o sistema escravista?', 'Acolhendo fugitivos e mostrando que era possível viver em liberdade e organização própria', 'Acolhendo fugitivos e mostrando que era possível viver em liberdade e organização própria|Vendendo pessoas para outras fazendas|Ajudando a aumentar os impostos coloniais', 'Os quilombos eram territórios de resistência e autonomia.', 'Eles desafiavam o controle dos senhores de engenho e fazendas.'],
  ['O jornalismo e os clubes abolicionistas ajudaram a convencer a população de que a escravidão era injusta.', 'Verdadeiro', 'Verdadeiro|Falso', 'Jornais, peças de teatro e comícios mobilizaram a opinião pública pelo fim da escravidão.', 'José do Patrocínio e Joaquim Nabuco participaram intensamente dessa campanha.'],
  ['No dia 20 de novembro celebramos o Dia da Consciência Negra para refletir sobre a luta contra o racismo e a valorização da cultura negra.', 'Verdadeiro', 'Verdadeiro|Falso', 'A data homenageia Zumbi dos Palmares e reforça o compromisso com a igualdade racial.', '20 de novembro é marco de memória e cidadania.'],
  ['A abolição de 1888 acabou automaticamente com todo o preconceito racial no Brasil.', 'Falso', 'Verdadeiro|Falso', 'O racismo persistiu na sociedade e exigiu lutas contínuas por leis antidiscriminação e igualdade de oportunidades.', 'Leis mudam regras, mas transformar mentalidades leva tempo e luta social.'],
  ['Qual estado também decretou o fim da escravidão em 1884, logo após o Ceará?', 'Amazonas', 'Amazonas|Rio Grande do Sul|Minas Gerais', 'Ceará e Amazonas anteciparam a abolição em 1884.', 'Fica na Região Norte.'],
  ['A Constituição de 1988 define o racismo como crime inafiançável e imprescritível no Brasil.', 'Verdadeiro', 'Verdadeiro|Falso', 'A lei atual protege a igualdade e pune a discriminação racial.', 'Combater o racismo é um dever de todos e uma regra constitucional.']
]) {
  question('e', options.startsWith('Verdadeiro') ? 1 : 0, 'Abolição e resistência', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione as leis abolicionistas ao seu ano e conteúdo.', [['Lei Eusébio de Queirós (1850)', 'Proibiu o tráfico de africanos pelo mar'], ['Lei do Ventre Livre (1871)', 'Filhos de escravizadas nasciam livres'], ['Lei Áurea (1888)', 'Aboliu oficialmente a escravidão']], 'A sequência de leis mostra a pressão crescente pelo fim da escravidão.'],
  ['Relacione personagens da luta contra a escravidão.', [['Zumbi dos Palmares', 'Líder do Quilombo dos Palmares'], ['Luiz Gama', 'Advogado abolicionista que libertou centenas'], ['Maria Firmina dos Reis', 'Escritora abolicionista de “Úrsula”']], 'A resistência teve líderes quilombolas, juristas e escritores.'],
  ['Relacione os conceitos ligados ao tema.', [['Abolicionismo', 'Movimento pelo fim da escravidão'], ['Quilombo', 'Comunidade livre de resistência negra'], ['Pós-abolição', 'Período de luta por direitos após 1888']], 'Cada termo explica uma etapa dessa história.']
]) {
  question('e', 2, 'Cronologia da abolição', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe as datas e os significados de cada lei.');
}

// =========================================================
// 7. DIVERSIDADE RELIGIOSA (d) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['O que significa diversidade religiosa?', 'A existência de muitas religiões e crenças diferentes na sociedade', 'A existência de muitas religiões e crenças diferentes na sociedade|A obrigação de todos terem a mesma fé|A proibição de festas tradicionais', 'Em um país diverso como o Brasil, convivem muitas tradições espirituais.', '“Diversidade” significa variedade com respeito.'],
  ['O que significa dizer que o Brasil é um Estado laico?', 'O governo não tem religião oficial e deve respeitar todas as crenças e quem não tem religião', 'O governo não tem religião oficial e deve respeitar todas as crenças e quem não tem religião|É proibido construir templos ou igrejas|Apenas uma religião pode existir', 'Estado laico garante liberdade de consciência e igualdade entre cidadãos de qualquer fé.', 'Laico = separado de uma única religião oficial.'],
  ['Qual documento garante a liberdade religiosa como um direito no Brasil?', 'Constituição Federal de 1988', 'Constituição Federal de 1988|Manual do trânsito|Tabela periódica', 'A Constituição assegura que ninguém pode ser discriminado por sua crença.', 'É a lei máxima do país.'],
  ['O candomblé e a umbanda são religiões brasileiras com forte influência das tradições:', 'Africanas (e, no caso da umbanda, também indígenas e cristãs)', 'Africanas (e, no caso da umbanda, também indígenas e cristãs)|Gregas antigas|Egípcias modernas apenas', 'São religiões de matriz africana que fazem parte da cultura e história do Brasil.', 'Valorize as religiões de matriz africana e combata o preconceito contra elas.'],
  ['Qual destas afirmações sobre os povos indígenas e a espiritualidade está correta?', 'Cada povo indígena tem suas próprias crenças, mitos e rituais ligados à natureza', 'Cada povo indígena tem suas próprias crenças, mitos e rituais ligados à natureza|Os povos indígenas não possuem espiritualidade|Todos os povos indígenas praticam o mesmo ritual', 'A espiritualidade indígena valoriza a relação sagrada com a terra, as águas e os ancestrais.', 'Há grande variedade entre os povos indígenas.'],
  ['O que é intolerância religiosa?', 'Ofender, discriminar, ameaçar ou atacar pessoas por causa de sua religião ou crença', 'Ofender, discriminar, ameaçar ou atacar pessoas por causa de sua religião ou crença|Conhecer a história de diferentes povos|Respeitar os dias sagrados dos colegas', 'No Brasil, a intolerância religiosa é crime previsto em lei.', 'Intolerância é a falta de respeito às diferenças.'],
  ['Se um colega segue uma religião diferente da sua (ou não segue nenhuma), qual é a atitude correta?', 'Respeitar sua escolha e conviver em paz', 'Respeitar sua escolha e conviver em paz|Zombar das roupas ou símbolos dele|Tentar forçá-lo a mudar de ideia', 'O respeito mútuo é a base da boa convivência escolar e cidadã.', 'Trate a crença do outro com o mesmo respeito que deseja para a sua.'],
  ['Quais religiões cristãs têm milhões de seguidores no Brasil?', 'Catolicismo e igrejas evangélicas (protestantes)', 'Catolicismo e igrejas evangélicas (protestantes)|Apenas budismo|Apenas xintoísmo', 'O cristianismo chegou com os europeus e se diversificou em várias denominações no país.', 'São as duas maiores vertentes cristãs no Brasil.'],
  ['Além do cristianismo e das religiões de matriz africana, também existem no Brasil praticantes de:', 'Espiritismo, judaísmo, islamismo, budismo e outras crenças', 'Espiritismo, judaísmo, islamismo, budismo e outras crenças|Nenhuma outra religião|Apenas religiões inventadas ontem', 'O Brasil abriga comunidades religiosas vindas de várias partes do mundo.', 'Pense na diversidade trazida também pelos imigrantes.'],
  ['Pessoas ateias ou agnósticas (que não seguem nenhuma religião) também têm seus direitos garantidos pelo Estado laico.', 'Verdadeiro', 'Verdadeiro|Falso', 'A liberdade de crença inclui o direito de crer e o direito de não seguir religião alguma.', 'A Constituição protege todos os cidadãos igualmente.'],
  ['Nas escolas públicas de um país laico, o objetivo de estudar diferentes religiões é:', 'Promover o conhecimento, o respeito e combater o preconceito', 'Promover o conhecimento, o respeito e combater o preconceito|Converter os alunos a uma única fé|Proibir que os alunos falem de suas famílias', 'Conhecer o outro ajuda a derrubar estereótipos e intolerância.', 'Educação para a tolerância e cultura de paz.'],
  ['Qual atitude ajuda a preservar espaços sagrados de qualquer religião (igrejas, terreiros, sinagogas, mesquitas, templos)?', 'Respeitar esses locais e denunciar qualquer vandalismo ou agressão', 'Respeitar esses locais e denunciar qualquer vandalismo ou agressão|Pichar os muros de quem pensa diferente|Impedir celebrações pacíficas', 'Todos os locais de culto merecem proteção e respeito.', 'Proteger lugares sagrados é defender a liberdade religiosa.'],
  ['O diálogo inter-religioso busca:', 'Construir paz, respeito e ações solidárias entre diferentes crenças', 'Construir paz, respeito e ações solidárias entre diferentes crenças|Descobrir qual religião deve mandar nas outras|Acabar com as festas populares', 'Mesmo com crenças distintas, todos podem colaborar pelo bem comum.', '“Inter-religioso” significa conversa respeitosa entre religiões.'],
  ['Muitas músicas, danças e festas brasileiras têm relação com tradições religiosas diversas.', 'Verdadeiro', 'Verdadeiro|Falso', 'Festas juninas, Círio de Nazaré, Lavagem do Bonfim e outras celebrações mostram essa riqueza cultural.', 'Religião e cultura muitas vezes se encontram nas celebrações populares.'],
  ['Discriminar uma pessoa por usar guias, véu, quipá, crucifixo ou outro símbolo religioso é intolerância religiosa.', 'Verdadeiro', 'Verdadeiro|Falso', 'Símbolos religiosos fazem parte da identidade e da fé de cada pessoa e devem ser respeitados.', 'Respeito inclui os símbolos e vestimentas de cada fé.'],
  ['Em uma sala de aula respeitosa, ninguém precisa esconder sua fé por medo de sofrer bullying.', 'Verdadeiro', 'Verdadeiro|Falso', 'A escola deve ser um ambiente seguro e acolhedor para todas as crianças.', 'Combater o bullying religioso é dever de todos.'],
  ['Qual valor aparece em quase todas as grandes tradições religiosas e éticas do mundo?', 'Respeito ao próximo, solidariedade e paz', 'Respeito ao próximo, solidariedade e paz|Violência contra os vizinhos|Egoísmo extremo', 'Apesar das diferenças de rituais, muitas tradições ensinam a cuidar uns dos outros.', 'Pense na regra de ouro: tratar bem o próximo.']
]) {
  question('d', options.startsWith('Verdadeiro') ? 1 : 0, 'Liberdade e respeito religioso', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada conceito ao seu significado.', [['Estado laico', 'Governo sem religião oficial que respeita todas'], ['Liberdade religiosa', 'Direito de escolher ou não seguir uma fé'], ['Intolerância religiosa', 'Preconceito ou ataque contra a fé de alguém']], 'Esses conceitos garantem convivência democrática.'],
  ['Relacione os espaços sagrados às suas tradições.', [['Terreiro', 'Candomblé e Umbanda'], ['Sinagoga', 'Judaísmo'], ['Mesquita', 'Islamismo']], 'Cada tradição religiosa possui seus locais de encontro e oração.'],
  ['Relacione atitudes na escola aos seus efeitos.', [['Ouvir e respeitar colegas de outra fé', 'Cultura de paz'], ['Zombar de símbolos religiosos', 'Intolerância religiosa'], ['Estudar diferentes tradições', 'Combate ao preconceito']], 'O conhecimento e o respeito constroem uma escola justa.']
]) {
  question('d', 2, 'Convivência e diversidade', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada conceito ao seu papel na sociedade.');
}

// =========================================================
// 8. DIREITO À COMUNICAÇÃO E FAKE NEWS (k) — 20 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['O que são fake news?', 'Notícias falsas criadas ou espalhadas para enganar as pessoas', 'Notícias falsas criadas ou espalhadas para enganar as pessoas|Reportagens checadas por jornalistas sérios|Avisos oficiais da escola', '“Fake” significa falso em inglês, e “news” significa notícias.', 'Desconfie de mensagens sem fonte ou muito exageradas.'],
  ['Por que o direito à comunicação é importante na democracia?', 'Porque permite às pessoas se informar, expressar ideias e participar da sociedade', 'Porque permite às pessoas se informar, expressar ideias e participar da sociedade|Para que todos espalhem boatos sem checar|Para proibir livros e jornais', 'Cidadãos bem informados participam melhor da vida em comunidade.', 'Informação confiável fortalece a cidadania.'],
  ['Qual é a primeira atitude ao receber uma mensagem alarmante no celular sem autor nem link de fonte confiável?', 'Não compartilhar e verificar se a notícia é verdadeira', 'Não compartilhar e verificar se a notícia é verdadeira|Encaminhar imediatamente para toda a família|Acreditar na hora porque tem muitos emojis', 'Compartilhar sem verificar ajuda a espalhar mentiras rapidamente.', 'Na dúvida, nunca encaminhe!'],
  ['Qual pista costuma aparecer com frequência em fake news?', 'Título muito exagerado, cheio de letras maiúsculas e sem citar fonte confiável', 'Título muito exagerado, cheio de letras maiúsculas e sem citar fonte confiável|Data clara, autor identificado e dados oficiais|Explicação calma com fontes verificadas', 'Notícias falsas tentam provocar medo ou raiva para gerar cliques.', 'Observe o tom da manchete e se há fonte real.'],
  ['Qual foi a ordem histórica aproximada de surgimento desses meios de comunicação?', 'Carta impressa → Rádio → Televisão → Internet', 'Carta impressa → Rádio → Televisão → Internet|Internet → Rádio → Carta impressa → TV|TV → Carta → Internet → Rádio', 'Os meios evoluíram do papel e correio para o som no rádio, imagem na TV e redes digitais.', 'Pense no que seus avós usavam antes da internet.'],
  ['Uma foto verdadeira pode ser usada em uma fake news se for colocada fora de contexto ou com data errada.', 'Verdadeiro', 'Verdadeiro|Falso', 'Muitas notícias falsas pegam uma imagem antiga de outro lugar e fingem que aconteceu hoje.', 'Sempre cheque quando e onde a foto foi tirada.'],
  ['O direito à liberdade de expressão significa que podemos inventar mentiras para prejudicar ou ofender outras pessoas.', 'Falso', 'Verdadeiro|Falso', 'Liberdade de expressão vem junto com responsabilidade e respeito aos direitos dos outros.', 'Mentir ou caluniar prejudica pessoas e pode gerar responsabilidade legal.'],
  ['Por que fake news sobre saúde (como remédios falsos ou boatos sobre vacinas) são perigosas?', 'Podem fazer pessoas tomarem decisões que prejudicam a própria saúde e a de todos', 'Podem fazer pessoas tomarem decisões que prejudicam a própria saúde e a de todos|Porque gastam a bateria do celular|Porque deixam os livros mais pesados', 'Em temas de saúde, devemos sempre consultar médicos e órgãos oficiais como o Ministério da Saúde.', 'Procure sempre fontes médicas e científicas oficiais.'],
  ['O que são agências ou sites de checagem de fatos (fact-checking)?', 'Equipes de jornalistas que investigam se uma notícia que circula é verdadeira ou falsa', 'Equipes de jornalistas que investigam se uma notícia que circula é verdadeira ou falsa|Lojas de venda de celulares|Jogos de corrida', 'Elas verificam documentos, datas, fotos e fontes originais.', 'Quando tiver dúvida, pesquise em agências de checagem.'],
  ['Ler apenas o título de uma notícia antes de compartilhar é um bom hábito.', 'Falso', 'Verdadeiro|Falso', 'Muitas vezes o conteúdo do texto contradiz o título sensacionalista ou revela que é antigo.', 'Leia a matéria inteira e confira a data antes de repassar.'],
  ['Qual elemento ajuda a confirmar se um site de notícias é confiável?', 'Ter endereço oficial, data da publicação, nome do jornalista e fontes claras', 'Ter endereço oficial, data da publicação, nome do jornalista e fontes claras|Ter muitos anúncios piscando e nenhum autor|Pedir senha bancária para ler a notícia', 'Sites sérios assumem responsabilidade pelo que publicam.', 'Procure o nome do veículo, autor e data.'],
  ['Qual meio de comunicação usa ondas sonoras para informar comunidades mesmo onde não há internet rápida?', 'Rádio', 'Rádio|Telégrafo de fumaça|Correio a cavalo', 'O rádio continua muito importante em cidades pequenas e áreas rurais.', 'É o meio que transmite apenas som ao vivo.'],
  ['O que você deve fazer se descobrir que compartilhou uma notícia falsa sem querer?', 'Avisar as pessoas para quem enviou que a informação era falsa e corrigir', 'Avisar as pessoas para quem enviou que a informação era falsa e corrigir|Fingir que nada aconteceu e mandar mais boatos|Apagar a escola do mapa', 'Corrigir o erro evita que a mentira continue circulando.', 'Assumir e corrigir é atitude de cidadão responsável.'],
  ['O cyberbullying e a divulgação de boatos sobre colegas na internet violam o respeito e a boa convivência.', 'Verdadeiro', 'Verdadeiro|Falso', 'Na internet também valem as regras de respeito, empatia e proteção às pessoas.', 'O mundo digital faz parte da vida real.'],
  ['Por que algumas pessoas ou sites criam fake news de propósito?', 'Para ganhar dinheiro com cliques, enganar eleitores ou prejudicar alguém', 'Para ganhar dinheiro com cliques, enganar eleitores ou prejudicar alguém|Para ensinar ortografia na escola|Para ajudar a biblioteca', 'Notícias chamativas geram muitos acessos e compartilhamentos.', 'Pense em quem lucra com o clique ou com a confusão.'],
  ['Comparar a mesma notícia em dois ou três jornais confiáveis diferentes ajuda a descobrir se ela é verdadeira.', 'Verdadeiro', 'Verdadeiro|Falso', 'Se um fato importante aconteceu mesmo, outros veículos sérios também noticiarão.', 'Cruzar fontes é uma técnica básica de checagem.'],
  ['A imprensa livre e responsável ajuda a fiscalizar problemas da cidade e informar os moradores sobre seus direitos.', 'Verdadeiro', 'Verdadeiro|Falso', 'O jornalismo profissional investiga fatos de interesse público.', 'Comunicação séria fortalece a cidadania.']
]) {
  question('k', options.startsWith('Verdadeiro') ? 1 : 0, 'Comunicação e checagem', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione os passos de checagem ao que devemos observar.', [['Quem publicou?', 'Verificar se a fonte é confiável'], ['Quando aconteceu?', 'Conferir a data da notícia'], ['Outros veículos confirmam?', 'Comparar com mais jornais sérios']], 'Essas três perguntas evitam cair em fake news.'],
  ['Relacione os meios de comunicação à sua característica.', [['Carta', 'Texto escrito enviado pelo correio'], ['Rádio', 'Transmissão de áudio em tempo real'], ['Internet', 'Comunicação digital rápida em rede']], 'Os meios de comunicação evoluíram muito ao longo da história.'],
  ['Relacione cada termo ao seu significado.', [['Fake news', 'Notícia falsa feita para enganar'], ['Fact-checking', 'Checagem profissional de fatos'], ['Cidadania digital', 'Uso ético, seguro e respeitoso da internet']], 'Saber usar a informação com responsabilidade é essencial hoje.']
]) {
  question('k', 2, 'Cidadania digital', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Pense em como checar e usar bem a comunicação.');
}

