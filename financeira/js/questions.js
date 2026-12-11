'use strict';

const TOPICS = {
  d: 'Necessidade e desejo',
  s: 'O valor de um sonho',
  j: 'O poder dos juros',
  c: 'Consumo consciente'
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
  ['Qual destas compras é uma NECESSIDADE básica?', 'Alimentação e remédios', 'Alimentação e remédios|Um brinquedo extra|Doce caro todo dia', 'Alimentação e saúde são essenciais para viver.', 'Necessidade é o que não pode faltar para a vida e saúde.'],
  ['Qual destas compras é um DESEJO (não essencial)?', 'Um novo jogo de videogame quando já tem outros', 'Um novo jogo de videogame quando já tem outros|Água potável|Material escolar básico', 'Desejos trazem alegria, mas podem esperar se o orçamento estiver apertado.', 'Diferencie o essencial do que é vontade extra.'],
  ['O que é o orçamento familiar?', 'O planejamento do dinheiro que entra e dos gastos que saem', 'O planejamento do dinheiro que entra e dos gastos que saem|Uma lista de brinquedos|Um tipo de moeda antiga', 'Organizar receitas e despesas evita faltar dinheiro no fim do mês.', 'Orçamento equilibra ganhos e gastos.'],
  ['Qual frase mostra a diferença entre PREÇO e VALOR?', 'Preço é quanto custa em reais; valor é a importância que tem na nossa vida', 'Preço é quanto custa em reais; valor é a importância que tem na nossa vida|Só coisas caras têm valor|Preço é sempre igual a zero', 'Um momento feliz em família tem grande valor, mesmo sem ter preço.', 'Nem tudo que tem valor se compra.'],
  ['Por que o dinheiro substituiu o escambo (troca direta)?', 'Porque facilita comparar preços e trocar qualquer bem ou serviço', 'Porque facilita comparar preços e trocar qualquer bem ou serviço|Porque ninguém gostava de frutas|Porque o papel era mais pesado', 'Com dinheiro, não precisamos encontrar alguém que queira exatamente o que temos para trocar.', 'O dinheiro funciona como medida comum de troca.'],
  ['Quando fazemos um pagamento por PIX ou cartão de débito:', 'O dinheiro sai da conta bancária real e precisa estar no orçamento', 'O dinheiro sai da conta bancária real e precisa estar no orçamento|O produto sai de graça|Não conta como gasto', 'Dinheiro digital também é dinheiro de verdade.', 'Sempre anote gastos digitais.'],
  ['Em uma casa, o que deve ser pago com prioridade?', 'Moradia, água, luz, alimentação e saúde', 'Moradia, água, luz, alimentação e saúde|Passeios caros e brinquedos|Decorações extras', 'Atender primeiro às necessidades garante segurança à família.', 'Essencial vem antes do supérfluo.'],
  ['Se uma criança recebe R$ 30 e gasta R$ 35, o que aconteceu?', 'Gastou mais do que tinha e ficou devendo R$ 5', 'Gastou mais do que tinha e ficou devendo R$ 5|Sobrou R$ 5 no cofrinho|Poupou R$ 30', '30 − 35 resulta em falta de R$ 5.', 'Nunca gaste mais do que você recebe.'],
  ['Tudo o que vemos em propagandas na TV é uma necessidade urgente.', 'Falso', 'Verdadeiro|Falso', 'As propagandas estimulam desejos; cabe a nós avaliar se realmente precisamos.', 'Pense antes de comprar!'],
  ['Ter dinheiro limitado significa que precisamos fazer escolhas inteligentes.', 'Verdadeiro', 'Verdadeiro|Falso', 'Como não dá para comprar tudo ao mesmo tempo, escolhemos prioridades.', 'Escolher é parte da educação financeira.'],
  ['Um livro emprestado gratuitamente na biblioteca não tem valor porque não teve preço.', 'Falso', 'Verdadeiro|Falso', 'O conhecimento e a leitura têm enorme valor, mesmo sendo gratuitos.', 'Valor não se mede apenas em reais.'],
  ['Anotar os gastos ajuda a descobrir para onde o dinheiro está indo.', 'Verdadeiro', 'Verdadeiro|Falso', 'O registro mostra pequenos gastos que somados fazem diferença.', 'Controle começa pela anotação.']
]) {
  question('d', options.startsWith('Verdadeiro') ? 1 : 0, 'Escolhas e orçamento', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os itens a necessidade ou desejo.', [['Comida e remédio', 'Necessidade'], ['Brinquedo novo extra', 'Desejo'], ['Caderno escolar para estudar', 'Necessidade']], 'Separar necessidades de desejos ajuda a planejar.'],
  ['Relacione os conceitos financeiros.', [['Receita', 'Dinheiro que entra'], ['Despesa', 'Dinheiro que sai (gasto)'], ['Saldo positivo', 'Quando sobra dinheiro no fim do mês']], 'Esses três termos formam a base do orçamento.'],
  ['Relacione formas de pagamento.', [['Cédulas e moedas', 'Dinheiro físico'], ['PIX / Débito', 'Dinheiro digital da conta'], ['Escambo', 'Troca direta sem dinheiro']], 'O dinheiro mudou de forma, mas o cuidado continua igual.']
]) question('d', 2, 'Conceitos básicos', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe a função de cada conceito.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que significa “poupar” dinheiro?', 'Guardar uma parte do que recebemos para realizar metas ou emergências', 'Guardar uma parte do que recebemos para realizar metas ou emergências|Gastar tudo no mesmo dia|Esconder moedas e esquecer', 'Poupar constrói segurança e realiza sonhos.', 'Guardar primeiro garante o cofrinho cheio.'],
  ['Lia quer comprar um patins de R$ 180 e consegue guardar R$ 30 por mês. Em quantos meses ela juntará o valor?', '6 meses', '6 meses|3 meses|10 meses', '180 ÷ 30 = 6 meses.', 'Divida o preço do sonho pelo valor guardado por mês.'],
  ['Pedro guarda R$ 15 por semana no cofrinho. Quanto ele terá após 4 semanas?', 'R$ 60', 'R$ 60|R$ 45|R$ 30', '4 × 15 = R$ 60.', 'Multiplique R$ 15 por 4 semanas.'],
  ['Qual meta costuma ser de LONGO prazo?', 'Juntar dinheiro por anos para uma faculdade ou grande viagem', 'Juntar dinheiro por anos para uma faculdade ou grande viagem|Comprar um picolé amanhã|Comprar um lápis esta semana', 'Metas de longo prazo exigem vários anos de planejamento.', 'Observe o tempo necessário para alcançar.'],
  ['Para realizar um sonho que custa R$ 100, você já juntou R$ 65. Quanto ainda falta?', 'R$ 35', 'R$ 35|R$ 45|R$ 165', '100 − 65 = R$ 35.', 'Subtraia o que já tem do valor total.'],
  ['Qual é a melhor atitude ao receber uma mesada ou presente em dinheiro?', 'Separar uma parte para poupar antes de decidir o que gastar', 'Separar uma parte para poupar antes de decidir o que gastar|Gastar tudo na primeira loja|Nunca contar quanto tem', 'Poupar primeiro garante que o sonho avance todo mês.', 'Pague seu sonho primeiro!'],
  ['Se uma família ganha R$ 2.500 no mês e gasta R$ 2.200, quanto sobrou para poupar?', 'R$ 300', 'R$ 300|R$ 200|R$ 4.700', '2.500 − 2.200 = R$ 300.', 'Receita menos despesa = sobra.'],
  ['Poupar um pouquinho todo mês funciona melhor do que esperar sobrar muito dinheiro de uma vez.', 'Verdadeiro', 'Verdadeiro|Falso', 'A constância faz pequenas quantias virarem grandes conquistas.', 'De grão em grão o cofrinho enche!'],
  ['Ter uma reserva de emergência ajuda quando surge um conserto ou remédio inesperado.', 'Verdadeiro', 'Verdadeiro|Falso', 'Imprevistos acontecem; a reserva evita dívidas.', 'Reserva traz tranquilidade.'],
  ['Sonhos grandes são impossíveis para quem só consegue guardar quantias pequenas por vez.', 'Falso', 'Verdadeiro|Falso', 'Com tempo, paciência e disciplina, pequenas economias constroem grandes metas.', 'O tempo e a constância são aliados.'],
  ['Cuidar dos brinquedos e roupas evita gastos extras e ajuda nos sonhos da família.', 'Verdadeiro', 'Verdadeiro|Falso', 'Menos reposições significam mais dinheiro livre para metas.', 'Economizar também é preservar.'],
  ['Planejar um sonho significa definir quanto ele custa e em quanto tempo será alcançado.', 'Verdadeiro', 'Verdadeiro|Falso', 'Preço + prazo + valor mensal transformam desejo em plano.', 'Use números para dar forma ao seu sonho.']
]) {
  question('s', options.startsWith('Verdadeiro') ? 1 : 0, 'Metas e planejamento', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os prazos das metas.', [['Comprar um livro em 1 mês', 'Curto prazo'], ['Comprar uma bicicleta em 1 ano', 'Médio prazo'], ['Faculdade em 10 anos', 'Longo prazo']], 'O prazo depende do tempo necessário para juntar o valor.'],
  ['Relacione as contas do cofrinho.', [['Guardar R$ 10 por 5 semanas', 'R$ 50'], ['Falta para R$ 80 tendo R$ 55', 'R$ 25'], ['Ganhou R$ 40 e guardou metade', 'R$ 20']], 'Cálculos simples ajudam a acompanhar sua meta.'],
  ['Relacione atitudes com sonhos.', [['Definir preço e prazo', 'Planejamento'], ['Guardar antes de gastar', 'Hábito de poupar'], ['Reserva para imprevistos', 'Segurança financeira']], 'Planejar, poupar e proteger caminham juntos.']
]) question('s', 2, 'Planejando sonhos', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Faça as contas com calma.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que são juros?', 'Um valor extra pago ou recebido pelo uso do dinheiro ao longo do tempo', 'Um valor extra pago ou recebido pelo uso do dinheiro ao longo do tempo|Um imposto sobre livros|Um desconto obrigatório', 'Juros funcionam como um aluguel pelo dinheiro emprestado ou investido.', 'Podem trabalhar a favor ou contra nós.'],
  ['Quando guardamos dinheiro em uma aplicação que rende juros, eles trabalham:', 'A nosso favor, fazendo o valor crescer', 'A nosso favor, fazendo o valor crescer|Contra nós, diminuindo o dinheiro|Deixando o dinheiro parado sem mudar', 'No investimento, você é quem recebe os juros.', 'Poupar e investir coloca os juros do seu lado!'],
  ['Quando atrasamos uma conta ou usamos cheque especial/cartão com juros altos, os juros agem:', 'Contra nós, aumentando muito a dívida', 'Contra nós, aumentando muito a dívida|A nosso favor|Dando desconto', 'Nas dívidas, os juros encarecem o valor inicial.', 'Pagar em dia evita juros contra você.'],
  ['Você aplicou R$ 100 e recebeu 5% de juros no mês. Quanto ganhou de juros?', 'R$ 5', 'R$ 5|R$ 50|R$ 105', '5% de 100 = R$ 5. Total final: R$ 105.', '5% significa 5 a cada 100.'],
  ['Uma conta de R$ 200 atrasou e teve acréscimo de 10% de juros. Quanto passou a custar?', 'R$ 220', 'R$ 220|R$ 180|R$ 210', '10% de 200 = R$ 20. 200 + 20 = R$ 220.', 'Calcule 10% de 200 e some ao valor inicial.'],
  ['Um tênis custa R$ 150 à vista ou 3 parcelas de R$ 60. Quanto custa no total parcelado?', 'R$ 180 (R$ 30 mais caro)', 'R$ 180 (R$ 30 mais caro)|R$ 150|R$ 120', '3 × 60 = R$ 180. Há R$ 30 de juros embutidos.', 'Multiplique o valor da parcela pelo número de parcelas.'],
  ['O que são juros compostos?', 'Juros calculados sobre o valor inicial somado aos juros já acumulados (juros sobre juros)', 'Juros calculados sobre o valor inicial somado aos juros já acumulados (juros sobre juros)|Juros que só existem em moedas estrangeiras|Juros que sempre valem zero', 'Nos juros compostos, o crescimento acelera com o passar do tempo.', 'É o efeito “juros sobre juros”.'],
  ['Qual destas opções é mais vantajosa ao comprar um jogo?', 'Pagar R$ 90 à vista se tiver o dinheiro guardado, em vez de 3× de R$ 40', 'Pagar R$ 90 à vista se tiver o dinheiro guardado, em vez de 3× de R$ 40|Pagar 3× de R$ 40 (total R$ 120)|Pagar multa por atraso', 'Pagando à vista você economiza R$ 30 de juros.', 'Compare sempre o valor total final!'],
  ['Quanto maior o tempo de uma dívida com juros compostos, maior será o valor final a pagar.', 'Verdadeiro', 'Verdadeiro|Falso', 'O tempo faz os juros sobre juros crescerem rapidamente.', 'Por isso devemos quitar dívidas o quanto antes.'],
  ['Quanto maior o tempo de um investimento com juros compostos, maior tende a ser o rendimento.', 'Verdadeiro', 'Verdadeiro|Falso', 'O tempo é o grande aliado de quem poupa e investe.', 'Começar cedo multiplica resultados.'],
  ['Parcelar uma compra “sem juros” nunca altera o valor total pago em relação ao preço da etiqueta.', 'Verdadeiro', 'Verdadeiro|Falso', 'Se for realmente sem juros, a soma das parcelas é igual ao preço à vista (embora às vezes à vista tenha desconto).', 'Sempre multiplique as parcelas para conferir se é mesmo sem juros.'],
  ['Juros são sempre ruins, mesmo quando estamos poupando no banco.', 'Falso', 'Verdadeiro|Falso', 'Quando poupamos e investimos, os juros trabalham a nosso favor!', 'Juros são bons para quem investe e pesados para quem deve.']
]) {
  question('j', options.startsWith('Verdadeiro') ? 1 : 0, 'Juros e matemática financeira', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os cenários de juros.', [['Dinheiro aplicado rendendo', 'Juros a favor'], ['Conta atrasada com multa', 'Juros contra'], ['Juros sobre juros', 'Juros compostos']], 'Entender o sentido dos juros protege o bolso.'],
  ['Relacione os cálculos de desconto e acréscimo.', [['R$ 100 com 10% de desconto', 'R$ 90'], ['R$ 100 com 10% de juros', 'R$ 110'], ['4 parcelas de R$ 30', 'R$ 120']], '10% de 100 vale R$ 10.'],
  ['Relacione as decisões financeiras.', [['Comparar à vista vs. parcelado', 'Evita pagar juros escondidos'], ['Pagar boletos em dia', 'Evita multas e juros'], ['Poupar com constância', 'Faz o rendimento crescer']], 'Boas decisões multiplicam sua tranquilidade.']
]) question('j', 2, 'Cálculos com juros', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe se o valor aumenta ou diminui.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que é consumo consciente?', 'Comprar com planejamento, evitando desperdícios e pensando no bolso e no planeta', 'Comprar com planejamento, evitando desperdícios e pensando no bolso e no planeta|Comprar tudo o que estiver na vitrine|Desperdiçar água e comida', 'Consumo consciente equilibra necessidade, orçamento e meio ambiente.', 'Pense antes de comprar!'],
  ['Uma mochila custa R$ 120 na Loja A e R$ 95 na mesma qualidade na Loja B. Pesquisar preços economiza:', 'R$ 25', 'R$ 25|R$ 15|R$ 35', '120 − 95 = R$ 25 economizados.', 'Subtraia o menor preço do maior.'],
  ['O que fazer quando sentimos vontade de comprar algo por impulso ao ver uma promoção?', 'Esperar alguns dias para pensar se realmente precisamos', 'Esperar alguns dias para pensar se realmente precisamos|Comprar dois de uma vez|Gastar o dinheiro do lanche da semana inteira', 'Dar uma pausa esfria o impulso e evita arrependimentos.', 'A regra de esperar ajuda muito!'],
  ['Por que evitar desperdício de comida em casa ajuda as finanças da família?', 'Porque comida jogada fora é dinheiro jogado fora', 'Porque comida jogada fora é dinheiro jogado fora|Porque a geladeira fica mais pesada|Porque aumenta a conta de luz', 'Planejar refeições e servir apenas o que vai comer economiza dinheiro e alimentos.', 'Menos desperdício = mais economia.'],
  ['Qual pergunta NÃO ajuda antes de comprar um produto?', '“Todos os meus amigos já compraram?”', '“Todos os meus amigos já compraram?”|“Eu realmente preciso disso?”|“Cabe no meu orçamento?”', 'Comprar só para imitar os outros gera gastos desnecessários.', 'Suas escolhas devem seguir sua necessidade e seu plano.'],
  ['Trocar brinquedos ou livros em bom estado com amigos é uma forma de:', 'Economizar dinheiro e praticar consumo sustentável', 'Economizar dinheiro e praticar consumo sustentável|Desperdiçar papel|Aumentar o lixo', 'Todos aproveitam novidades sem gastar dinheiro novo.', 'Reutilizar e trocar fazem bem ao bolso e ao planeta.'],
  ['Em uma feira de trocas ou doação, podemos passar adiante itens em bom estado que não usamos mais.', 'Verdadeiro', 'Verdadeiro|Falso', 'O que não serve mais para nós pode ser muito útil para outra criança.', 'Solidariedade e consumo consciente caminham juntos.'],
  ['Promoção “Leve 3 e pague 2” só vale a pena se você realmente for usar as 3 unidades.', 'Verdadeiro', 'Verdadeiro|Falso', 'Se 2 unidades estragarem ou ficarem paradas, você gastou mais sem necessidade.', 'Não compre só porque está em promoção.'],
  ['Comprar um produto mais barato que quebra no primeiro dia pode sair mais caro do que escolher um de boa qualidade.', 'Verdadeiro', 'Verdadeiro|Falso', 'Durabilidade também faz parte do bom negócio.', 'Compare preço e qualidade juntos.'],
  ['Desligar luzes e economizar água não tem nenhuma relação com o orçamento da casa.', 'Falso', 'Verdadeiro|Falso', 'Água e energia elétrica vêm em contas mensais pagas pela família.', 'Economizar recursos reduz as contas do mês.'],
  ['Cuidar do material escolar permite reaproveitar estojo, régua e mochila no ano seguinte.', 'Verdadeiro', 'Verdadeiro|Falso', 'Preservar seus objetos gera economia todo início de ano.', 'Zelo é um hábito financeiro importante.'],
  ['A publicidade infantil muitas vezes usa cores e personagens para despertar o desejo de compra rápido.', 'Verdadeiro', 'Verdadeiro|Falso', 'Perceber isso ajuda a criança a pensar criticamente antes de pedir algo.', 'Olhe além da propaganda!']
]) {
  question('c', options.startsWith('Verdadeiro') ? 1 : 0, 'Consumo inteligente', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione as perguntas às respostas conscientes.', [['“Eu preciso disso?”', 'Avalia necessidade'], ['“Cabe no orçamento?”', 'Avalia o dinheiro disponível'], ['“Posso esperar 2 dias?”', 'Evita compra por impulso']], 'Essas três perguntas protegem contra gastos ruins.'],
  ['Relacione hábitos ao impacto.', [['Pesquisar preços', 'Pagar menos pelo mesmo produto'], ['Trocar livros com amigos', 'Economizar e reutilizar'], ['Evitar desperdício de comida', 'Proteger o orçamento e o planeta']], 'Consumo consciente traz benefícios múltiplos.'],
  ['Relacione armadilhas e soluções.', [['Compra por impulso', 'Fazer lista antes de ir à loja'], ['Propaganda chamativa', 'Analisar se há necessidade real'], ['Material estragado rápido', 'Cuidar bem dos objetos']], 'Pequenos hábitos constroem inteligência financeira.']
]) question('c', 2, 'Hábitos de consumo', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe como cada hábito protege o orçamento.');
