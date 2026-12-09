'use strict';

const TOPICS = {
  f: 'Fontes históricas e tempo',
  p: 'Povos e formação do Brasil',
  c: 'Brasil Colônia e Independência',
  r: 'Cidadania e República'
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
