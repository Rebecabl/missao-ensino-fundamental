'use strict';

const TOPICS = {
  t: 'Medidas de tempo',
  c: 'Temperatura',
  g: 'Geometria e figuras',
  p: 'Probabilidade e estatística'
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
// 1. MEDIDAS DE TEMPO (t) — 60 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Quantos minutos tem 1 hora?', '60 minutos', '60 minutos|30 minutos|100 minutos', 'Cada hora completa é formada por 60 minutos.', 'Lembre da troca por 60 no relógio.'],
  ['Quantos segundos tem 1 minuto?', '60 segundos', '60 segundos|10 segundos|30 segundos', 'Um minuto equivale a 60 segundos.', 'Relógios usam base 60 para segundos e minutos.'],
  ['Quantas horas tem 1 dia completo?', '24 horas', '24 horas|12 horas|60 horas', 'O dia completo tem 24 horas (12 horas até o meio-dia e 12 até a meia-noite).', 'Conte duas voltas completas do ponteiro das horas.'],
  ['Quantos dias tem 1 semana?', '7 dias', '7 dias|5 dias|10 dias', 'A semana vai de domingo a sábado, totalizando 7 dias.', 'Conte os dias de segunda a domingo.'],
  ['Quantos meses tem 1 ano?', '12 meses', '12 meses|10 meses|24 meses', 'O ano vai de janeiro a dezembro, com 12 meses.', 'Conte de janeiro até dezembro.'],
  ['Quantos minutos tem meia hora?', '30 minutos', '30 minutos|15 minutos|45 minutos', 'A metade de 60 minutos é 30 minutos.', 'Divida 60 por 2.'],
  ['Quantos meses tem um bimestre?', '2 meses', '2 meses|3 meses|6 meses', '“Bi” significa dois: um bimestre tem 2 meses.', 'Pense em bicicleta (duas rodas) e bimestre (dois meses).'],
  ['Quantos meses tem um trimestre?', '3 meses', '3 meses|4 meses|6 meses', '“Tri” significa três: um trimestre tem 3 meses.', 'Pense em triângulo (três lados) e trimestre (três meses).'],
  ['Quantos meses tem um semestre?', '6 meses', '6 meses|4 meses|12 meses', 'Um semestre equivale à metade do ano, ou seja, 6 meses.', 'Divida 12 meses por 2.'],
  ['Qual mês do ano costuma ter 28 dias (ou 29 em anos bissextos)?', 'Fevereiro', 'Fevereiro|Janeiro|Abril', 'Fevereiro é o mês mais curto do calendário.', 'É o segundo mês do ano.'],
  ['No relógio analógico, qual ponteiro indica as horas?', 'O ponteiro menor', 'O ponteiro menor|O ponteiro maior|O ponteiro mais fino', 'O ponteiro menor marca as horas e o maior marca os minutos.', 'Observe o tamanho dos dois ponteiros principais.'],
  ['Se o ponteiro menor está no 5 e o maior está no 12, que horas são?', '5 horas', '5 horas|12 horas|5 horas e 12 minutos', 'Ponteiro maior no 12 indica hora exata.', 'Quando o ponteiro maior aponta para o 12, os minutos são 00.'],
  ['Quantos dias tem um ano comum?', '365 dias', '365 dias|360 dias|300 dias', 'Um ano comum tem 365 dias; o ano bissexto tem 366.', 'Quase todos os anos têm 365 dias.'],
  ['Quantos dias tem um ano bissexto?', '366 dias', '366 dias|365 dias|364 dias', 'No ano bissexto, fevereiro ganha o dia 29, somando 366 dias.', 'É um dia a mais que o ano comum.'],
  ['Quantos minutos equivalem a um quarto de hora?', '15 minutos', '15 minutos|20 minutos|30 minutos', '60 minutos divididos em 4 partes iguais dão 15 minutos.', 'Divida 60 por 4.'],
  ['Quantos dias há em 2 semanas?', '14 dias', '14 dias|10 dias|21 dias', 'Cada semana tem 7 dias: 2 × 7 = 14 dias.', 'Multiplique 7 por 2.'],
  ['Qual é o sétimo mês do ano?', 'Julho', 'Julho|Junho|Agosto', 'Janeiro (1), Fevereiro (2), Março (3), Abril (4), Maio (5), Junho (6), Julho (7).', 'Conte os meses a partir de janeiro.'],
  ['Quantos anos tem uma década?', '10 anos', '10 anos|5 anos|100 anos', 'Uma década é um período de 10 anos.', 'Lembre da palavra “dez”.'],
  ['Quantos anos tem um século?', '100 anos', '100 anos|10 anos|1000 anos', 'Um século equivale a 100 anos.', 'Lembre de “cem”.'],
  ['No relógio digital, 15:30 representa:', '3 horas e 30 minutos da tarde', '3 horas e 30 minutos da tarde|3 horas e 30 minutos da madrugada|5 horas e 30 minutos', '15 horas corresponde às 3 horas da tarde (15 − 12 = 3).', 'Subtraia 12 quando a hora for maior que 12.']
]) {
  question('t', 0, 'Unidades e calendário', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Uma aula de música começou às 09:00 e terminou às 09:45. Quanto tempo durou?', '45 minutos', '45 minutos|30 minutos|1 hora', 'De 09:00 até 09:45 passaram-se 45 minutos.', 'Subtraia os minutos finais dos iniciais.'],
  ['Um filme começou às 14:20 e durou 1 hora e 30 minutos. A que horas terminou?', '15:50', '15:50|15:40|16:00', '14h + 1h = 15h; 20 min + 30 min = 50 min. Resultado: 15:50.', 'Some primeiro as horas e depois os minutos.'],
  ['Quantos minutos há em 2 horas e 15 minutos?', '135 minutos', '135 minutos|120 minutos|215 minutos', '2 horas = 120 minutos; 120 + 15 = 135 minutos.', 'Multiplique as horas por 60 e some os minutos.'],
  ['Quantas horas há em 3 dias completos?', '72 horas', '72 horas|48 horas|36 horas', 'Cada dia tem 24 horas: 3 × 24 = 72 horas.', 'Multiplique 24 por 3.'],
  ['Quantos dias têm juntos os meses de abril e maio?', '61 dias', '61 dias|60 dias|62 dias', 'Abril tem 30 dias e maio tem 31 dias: 30 + 31 = 61 dias.', 'Lembre que abril tem 30 e maio tem 31 dias.'],
  ['Um ônibus saiu às 07:40 e chegou às 08:10. Quanto tempo levou a viagem?', '30 minutos', '30 minutos|40 minutos|50 minutos', 'De 07:40 até 08:00 são 20 min; mais 10 min dá 30 minutos.', 'Complete primeiro a hora cheia (08:00) e depois some o restante.'],
  ['Quantos meses há em 2 anos e meio?', '30 meses', '30 meses|24 meses|25 meses', '2 anos = 24 meses; meio ano = 6 meses; 24 + 6 = 30 meses.', 'Cada ano tem 12 meses e meio ano tem 6.'],
  ['Se hoje é quarta-feira, que dia da semana será daqui a 7 dias?', 'Quarta-feira', 'Quarta-feira|Quinta-feira|Terça-feira', 'A cada 7 dias o dia da semana se repete.', 'Uma semana completa sempre cai no mesmo dia da semana.'],
  ['Quantos segundos há em 3 minutos?', '180 segundos', '180 segundos|120 segundos|300 segundos', '3 × 60 segundos = 180 segundos.', 'Multiplique 60 por 3.'],
  ['No relógio analógico, quando o ponteiro grande aponta para o 9, quantos minutos ele marca?', '45 minutos', '45 minutos|9 minutos|35 minutos', 'Cada número vale 5 minutos: 9 × 5 = 45 minutos.', 'Multiplique o número do mostrador por 5.'],
  ['Quantos trimestres formam 1 ano completo?', '4 trimestres', '4 trimestres|3 trimestres|6 trimestres', '12 meses divididos em grupos de 3 meses dão 4 trimestres.', 'Divida 12 por 3.'],
  ['Um bolo precisa assar por 40 minutos. Se entrou no forno às 16:35, que horas deve sair?', '17:15', '17:15|17:05|16:75', '35 + 40 = 75 min = 1h e 15 min. 16h + 1h15 = 17:15.', 'Se passar de 60 minutos, transforme 60 min em 1 hora.'],
  ['Quantas semanas completas cabem em 28 dias?', '4 semanas', '4 semanas|3 semanas|5 semanas', '28 ÷ 7 = 4 semanas exatas.', 'Divida 28 por 7.'],
  ['Qual destes meses tem exatamente 30 dias?', 'Setembro', 'Setembro|Julho|Agosto', 'Setembro tem 30 dias; julho e agosto têm 31 dias.', 'Abril, junho, setembro e novembro têm 30 dias.'],
  ['Um recreio vai das 10:15 às 10:35. Quantos minutos dura?', '20 minutos', '20 minutos|15 minutos|25 minutos', '35 − 15 = 20 minutos.', 'Subtraia os minutos.']
]) {
  question('t', 1, 'Cálculo de duração e calendário', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation] of [
  ['Em 1 hora e ___ minutos há um total de 95 minutos.', '35', '35|25|45', '95 − 60 = 35 minutos.'],
  ['Um semestre tem ___ meses a mais que um trimestre.', '3', '3|2|6', '6 meses (semestre) − 3 meses (trimestre) = 3 meses.'],
  ['De 1º de março até 31 de março passam-se ___ dias (contando o primeiro e o último).', '31', '31|30|28', 'Março tem 31 dias no total.'],
  ['Duas horas e meia equivalem a ___ minutos.', '150', '150|120|130', '2 × 60 + 30 = 150 minutos.']
]) {
  question('t', 1, 'Completar medidas', 'blank', prompt, answer, options.split('|'), explanation, 'Converta tudo para a mesma unidade.');
}

question('t', 1, 'Equivalências de tempo', 'match', 'Relacione cada período à sua duração.', [
  ['1 bimestre', '2 meses'],
  ['1 trimestre', '3 meses'],
  ['1 semestre', '6 meses']
], ['2 meses', '3 meses', '6 meses'], 'Bimestre = 2, trimestre = 3 e semestre = 6 meses.', 'Observe o começo de cada palavra.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Um trem partiu às 08:45 e chegou ao destino às 11:20. Quanto tempo durou a viagem?', '2 horas e 35 minutos', '2 horas e 35 minutos|3 horas e 25 minutos|2 horas e 25 minutos', 'De 08:45 a 09:00 = 15 min; de 09:00 a 11:00 = 2h; mais 20 min = 2h35min.', 'Vá até a hora inteira mais próxima e depois some o restante.'],
  ['Se uma criança nasceu no dia 29 de fevereiro de um ano bissexto, de quanto em quanto tempo ocorre o dia 29 de fevereiro no calendário?', 'A cada 4 anos', 'A cada 4 anos|Todo ano|A cada 2 anos', 'Anos bissextos acontecem, em regra, de 4 em 4 anos.', 'Lembre quando fevereiro ganha um dia extra.'],
  ['Uma partida de basquete tem 4 tempos de 10 minutos, com 15 minutos de intervalo no meio. Qual é a duração total contando só os tempos de jogo e esse intervalo?', '55 minutos', '55 minutos|40 minutos|50 minutos', '4 × 10 = 40 minutos de jogo + 15 minutos de intervalo = 55 minutos.', 'Multiplique os tempos e some o intervalo.'],
  ['Um evento começou em 25 de novembro e terminou em 5 de dezembro. Quantos dias se passaram do início ao fim?', '10 dias', '10 dias|15 dias|8 dias', 'Novembro tem 30 dias: de 25 a 30 são 5 dias + 5 dias de dezembro = 10 dias.', 'Lembre que novembro tem 30 dias.'],
  ['Quantos minutos existem em 1 dia inteiro (24 horas)?', '1.440 minutos', '1.440 minutos|1.200 minutos|600 minutos', '24 × 60 = 1.440 minutos.', 'Multiplique 24 horas por 60 minutos.'],
  ['Clara estuda 45 minutos por dia, de segunda a sexta-feira. Quanto tempo ela estuda na semana?', '3 horas e 45 minutos', '3 horas e 45 minutos|4 horas|3 horas e 15 minutos', '5 × 45 = 225 minutos. 225 = 180 (3h) + 45 minutos.', 'Multiplique 45 por 5 e depois divida por 60.'],
  ['Um relógio marca 13:50. Quanto tempo falta para dar 15:10?', '1 hora e 20 minutos', '1 hora e 20 minutos|1 hora e 40 minutos|2 horas e 20 minutos', 'De 13:50 a 14:50 é 1h; de 14:50 a 15:10 são 20 min.', 'Avance 1 hora inteira primeiro.'],
  ['Um mês de 30 dias tem exatamente 4 semanas completas.', 'Falso', 'Verdadeiro|Falso', '4 semanas têm 4 × 7 = 28 dias, sobram 2 dias no mês de 30 dias.', 'Multiplique 4 por 7 e compare com 30.'],
  ['Em 3 anos comuns (sem bissexto), há quantos dias ao todo?', '1.095 dias', '1.095 dias|1.080 dias|1.098 dias', '3 × 365 = 1.095 dias.', 'Multiplique 365 por 3.'],
  ['Um vôo saiu às 22:30 e durou 3 horas. A que horas pousou?', '01:30 do dia seguinte', '01:30 do dia seguinte|25:30|00:30 do dia seguinte', '22:30 + 1h30 = 00:00 (meia-noite); mais 1h30 = 01:30.', 'Ao passar das 24h, inicia-se um novo dia às 00:00.'],
  ['Se um projeto começou em março e terminou no fim de agosto do mesmo ano, quantos meses inteiros durou?', '6 meses', '6 meses|5 meses|7 meses', 'Março, abril, maio, junho, julho e agosto somam 6 meses.', 'Conte os meses incluindo março e agosto.'],
  ['Qual afirmação sobre o calendário é verdadeira?', 'Julho e agosto têm 31 dias seguidos.', 'Todo mês tem 30 dias.|Julho e agosto têm 31 dias seguidos.|Um ano tem 10 meses.', 'Julho e agosto são dois meses consecutivos com 31 dias.', 'Confira a duração de julho e agosto.'],
  ['Um atleta correu durante 180 segundos. Quantos minutos ele correu?', '3 minutos', '3 minutos|2 minutos|4 minutos', '180 ÷ 60 = 3 minutos.', 'Divida os segundos por 60.'],
  ['Quantas horas há em 1 semana completa?', '168 horas', '168 horas|140 horas|120 horas', '7 dias × 24 horas = 168 horas.', 'Multiplique 24 por 7.'],
  ['Dois semestres formam exatamente 1 ano.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cada semestre tem 6 meses: 6 + 6 = 12 meses = 1 ano.', 'Some os meses de dois semestres.']
]) {
  question('t', 2, 'Desafios de tempo', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada medida ao seu equivalente.', [['1 hora', '60 minutos'], ['1 dia', '24 horas'], ['1 semana', '7 dias']], 'Essas são as três conversões básicas do tempo.'],
  ['Relacione os períodos ao número de meses ou anos.', [['1 década', '10 anos'], ['1 século', '100 anos'], ['1 ano', '12 meses']], 'Década vale 10 anos, século vale 100 anos e ano tem 12 meses.'],
  ['Relacione os horários ao período do dia.', [['08:00', 'Manhã'], ['15:00', 'Tarde'], ['21:00', 'Noite']], 'Até 12h é manhã, de 12h às 18h é tarde e após 18h é noite.'],
  ['Relacione o tempo em minutos às horas correspondentes.', [['90 minutos', '1h e 30min'], ['120 minutos', '2 horas'], ['45 minutos', 'Três quartos de hora']], 'Use 60 minutos para cada hora.'],
  ['Relacione cada mês à sua quantidade de dias.', [['Fevereiro (comum)', '28 dias'], ['Abril', '30 dias'], ['Janeiro', '31 dias']], 'Fevereiro tem 28, abril tem 30 e janeiro tem 31 dias.']
]) {
  question('t', 2, 'Associações de tempo', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Compare uma unidade de cada vez.');
}

// =========================================================
// 2. TEMPERATURA (c) — 60 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Qual é o instrumento usado para medir a temperatura?', 'Termômetro', 'Termômetro|Balança|Régua', 'O termômetro mede temperatura; a balança mede massa e a régua mede comprimento.', 'Pense no aparelho usado quando alguém está com febre.'],
  ['Qual símbolo representa o grau Celsius?', '°C', '°C|kg|cm', '°C significa grau Celsius, unidade de temperatura.', 'Observe a bolinha de grau antes da letra C.'],
  ['A água pura congela (vira gelo) a quantos graus Celsius?', '0 °C', '0 °C|50 °C|100 °C', 'A temperatura de congelamento da água ao nível do mar é 0 °C.', 'É o ponto zero da escala Celsius.'],
  ['A água pura ferve a quantos graus Celsius?', '100 °C', '100 °C|37 °C|0 °C', 'A água entra em ebulição (ferve) a 100 °C.', 'É o número cem na escala Celsius.'],
  ['Entre 18 °C e 32 °C, qual marca um dia mais quente?', '32 °C', '32 °C|18 °C|São iguais', 'Quanto maior o número em °C, mais quente é a temperatura.', 'Compare 32 e 18.'],
  ['Entre 5 °C e 22 °C, qual marca um dia mais frio?', '5 °C', '5 °C|22 °C|São iguais', 'Quanto menor o número em °C, mais frio está.', 'Compare 5 e 22.'],
  ['Qual temperatura é mais adequada para conservar alimentos dentro da geladeira?', '4 °C', '4 °C|30 °C|80 °C', 'A geladeira trabalha perto de 2 °C a 5 °C para manter os alimentos frios sem congelar tudo.', 'É uma temperatura bem baixa, próxima de zero.'],
  ['A temperatura normal do corpo humano fica por volta de:', '36 °C', '36 °C|10 °C|90 °C', 'O corpo humano saudável mantém cerca de 36 °C a 37 °C.', 'Quando passa de 37,8 °C já costumamos chamar de febre.'],
  ['Se o termômetro marca 39 °C em uma pessoa, ela está:', 'Com febre', 'Com febre|Com frio extremo|Em temperatura normal', '39 °C está bem acima dos 36,5 °C normais do corpo.', 'Compare 39 °C com a temperatura normal (36 °C).'],
  ['Em qual estação do ano costumam ocorrer as temperaturas mais altas?', 'Verão', 'Verão|Inverno|Outono', 'O verão é a estação mais quente do ano.', 'Pense na época de praia e sol forte.'],
  ['Em qual destas situações a temperatura é negativa (abaixo de 0 °C)?', 'Dentro do congelador (-18 °C)', 'Dentro do congelador (-18 °C)|Em uma praia ensolarada (34 °C)|Em uma sala de aula (24 °C)', 'O sinal de menos (-) indica temperatura abaixo de zero grau.', 'Procure o número com o sinal negativo.'],
  ['Entre -3 °C e 4 °C, qual temperatura é mais fria?', '-3 °C', '-3 °C|4 °C|São iguais', 'Temperaturas abaixo de zero são sempre mais frias que temperaturas positivas.', 'Números negativos ficam abaixo do zero no termômetro.'],
  ['Um sorvete derrete rápido em um dia de 35 °C porque:', 'O ambiente está muito quente', 'O ambiente está muito quente|O ambiente está congelando|35 °C é abaixo de zero', '35 °C é uma temperatura bem alta para o ambiente.', 'Compare 35 °C com 0 °C.'],
  ['Se hoje faz 25 °C e ontem fazia 25 °C, a temperatura:', 'Permaneceu igual', 'Permaneceu igual|Subiu|Caiu', 'Os dois dias registraram exatamente o mesmo valor.', 'Compare os dois números.'],
  ['Qual temperatura combina com uma tarde agradável de primavera?', '23 °C', '23 °C|-10 °C|70 °C', 'Cerca de 20 °C a 25 °C é considerada uma temperatura amena e confortável.', 'Não é nem congelante nem escaldante.'],
  ['O termômetro clínico serve principalmente para:', 'Medir a temperatura do corpo', 'Medir a temperatura do corpo|Medir a chuva|Medir a altura', 'Clínico vem de cuidado com a saúde.', 'É o termômetro usado em casa ou no hospital.'],
  ['Se a temperatura caiu de 28 °C para 20 °C, ficou:', 'Mais frio', 'Mais frio|Mais quente|Igual', '20 °C é menor que 28 °C, então esfriou.', 'Quando o número diminui, a temperatura cai.'],
  ['Se a temperatura subiu de 14 °C para 27 °C, ficou:', 'Mais quente', 'Mais quente|Mais frio|Congelado', '27 °C é maior que 14 °C, então esquentou.', 'Quando o número aumenta, esquenta.'],
  ['Para fazer cubos de gelo, colocamos a água em um local com temperatura:', 'Abaixo de 0 °C', 'Abaixo de 0 °C|Acima de 50 °C|A 25 °C', 'A água só congela quando chega a 0 °C ou menos.', 'Lembre do ponto de congelamento da água.'],
  ['A unidade grau Celsius recebe esse nome em homenagem a:', 'Um cientista (Anders Celsius)', 'Um cientista (Anders Celsius)|Um mês do ano|Um planeta', 'Anders Celsius propôs essa escala termométrica no século XVIII.', 'É o sobrenome do criador da escala.']
]) {
  question('c', 0, 'Conceitos de temperatura', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation, tip] of [
  ['De manhã fazia 16 °C e à tarde chegou a 29 °C. Quantos graus a temperatura subiu?', '13 °C', '13 °C|15 °C|45 °C', '29 − 16 = 13 °C de aumento.', 'Subtraia a temperatura menor da maior.'],
  ['A temperatura máxima foi 31 °C e a mínima foi 19 °C. Qual foi a variação térmica do dia?', '12 °C', '12 °C|14 °C|50 °C', '31 − 19 = 12 °C.', 'Variação = máxima menos mínima.'],
  ['Em Gramado fazia 12 °C e durante a madrugada caiu 7 °C. Quanto marcou o termômetro?', '5 °C', '5 °C|19 °C|6 °C', '12 − 7 = 5 °C.', 'Como caiu, subtraia 7 de 12.'],
  ['Às 6h fazia 14 °C. Até o meio-dia subiu 9 °C. Que temperatura fazia ao meio-dia?', '23 °C', '23 °C|5 °C|21 °C', '14 + 9 = 23 °C.', 'Como subiu, some 9 a 14.'],
  ['Qual cidade teve a maior diferença entre mínima e máxima: A (10 °C a 25 °C) ou B (18 °C a 27 °C)?', 'Cidade A (15 °C de variação)', 'Cidade A (15 °C de variação)|Cidade B (9 °C de variação)|As duas têm a mesma variação', 'Cidade A: 25 − 10 = 15 °C. Cidade B: 27 − 18 = 9 °C.', 'Calcule máxima menos mínima nas duas cidades.'],
  ['Um freezer estava a -15 °C e subiu 5 °C quando a porta ficou aberta. Qual temperatura atingiu?', '-10 °C', '-10 °C|-20 °C|10 °C', 'Subir 5 °C a partir de -15 °C aproxima do zero: -15 + 5 = -10 °C.', 'Subir no termômetro negativo significa chegar mais perto do 0 °C.'],
  ['Entre -8 °C e -2 °C, qual é a temperatura mais baixa (mais fria)?', '-8 °C', '-8 °C|-2 °C|São iguais', '-8 está mais distante abaixo de zero do que -2.', 'Quanto maior o número depois do sinal negativo, mais frio está.'],
  ['A diferença entre 4 °C e -2 °C é de quantos graus?', '6 °C', '6 °C|2 °C|4 °C', 'De -2 °C até 0 °C são 2 °C; de 0 °C até 4 °C são 4 °C. Total: 6 °C.', 'Conte o caminho passando pelo 0 °C.'],
  ['Um termômetro marcava 36 °C e subiu para 38 °C. De quanto foi o aumento?', '2 °C', '2 °C|4 °C|74 °C', '38 − 36 = 2 °C.', 'Subtraia 36 de 38.'],
  ['Se a previsão para amanhã é mínima de 17 °C e máxima de 28 °C, a amplitude (variação) prevista é:', '11 °C', '11 °C|10 °C|45 °C', '28 − 17 = 11 °C.', 'Calcule 28 menos 17.'],
  ['Em um dia frio, a temperatura passou de 8 °C para -1 °C. Quantos graus ela caiu?', '9 °C', '9 °C|7 °C|8 °C', 'De 8 °C a 0 °C caiu 8 °C; até -1 °C caiu mais 1 °C = 9 °C.', 'Some a distância até o zero com o passo abaixo de zero.'],
  ['Qual conjunto está em ordem crescente (do mais frio para o mais quente)?', '-4 °C, 3 °C, 19 °C', '-4 °C, 3 °C, 19 °C|19 °C, 3 °C, -4 °C|3 °C, -4 °C, 19 °C', 'Ordem crescente vai do menor (-4) para o maior (19).', 'Comece pelo número negativo.'],
  ['Qual conjunto está em ordem decrescente (do mais quente para o mais frio)?', '33 °C, 21 °C, 9 °C', '33 °C, 21 °C, 9 °C|9 °C, 21 °C, 33 °C|21 °C, 33 °C, 9 °C', 'Decrescente vai do maior (33) para o menor (9).', 'Comece pela maior temperatura.'],
  ['Uma sopa quente estava a 75 °C e esfriou 30 °C até ficar morna. A que temperatura chegou?', '45 °C', '45 °C|105 °C|35 °C', '75 − 30 = 45 °C.', 'Subtraia 30 de 75.'],
  ['Na segunda fazia 22 °C, na terça 26 °C e na quarta 19 °C. Qual foi o dia mais quente?', 'Terça-feira', 'Terça-feira|Segunda-feira|Quarta-feira', '26 °C é o maior valor entre os três dias.', 'Compare 22, 26 e 19.']
]) {
  question('c', 1, 'Variação e comparação', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation] of [
  ['A diferença entre a máxima de 30 °C e a mínima de 18 °C é de ___ °C.', '12', '12|14|48', '30 − 18 = 12 °C.'],
  ['Se o termômetro marca 21 °C e a temperatura sobe 8 °C, passa a marcar ___ °C.', '29', '29|13|28', '21 + 8 = 29 °C.'],
  ['A água ferve a ___ °C ao nível do mar.', '100', '100|0|37', '100 °C é o ponto de ebulição da água.'],
  ['Se a temperatura era 15 °C e caiu 6 °C, agora faz ___ °C.', '9', '9|21|11', '15 − 6 = 9 °C.']
]) {
  question('c', 1, 'Completar temperaturas', 'blank', prompt, answer, options.split('|'), explanation, 'Observe se a temperatura subiu (soma) ou caiu (subtração).');
}

question('c', 1, 'Temperaturas típicas', 'match', 'Relacione cada situação à temperatura mais provável.', [
  ['Água fervendo', '100 °C'],
  ['Gelo no congelador', '-12 °C'],
  ['Dia quente de verão', '35 °C']
], ['100 °C', '-12 °C', '35 °C'], '100 °C ferve a água, -12 °C congela e 35 °C representa calor forte.', 'Compare com os pontos de referência 0 °C e 100 °C.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Em uma cidade, a temperatura às 6h era 10 °C. Subiu 12 °C até as 14h e depois caiu 6 °C até as 22h. Qual temperatura fazia às 22h?', '16 °C', '16 °C|22 °C|18 °C', '10 + 12 = 22 °C às 14h; 22 − 6 = 16 °C às 22h.', 'Faça uma conta de cada vez na ordem do dia.'],
  ['A temperatura de -5 °C é mais quente do que -1 °C.', 'Falso', 'Verdadeiro|Falso', '-5 °C está mais abaixo de zero, portanto é mais fria que -1 °C.', 'Pense no termômetro descendo abaixo do zero.'],
  ['Durante quatro dias, as temperaturas máximas foram 20 °C, 24 °C, 22 °C e 26 °C. Qual foi a média dessas temperaturas?', '23 °C', '23 °C|24 °C|22 °C', '20 + 24 + 22 + 26 = 92; 92 ÷ 4 = 23 °C.', 'Some os quatro valores e divida por 4.'],
  ['Se uma sala está a 24 °C e o ar-condicionado reduz a temperatura em 5 °C, para quanto ela vai?', '19 °C', '19 °C|29 °C|20 °C', '24 − 5 = 19 °C.', 'Reduzir significa subtrair.'],
  ['Um alimento congelado estava a -10 °C e aqueceu 15 °C fora da geladeira. Qual sua temperatura atual?', '5 °C', '5 °C|-25 °C|15 °C', 'De -10 °C até 0 °C sobe 10 °C; os outros 5 °C levam a +5 °C.', 'Use o 0 °C como parada intermediária.'],
  ['Qual diferença é maior: de 5 °C para 20 °C, ou de -5 °C para 12 °C?', 'De -5 °C para 12 °C (17 °C)', 'De -5 °C para 12 °C (17 °C)|De 5 °C para 20 °C (15 °C)|São iguais', '20 − 5 = 15 °C; de -5 até 12 são 5 + 12 = 17 °C.', 'Calcule as duas variações e compare.'],
  ['A temperatura normal de 36,5 °C aumentou 1,5 °C. Quanto marcou o termômetro?', '38 °C', '38 °C|37 °C|39 °C', '36,5 + 1,5 = 38,0 °C.', 'Meio grau mais meio grau forma 1 grau inteiro.'],
  ['Se a variação térmica do dia foi 14 °C e a mínima foi 13 °C, qual foi a máxima?', '27 °C', '27 °C|1 °C|26 °C', 'Mínima + variação = máxima: 13 + 14 = 27 °C.', 'Some a mínima com a variação.'],
  ['Se a máxima foi 32 °C e a variação térmica foi 9 °C, qual foi a mínima?', '23 °C', '23 °C|41 °C|21 °C', 'Máxima − variação = mínima: 32 − 9 = 23 °C.', 'Subtraia a variação da máxima.'],
  ['A água líquida em temperatura ambiente de 25 °C precisa esfriar pelo menos quantos graus para começar a congelar?', '25 °C', '25 °C|75 °C|10 °C', 'Para ir de 25 °C até 0 °C, precisa cair 25 °C.', 'O congelamento começa em 0 °C.'],
  ['Um termômetro de rua mostrava 30 °C ao sol e 23 °C na sombra. Qual a diferença entre os dois locais?', '7 °C', '7 °C|13 °C|53 °C', '30 − 23 = 7 °C.', 'Subtraia a menor da maior.'],
  ['Zero grau Celsius é exatamente a temperatura em que o gelo começa a derreter ou a água começa a congelar.', 'Verdadeiro', 'Verdadeiro|Falso', '0 °C marca a transição entre água líquida e gelo.', 'Lembre do ponto de fusão/congelamento da água.'],
  ['Em três cidades fez -2 °C, 0 °C e 3 °C. Quantos graus separam a mais fria da mais quente?', '5 °C', '5 °C|1 °C|3 °C', 'De -2 °C até 3 °C há 2 + 3 = 5 °C de distância.', 'Conte 2 graus até o zero e mais 3 acima dele.'],
  ['Uma receita pede forno a 180 °C, mas o forno está a 120 °C. Quantos graus faltam para atingir a temperatura certa?', '60 °C', '60 °C|300 °C|50 °C', '180 − 120 = 60 °C.', 'Subtraia 120 de 180.'],
  ['Na segunda-feira fez 19 °C e na terça-feira fez o dobro da variação de 6 °C a mais que segunda. Qual foi a temperatura da terça?', '31 °C', '31 °C|25 °C|38 °C', 'Dobro de 6 °C = 12 °C; 19 + 12 = 31 °C.', 'Calcule primeiro o dobro de 6 e depois some a 19.']
]) {
  question('c', 2, 'Desafios de temperatura', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada estado da água à temperatura correspondente.', [['Água fervendo', '100 °C'], ['Água congelando', '0 °C'], ['Água em temperatura ambiente', '24 °C']], 'A escala Celsius usa 0 °C e 100 °C como referências da água.'],
  ['Relacione o termômetro ao estado térmico.', [['36,5 °C', 'Temperatura corporal normal'], ['39,2 °C', 'Febre'], ['-5 °C', 'Abaixo de zero']], '36,5 °C é normal, 39,2 °C é febre e -5 °C é congelante.'],
  ['Relacione as variações de temperatura aos resultados.', [['De 10 °C para 24 °C', 'Subiu 14 °C'], ['De 25 °C para 18 °C', 'Caiu 7 °C'], ['De -3 °C para 2 °C', 'Subiu 5 °C']], 'Compare o ponto de partida e o de chegada.'],
  ['Relacione a ordem das temperaturas.', [['Mais fria entre -6 °C e 2 °C', '-6 °C'], ['Mais quente entre 27 °C e 31 °C', '31 °C'], ['Ponto de congelamento', '0 °C']], 'Negativos são mais frios e números maiores são mais quentes.'],
  ['Relacione cada lugar à sua faixa térmica típica.', [['Freezer', '-18 °C'], ['Geladeira', '4 °C'], ['Forno assando bolo', '180 °C']], 'Cada aparelho trabalha em uma faixa diferente de °C.']
]) {
  question('c', 2, 'Associações térmicas', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Leia os números e sinais com atenção.');
}

// =========================================================
// 3. GEOMETRIA E FIGURAS GEOMÉTRICAS (g) — 60 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Quantos lados tem um triângulo?', '3 lados', '3 lados|4 lados|5 lados', 'Todo triângulo possui 3 lados e 3 vértices.', '“Tri” significa três.'],
  ['Quantos lados tem um quadrado?', '4 lados iguais', '4 lados iguais|3 lados|6 lados', 'O quadrado tem 4 lados com a mesma medida.', 'Conte os 4 lados do quadrado.'],
  ['Quantos lados tem um pentágono?', '5 lados', '5 lados|4 lados|6 lados', '“Penta” significa cinco: o pentágono tem 5 lados.', 'Lembre de pentacampeão (5 vezes).'],
  ['Quantos lados tem um hexágono?', '6 lados', '6 lados|5 lados|8 lados', '“Hexa” significa seis: o hexágono tem 6 lados.', 'Pense em hexacampeão (6 vezes).'],
  ['Qual figura geométrica plana NÃO possui lados retos nem vértices?', 'Círculo', 'Círculo|Quadrado|Triângulo', 'O círculo é arredondado e não tem cantos (vértices).', 'Pense no formato de uma moeda vista de frente.'],
  ['Uma bola de futebol lembra qual sólido geométrico?', 'Esfera', 'Esfera|Cubo|Cone', 'A esfera é um corpo redondo em três dimensões, como uma bola.', 'É um sólido totalmente arredondado.'],
  ['Um dado comum de jogo de tabuleiro lembra qual sólido geométrico?', 'Cubo', 'Cubo|Cilindro|Pirâmide', 'O dado tem 6 faces quadradas iguais, exatamente como um cubo.', 'Pense nos 6 lados quadrados do dado.'],
  ['Uma casquinha de sorvete lembra qual sólido geométrico?', 'Cone', 'Cone|Esfera|Cubo', 'O cone tem base circular e afunila até uma ponta (vértice).', 'Tem formato de chapéu de festa.'],
  ['Uma lata de milho ou refrigerante lembra qual sólido geométrico?', 'Cilindro', 'Cilindro|Pirâmide|Cubo', 'O cilindro tem duas bases circulares e corpo arredondado.', 'Tem círculo em cima e embaixo e rola de lado.'],
  ['Uma caixa de sapatos lembra qual sólido geométrico?', 'Paralelepípedo', 'Paralelepípedo|Esfera|Cone', 'O paralelepípedo (bloco retangular) tem 6 faces retangulares.', 'É parecido com o cubo, mas com faces retangulares.'],
  ['Como se chamam os cantos onde dois lados de um polígono se encontram?', 'Vértices', 'Vértices|Faces|Raios', 'Os vértices são os pontos de encontro dos lados.', 'São as “pontas” ou “cantos” da figura.'],
  ['Qual figura plana tem 4 lados, sendo os lados opostos iguais, mas não precisa ter todos os 4 lados do mesmo tamanho?', 'Retângulo', 'Retângulo|Triângulo|Pentágono', 'O retângulo tem 4 ângulos retos e lados opostos com mesma medida.', 'Lembre do formato de uma folha de papel A4.'],
  ['Quantas faces tem um cubo?', '6 faces', '6 faces|4 faces|8 faces', 'As 6 faces do cubo são quadradas (como os números 1 a 6 de um dado).', 'Conte as faces numeradas de um dado.'],
  ['Qual sólido geométrico tem uma base poligonal e faces laterais triangulares que se encontram em um único vértice no topo?', 'Pirâmide', 'Pirâmide|Cilindro|Esfera', 'As pirâmides do Egito têm esse formato clássico.', 'Tem ponta no topo e lados em forma de triângulo.'],
  ['Quantos vértices tem um triângulo?', '3 vértices', '3 vértices|4 vértices|2 vértices', 'Um triângulo tem 3 lados e 3 vértices.', 'Conte as três pontas do triângulo.'],
  ['Um quadro-negro da sala de aula tem o formato de qual figura plana?', 'Retângulo', 'Retângulo|Círculo|Pentágono', 'A lousa tem 4 lados com 4 cantos retos, geralmente mais larga que alta.', 'Compare com uma folha de caderno.'],
  ['Qual figura geométrica tem 8 lados?', 'Octógono', 'Octógono|Hexágono|Pentágono', '“Octo” significa oito: um octógono tem 8 lados.', 'Lembre da placa de trânsito “PARE”.'],
  ['Os sólidos que rolam com facilidade, como esfera, cilindro e cone, são chamados de:', 'Corpos redondos', 'Corpos redondos|Polígonos|Triângulos', 'Eles têm superfícies curvas que permitem rolar.', 'Observe que todos têm partes arredondadas.'],
  ['As figuras planas formadas apenas por segmentos de reta fechados (como triângulo e quadrado) chamam-se:', 'Polígonos', 'Polígonos|Esferas|Cilindros', 'Polígonos são figuras planas fechadas com lados retos.', '“Poli” significa vários e “gono” significa ângulos.'],
  ['Uma moeda de 1 real vista de frente lembra um:', 'Círculo', 'Círculo|Cubo|Triângulo', 'Vista de frente, a moeda é uma figura plana circular.', 'Ela não tem lados retos.']
]) {
  question('g', 0, 'Figuras planas e sólidos', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Quantas arestas tem um cubo?', '12 arestas', '12 arestas|6 arestas|8 arestas', 'O cubo tem 4 arestas em cima, 4 embaixo e 4 nos lados: 12 arestas.', 'Conte as linhas onde as faces do cubo se encontram.'],
  ['Quantos vértices tem um cubo?', '8 vértices', '8 vértices|6 vértices|12 vértices', 'São 4 pontas na parte superior e 4 na inferior: 8 vértices.', 'Conte os cantos de uma caixa.'],
  ['Uma pirâmide de base quadrada tem quantas faces ao todo?', '5 faces', '5 faces|4 faces|6 faces', '1 face quadrada na base + 4 faces triangulares ao redor = 5 faces.', 'Some a base com os 4 triângulos laterais.'],
  ['Quantos vértices tem uma pirâmide de base quadrada?', '5 vértices', '5 vértices|4 vértices|8 vértices', '4 vértices na base quadrada + 1 vértice no topo = 5 vértices.', 'Conte os 4 cantos de baixo e a ponta de cima.'],
  ['Quantas arestas tem uma pirâmide de base triangular?', '6 arestas', '6 arestas|4 arestas|8 arestas', '3 arestas na base triangular + 3 arestas subindo até o topo = 6 arestas.', 'Conte as 3 linhas da base e as 3 que sobem para a ponta.'],
  ['Qual figura tem exatamente 4 ângulos retos (90°)?', 'Retângulo', 'Retângulo|Triângulo equilátero|Hexágono', 'Tanto o quadrado quanto o retângulo têm 4 cantos retos de 90°.', 'Pense no canto reto de uma porta ou caderno.'],
  ['Se dobrarmos um quadrado ao meio pela diagonal, formamos dois:', 'Triângulos', 'Triângulos|Círculos|Pentágonos', 'A diagonal divide o quadrado em dois triângulos iguais.', 'Imagine cortar um sanduíche quadrado na diagonal.'],
  ['Um prisma de base triangular tem quantas faces ao todo?', '5 faces', '5 faces|3 faces|6 faces', '2 bases triangulares + 3 faces retangulares laterais = 5 faces.', 'Conte as duas tampas triangulares e os três lados retangulares.'],
  ['Qual sólido geométrico tem 2 bases circulares e nenhuma ponta (vértice)?', 'Cilindro', 'Cilindro|Cone|Pirâmide', 'O cilindro tem duas bases em forma de círculo e superfície curva.', 'Pense em um tubo ou rolo de papel.'],
  ['Qual sólido geométrico tem apenas 1 base circular e 1 vértice?', 'Cone', 'Cone|Cilindro|Esfera', 'O cone tem uma base circular e termina em um único bico.', 'Lembre da casquinha de sorvete.'],
  ['O perímetro de um quadrado cujo lado mede 5 cm é:', '20 cm', '20 cm|10 cm|25 cm', 'Perímetro é a soma dos 4 lados: 5 + 5 + 5 + 5 = 20 cm.', 'Some todos os 4 lados do quadrado.'],
  ['Um triângulo tem lados de 4 cm, 5 cm e 6 cm. Qual é o seu perímetro?', '15 cm', '15 cm|12 cm|18 cm', '4 + 5 + 6 = 15 cm.', 'Some as medidas dos três lados.'],
  ['Um retângulo tem 7 cm de comprimento e 3 cm de largura. Qual é o seu perímetro?', '20 cm', '20 cm|10 cm|21 cm', '7 + 3 + 7 + 3 = 20 cm.', 'Lembre que o retângulo tem dois lados de 7 cm e dois de 3 cm.'],
  ['Uma figura simétrica é aquela que:', 'Pode ser dividida em duas partes iguais que se sobrepõem ao dobrar', 'Pode ser dividida em duas partes iguais que se sobrepõem ao dobrar|Tem sempre formato circular|Não possui lados', 'O eixo de simetria divide a figura em metades espelhadas.', 'Pense nas asas de uma borboleta.'],
  ['Quantos eixos de simetria tem um quadrado?', '4 eixos', '4 eixos|1 eixo|2 eixos', 'Podemos dobrá-lo ao meio na vertical, na horizontal e nas duas diagonais.', 'Teste todas as dobras que deixam as metades iguais.']
]) {
  question('g', 1, 'Elementos e propriedades', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation] of [
  ['Um cubo possui ___ faces quadradas.', '6', '6|4|8', 'O cubo tem 6 faces iguais, como um dado.'],
  ['Um hexágono possui ___ lados e ___ vértices (mesmo número).', '6', '6|5|8', 'Hexágono tem 6 lados e 6 vértices.'],
  ['Um ângulo reto mede exatamente ___ graus.', '90', '90|45|180', 'O ângulo reto, como o canto de um quadrado, mede 90°.'],
  ['Um quadrado de lado 8 cm tem perímetro igual a ___ cm.', '32', '32|16|64', '4 × 8 cm = 32 cm.']
]) {
  question('g', 1, 'Completar geometria', 'blank', prompt, answer, options.split('|'), explanation, 'Revise as propriedades de faces, lados e ângulos.');
}

question('g', 1, 'Sólidos no dia a dia', 'match', 'Relacione cada objeto ao sólido geométrico correspondente.', [
  ['Bola de basquete', 'Esfera'],
  ['Dado de jogo', 'Cubo'],
  ['Lata de suco', 'Cilindro']
], ['Esfera', 'Cubo', 'Cilindro'], 'Bola = esfera, dado = cubo, lata = cilindro.', 'Observe o formato tridimensional de cada objeto.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Um paralelepípedo tem quantas faces, arestas e vértices?', '6 faces, 12 arestas e 8 vértices', '6 faces, 12 arestas e 8 vértices|6 faces, 8 arestas e 12 vértices|4 faces, 12 arestas e 8 vértices', 'O paralelepípedo tem a mesma quantidade de faces (6), arestas (12) e vértices (8) que o cubo.', 'Compare com uma caixa de sapato.'],
  ['Todo quadrado também é um retângulo, pois tem 4 lados e 4 ângulos retos.', 'Verdadeiro', 'Verdadeiro|Falso', 'O quadrado é um caso especial de retângulo que tem os 4 lados com a mesma medida.', 'Confira se o quadrado cumpre as regras do retângulo (4 ângulos retos).'],
  ['O círculo é um polígono.', 'Falso', 'Verdadeiro|Falso', 'Polígonos têm apenas lados retos; o círculo tem contorno curvo.', 'Lembre que polígono precisa de segmentos de reta.'],
  ['Se juntarmos dois quadrados iguais lado a lado, qual figura formamos?', 'Retângulo', 'Retângulo|Triângulo|Pentágono', 'Um lado dobra de tamanho e o outro continua igual, formando um retângulo.', 'Desenhe mentalmente dois quadrados colados.'],
  ['Uma pirâmide de base pentagonal (5 lados na base) tem quantas faces ao todo?', '6 faces', '6 faces|5 faces|7 faces', '1 face pentagonal na base + 5 faces triangulares nos lados = 6 faces.', 'Some 1 base + 5 triângulos laterais.'],
  ['Um prisma de base hexagonal tem quantas faces laterais retangulares?', '6 faces laterais', '6 faces laterais|8 faces laterais|2 faces laterais', 'Para cada lado da base (6), sobe uma face retangular lateral.', 'O número de faces laterais do prisma é igual ao número de lados da base.'],
  ['O perímetro de um pentágono regular (todos os lados iguais) com lado de 6 cm é:', '30 cm', '30 cm|24 cm|36 cm', '5 lados × 6 cm = 30 cm.', 'Multiplique 5 lados pela medida de cada lado.'],
  ['Qual é a área de um retângulo de 6 cm de base por 4 cm de altura?', '24 cm²', '24 cm²|20 cm²|10 cm²', 'Área do retângulo = base × altura = 6 × 4 = 24 cm².', 'Multiplique a base pela altura.'],
  ['Qual é a área de um quadrado cujo lado mede 5 cm?', '25 cm²', '25 cm²|20 cm²|10 cm²', 'Área do quadrado = lado × lado = 5 × 5 = 25 cm².', 'Multiplique o lado por ele mesmo.'],
  ['Um terreno retangular tem 10 m de frente e 8 m de fundo. Quantos metros de cerca são necessários para cercar toda a volta?', '36 m', '36 m|80 m|18 m', 'Perímetro = 10 + 8 + 10 + 8 = 36 m.', 'Para cercar a volta toda, calculamos o perímetro.'],
  ['Quantos graus mede um ângulo de meia volta (ângulo raso), equivalente a dois ângulos retos?', '180°', '180°|90°|360°', '90° + 90° = 180°.', 'Some dois ângulos retos.'],
  ['Quantos graus tem uma volta completa (4 ângulos retos)?', '360°', '360°|180°|270°', '4 × 90° = 360°.', 'Multiplique 90° por 4.'],
  ['Qual sólido geométrico tem todas as faces triangulares (inclusive a base)?', 'Pirâmide de base triangular (tetraedro)', 'Pirâmide de base triangular (tetraedro)|Cubo|Prisma hexagonal', 'São 4 faces ao todo, todas em formato de triângulo.', 'Imagine uma pirâmide apoiada em um triângulo.'],
  ['A planificação de um cilindro é formada por:', '2 círculos e 1 retângulo', '2 círculos e 1 retângulo|6 quadrados|4 triângulos', 'As duas tampas são círculos e o corpo desenrolado forma um retângulo.', 'Imagine abrir uma lata e desenrolar o rótulo.'],
  ['A planificação de um cubo é formada por:', '6 quadrados iguais', '6 quadrados iguais|4 quadrados e 2 triângulos|6 retângulos diferentes', 'Ao desmontar um cubo, obtemos 6 quadrados idênticos.', 'Cada face do cubo é um quadrado igual.']
]) {
  question('g', 2, 'Desafios de geometria', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada polígono ao seu número de lados.', [['Triângulo', '3 lados'], ['Pentágono', '5 lados'], ['Octógono', '8 lados']], 'Tri = 3, penta = 5, octo = 8.'],
  ['Relacione cada sólido à sua planificação.', [['Cubo', '6 quadrados'], ['Cilindro', '2 círculos e 1 retângulo'], ['Pirâmide quadrada', '1 quadrado e 4 triângulos']], 'Desmontar o sólido revela suas faces planas.'],
  ['Relacione as medidas do quadrado de lado 4 cm.', [['Número de lados', '4 lados'], ['Perímetro', '16 cm'], ['Área', '16 cm²']], 'Perímetro = 4×4 = 16 cm; Área = 4×4 = 16 cm².'],
  ['Relacione o sólido ao número de faces.', [['Cubo', '6 faces'], ['Pirâmide triangular', '4 faces'], ['Prisma triangular', '5 faces']], 'Conte as bases e as faces laterais de cada sólido.'],
  ['Relacione os ângulos às suas medidas.', [['Ângulo reto', '90°'], ['Meia volta', '180°'], ['Volta completa', '360°']], 'Um canto reto mede 90°, meia volta 180° e volta inteira 360°.']
]) {
  question('g', 2, 'Associações geométricas', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Pense nas partes que formam cada figura.');
}

// =========================================================
// 4. PROBABILIDADE E ESTATÍSTICA (p) — 60 questões
// =========================================================
for (const [prompt, answer, options, explanation, tip] of [
  ['Em uma tabela de lanches preferidos: Pizza (12 votos), Hambúrguer (8 votos), Salada (5 votos). Qual foi o mais votado?', 'Pizza', 'Pizza|Hambúrguer|Salada', 'Pizza teve 12 votos, o maior número da tabela.', 'Procure o maior número na tabela.'],
  ['Na mesma tabela (Pizza 12, Hambúrguer 8, Salada 5), qual teve menos votos?', 'Salada', 'Salada|Pizza|Hambúrguer', 'Salada teve 5 votos, o menor número.', 'Procure o menor número na tabela.'],
  ['Em um gráfico de colunas sobre cores: Azul (10), Verde (6), Amarelo (4). Quantas pessoas votaram ao todo?', '20 pessoas', '20 pessoas|16 pessoas|10 pessoas', '10 + 6 + 4 = 20 pessoas.', 'Some os valores de todas as colunas.'],
  ['Em uma caixa há somente 10 bolas vermelhas. Tirar uma bola azul dessa caixa é um evento:', 'Impossível', 'Impossível|Certo|Provável', 'Não existe nenhuma bola azul dentro da caixa.', 'Veja se o resultado existe entre as opções da caixa.'],
  ['Em uma caixa há somente 10 bolas vermelhas. Tirar uma bola vermelha é um evento:', 'Certo', 'Certo|Impossível|Raro', 'Como todas as bolas são vermelhas, qualquer retirada será vermelha.', 'Só existe essa cor na caixa.'],
  ['Ao lançar um dado comum numerado de 1 a 6, tirar o número 7 é um evento:', 'Impossível', 'Impossível|Certo|Possível', 'O dado comum só tem os números 1, 2, 3, 4, 5 e 6.', 'Confira os números de um dado comum.'],
  ['Ao lançar uma moeda comum (cara ou coroa), sair “cara” é um evento:', 'Possível', 'Possível|Certo|Impossível', 'Pode sair cara ou coroa, então sair cara é possível.', 'Não é garantido nem impossível.'],
  ['Numa sacola há 8 balas de morango e 2 de hortelã. Sem olhar, qual sabor tem mais chance de sair?', 'Morango', 'Morango|Hortelã|Chances iguais', 'Há mais balas de morango (8) do que de hortelã (2).', 'O grupo com maior quantidade tem mais chance.'],
  ['Para mostrar a quantidade de livros lidos por cada aluno em barras verticais, usamos um:', 'Gráfico de colunas', 'Gráfico de colunas|Termômetro|Relógio', 'O gráfico de colunas usa barras verticais para comparar quantidades.', 'Lembre das colunas que sobem conforme a quantidade.'],
  ['Para organizar os dados de uma pesquisa em linhas e colunas, usamos uma:', 'Tabela', 'Tabela|Esfera|Régua', 'Tabelas estruturam dados em linhas e colunas.', 'É um quadro organizado com títulos e números.'],
  ['Numa pesquisa: Gato (9 votos) e Cachorro (14 votos). Quantos votos Cachorro teve a mais que Gato?', '5 votos', '5 votos|23 votos|4 votos', '14 − 9 = 5 votos a mais.', 'Subtraia o menor valor do maior.'],
  ['Em uma roleta dividida em 4 partes iguais (3 azuis e 1 amarela), é mais provável parar no:', 'Azul', 'Azul|Amarelo|Impossível parar no azul', 'O azul ocupa 3 das 4 partes da roleta.', 'Compare quantas partes cada cor ocupa.'],
  ['Em um gráfico de barras horizontais, a barra mais comprida representa:', 'O maior valor', 'O maior valor|O menor valor|A metade do total', 'Quanto maior o comprimento da barra, maior a quantidade.', 'Compare os tamanhos das barras.'],
  ['Numa turma votaram 11 meninos e 13 meninas. Quantos alunos votaram no total?', '24 alunos', '24 alunos|22 alunos|2 alunos', '11 + 13 = 24 alunos.', 'Some meninos e meninas.'],
  ['Se lançarmos um dado comum de 1 a 6, tirar um número menor que 10 é um evento:', 'Certo', 'Certo|Impossível|Incerto', 'Todos os números do dado (1 a 6) são menores que 10.', 'Todos os resultados possíveis atendem à condição.'],
  ['Em uma urna com 4 bolas brancas e 4 bolas pretas, a chance de tirar branca ou preta é:', 'Igual', 'Igual|Maior para branca|Maior para preta', 'Como há a mesma quantidade de cada cor (4 e 4), as chances são iguais.', 'Compare as quantidades das duas cores.'],
  ['Tabela de vendas de sorvete: Segunda (15), Terça (10), Quarta (20). Em qual dia vendeu mais?', 'Quarta-feira', 'Quarta-feira|Segunda-feira|Terça-feira', '20 é o maior valor da tabela.', 'Compare 15, 10 e 20.'],
  ['Na tabela de sorvetes (Segunda 15, Terça 10, Quarta 20), quantos sorvetes foram vendidos nos três dias?', '45 sorvetes', '45 sorvetes|35 sorvetes|25 sorvetes', '15 + 10 + 20 = 45 sorvetes.', 'Some os valores dos três dias.'],
  ['O gráfico de setores (gráfico de pizza) serve muito bem para mostrar:', 'Partes de um todo', 'Partes de um todo|A hora exata|A temperatura do corpo', 'Cada “fatia” do gráfico de setores mostra uma parte do total.', 'Pense em uma pizza inteira dividida em fatias.'],
  ['Em uma pesquisa estatística, o primeiro passo para organizar respostas soltas é:', 'Contar e registrar os dados em tabela', 'Contar e registrar os dados em tabela|Apagar as respostas|Chutar o resultado', 'Contar (tabular) transforma respostas soltas em dados claros.', 'Organizamos primeiro antes de desenhar o gráfico.']
]) {
  question('p', 0, 'Tabelas, gráficos e noção de chance', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Tabela de notas da turma: Nota 7 (5 alunos), Nota 8 (9 alunos), Nota 9 (6 alunos), Nota 10 (4 alunos). Quantos alunos tiraram 9 ou 10?', '10 alunos', '10 alunos|15 alunos|13 alunos', 'Nota 9 (6 alunos) + Nota 10 (4 alunos) = 10 alunos.', 'Some as quantidades das notas 9 e 10.'],
  ['Na mesma tabela (Nota 7: 5, Nota 8: 9, Nota 9: 6, Nota 10: 4), qual nota apareceu mais vezes (moda)?', 'Nota 8', 'Nota 8|Nota 9|Nota 10', '9 alunos tiraram nota 8 — é o maior grupo.', 'Procure a linha com a maior quantidade de alunos.'],
  ['Gráfico de esportes: Futebol (16), Vôlei (10), Natação (8), Basquete (6). Quantos alunos preferem Futebol a mais que Basquete?', '10 alunos', '10 alunos|22 alunos|8 alunos', '16 − 6 = 10 alunos.', 'Subtraia Basquete de Futebol.'],
  ['No gráfico de esportes (Futebol 16, Vôlei 10, Natação 8, Basquete 6), quantos alunos responderam à pesquisa?', '40 alunos', '40 alunos|34 alunos|30 alunos', '16 + 10 + 8 + 6 = 40 alunos.', 'Some todos os valores das 4 colunas.'],
  ['Em um dado comum (1 a 6), quantos resultados possíveis existem?', '6 resultados', '6 resultados|3 resultados|10 resultados', 'Os resultados possíveis são 1, 2, 3, 4, 5 e 6.', 'Conte as faces do dado.'],
  ['Em um dado comum (1 a 6), quantos números são pares?', '3 números (2, 4 e 6)', '3 números (2, 4 e 6)|2 números (2 e 4)|6 números', 'Metade dos números do dado é par: 2, 4 e 6.', 'Liste os números de 1 a 6 e separe os pares.'],
  ['Ao lançar um dado comum, a chance de sair um número par é:', 'Igual à chance de sair ímpar', 'Igual à chance de sair ímpar|Maior que sair ímpar|Impossível', 'São 3 pares (2, 4, 6) e 3 ímpares (1, 3, 5).', 'Conte quantos pares e quantos ímpares existem no dado.'],
  ['Uma tabela mostra livros lidos por mês: Jan (4), Fev (6), Mar (8), Abr (2). Qual foi a média mensal nos 4 meses?', '5 livros', '5 livros|4 livros|6 livros', '4 + 6 + 8 + 2 = 20 livros; 20 ÷ 4 meses = 5 livros por mês.', 'Some tudo e divida pela quantidade de meses (4).'],
  ['Em uma caixa há 5 lápis azuis, 3 vermelhos e 2 verdes. Qual cor tem MENOR chance de ser retirada?', 'Verde', 'Verde|Azul|Vermelha', 'Só existem 2 lápis verdes, a menor quantidade.', 'Menor quantidade = menor chance.'],
  ['Na mesma caixa (5 azuis, 3 vermelhos, 2 verdes), qual é o total de lápis?', '10 lápis', '10 lápis|8 lápis|12 lápis', '5 + 3 + 2 = 10 lápis.', 'Some as três quantidades.'],
  ['Gráfico de visitantes no museu: Sábado (120), Domingo (150). Quantos visitantes foram ao museu no fim de semana?', '270 visitantes', '270 visitantes|30 visitantes|250 visitantes', '120 + 150 = 270 visitantes.', 'Some sábado e domingo.'],
  ['Numa tabela de dupla entrada, as linhas mostram as turmas (4º A e 4º B) e as colunas mostram manhã e tarde. Se o 4º A tem 12 alunos de manhã e 13 à tarde, quantos alunos tem o 4º A?', '25 alunos', '25 alunos|24 alunos|13 alunos', '12 + 13 = 25 alunos na linha do 4º A.', 'Some os valores da linha do 4º A.'],
  ['Em um gráfico de linhas que mostra a temperatura ao longo da semana, quando a linha sobe de terça para quarta, isso indica:', 'Aumento na temperatura', 'Aumento na temperatura|Queda na temperatura|Nenhum dado', 'Linha subindo no gráfico mostra crescimento do valor.', 'Observe a direção da linha da esquerda para a direita.'],
  ['Qual é a média dos números 6, 8 e 10?', '8', '8|6|9', '6 + 8 + 10 = 24; 24 ÷ 3 = 8.', 'Some os três números e divida por 3.'],
  ['Em uma turma de 30 alunos, 15 vão de ônibus, 10 vão a pé e o restante vai de bicicleta. Quantos vão de bicicleta?', '5 alunos', '5 alunos|15 alunos|10 alunos', '15 + 10 = 25; 30 − 25 = 5 alunos vão de bicicleta.', 'Subtraia os dois grupos conhecidos do total de 30.']
]) {
  question('p', 1, 'Interpretação estatística e chances', 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, answer, options, explanation] of [
  ['Em uma pesquisa com 25 pessoas, 14 preferem verão e ___ preferem inverno.', '11', '11|9|12', '25 − 14 = 11 pessoas.'],
  ['A média aritmética de 10 e 20 é ___.', '15', '15|10|30', '(10 + 20) ÷ 2 = 30 ÷ 2 = 15.'],
  ['Em uma urna com 7 bolas azuis e 3 amarelas, há ___ bolas ao todo.', '10', '10|4|7', '7 + 3 = 10 bolas.'],
  ['Se uma coluna do gráfico vai até 18 e outra vai até 12, a diferença entre elas é ___.', '6', '6|30|8', '18 − 12 = 6.']
]) {
  question('p', 1, 'Completar dados estatísticos', 'blank', prompt, answer, options.split('|'), explanation, 'Use soma ou subtração com os totais.');
}

question('p', 1, 'Classificação de eventos', 'match', 'Relacione cada situação ao tipo de evento.', [
  ['Tirar número menor que 7 num dado comum', 'Evento certo'],
  ['Tirar o número 9 num dado comum', 'Evento impossível'],
  ['Tirar o número 4 num dado comum', 'Evento possível']
], ['Evento certo', 'Evento impossível', 'Evento possível'], '1 a 6 são todos menores que 7 (certo); 9 não existe no dado (impossível); 4 pode sair (possível).', 'Compare com as faces de 1 a 6 do dado.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Em uma caixa há 3 bolas azuis, 5 vermelhas e 2 amarelas (total 10). Qual é a chance (em fração) de tirar uma bola vermelha?', '5/10 (metade)', '5/10 (metade)|3/10|2/10', 'São 5 bolas vermelhas em um total de 10 bolas = 5/10, que equivale à metade.', 'Coloque a quantidade desejada sobre o total de bolas.'],
  ['No lançamento de um dado comum (1 a 6), qual é a chance de tirar o número 5?', '1 em 6', '1 em 6|5 em 6|1 em 2', 'Apenas 1 face tem o número 5 entre as 6 faces possíveis.', 'Conte quantas faces têm o 5 no total de 6.'],
  ['No lançamento de um dado comum (1 a 6), qual evento tem MAIOR chance: sair número menor que 5 ou número maior que 4?', 'Número menor que 5 (1, 2, 3, 4)', 'Número menor que 5 (1, 2, 3, 4)|Número maior que 4 (5, 6)|Chances iguais', 'Menor que 5 tem 4 opções (1, 2, 3, 4); maior que 4 tem só 2 opções (5, 6).', 'Liste todos os números que servem para cada caso.'],
  ['Em uma tabela de vendas: Loja A vendeu 18, 22 e 20 itens em três dias. Qual foi a média diária de vendas?', '20 itens', '20 itens|22 itens|18 itens', '18 + 22 + 20 = 60; 60 ÷ 3 = 20 itens por dia.', 'Some os 3 dias e divida por 3.'],
  ['Se a média de 4 provas foi 7 pontos, qual foi a soma total das notas nas 4 provas?', '28 pontos', '28 pontos|11 pontos|24 pontos', 'Se média = soma ÷ 4, então soma = 4 × 7 = 28 pontos.', 'Multiplique a média pelo número de provas.'],
  ['Em um gráfico de setores (pizza), metade da pizza (50%) representa Natação, um quarto (25%) representa Vôlei e o restante representa Judô. Que porcentagem representa Judô?', '25%', '25%|50%|10%', '100% − 50% − 25% = 25%.', 'O gráfico inteiro soma 100%.'],
  ['Numa pesquisa com 40 alunos, metade escolheu Matemática, 10 escolheram Ciências e o resto escolheu Arte. Quantos escolheram Arte?', '10 alunos', '10 alunos|20 alunos|15 alunos', 'Metade de 40 = 20; 20 + 10 = 30; 40 − 30 = 10 alunos.', 'Calcule primeiro a metade de 40.'],
  ['Em uma turma de 20 alunos, 4 faltaram na segunda-feira. Quantos alunos estiveram presentes?', '16 alunos', '16 alunos|24 alunos|14 alunos', '20 − 4 = 16 presentes.', 'Subtraia as faltas do total.'],
  ['Ao jogar duas moedas, pode sair cara nas duas. Esse evento é:', 'Possível', 'Possível|Impossível|Certo', 'Cada moeda pode cair em cara, então é possível sair cara nas duas.', 'Verifique se há impedimento ou garantia.'],
  ['Em uma urna só com bolas numeradas de 1 a 5, tirar um número ímpar é mais provável que tirar um número par.', 'Verdadeiro', 'Verdadeiro|Falso', 'De 1 a 5 há 3 ímpares (1, 3, 5) e 2 pares (2, 4), então ímpar é mais provável.', 'Conte quantos ímpares e quantos pares existem de 1 a 5.'],
  ['A média de dois números iguais, como 14 e 14, é sempre 14.', 'Verdadeiro', 'Verdadeiro|Falso', '(14 + 14) ÷ 2 = 28 ÷ 2 = 14.', 'Se todos os valores são iguais, a média é o próprio valor.'],
  ['Tabela de pontuação de um jogo: Fase 1 (120 pts), Fase 2 (85 pts), Fase 3 (145 pts). Quantos pontos faltam para chegar a 400 pontos?', '50 pontos', '50 pontos|350 pontos|60 pontos', '120 + 85 + 145 = 350 pontos; 400 − 350 = 50 pontos.', 'Some as 3 fases e subtraia de 400.'],
  ['Em uma pesquisa, 30 pessoas responderam. 12 escolheram suco de laranja, 9 de uva e 9 de morango. Que fração do total escolheu laranja?', '12/30', '12/30|9/30|18/30', '12 pessoas entre as 30 entrevistadas = 12/30.', 'Escreva a parte sobre o total.'],
  ['Se em um gráfico cada ícone de livro desenhado (pictograma) vale 5 livros, quantos livros representam 4 ícones desenhados?', '20 livros', '20 livros|9 livros|25 livros', '4 ícones × 5 livros cada = 20 livros.', 'Multiplique a quantidade de desenhos pelo valor da legenda.'],
  ['No mesmo pictograma (cada ícone = 5 livros), quantos ícones são necessários para representar 35 livros?', '7 ícones', '7 ícones|6 ícones|8 ícones', '35 ÷ 5 = 7 ícones.', 'Divida 35 pelo valor de cada ícone (5).']
]) {
  question('p', 2, 'Desafios de estatística e probabilidade', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [prompt, pairs, explanation] of [
  ['Relacione o gráfico à sua principal função.', [['Tabela', 'Organizar dados em linhas e colunas'], ['Gráfico de colunas', 'Comparar quantidades por altura'], ['Gráfico de setores', 'Mostrar partes de um todo']], 'Cada representação visual ajuda a enxergar os dados de um jeito.'],
  ['Relacione os dados ao resultado estatístico (conjunto: 4, 6, 6, 8).', [['Maior valor', '8'], ['Valor mais frequente (moda)', '6'], ['Média', '6']], 'Maior = 8, mais frequente = 6, média = (4+6+6+8)÷4 = 6.'],
  ['Relacione a urna à chance de tirar bola azul.', [['10 azuis e 0 pretas', 'Certo'], ['0 azuis e 10 pretas', 'Impossível'], ['5 azuis e 5 pretas', 'Metade das chances']], 'Compare a quantidade de bolas azuis com o total.'],
  ['Relacione os valores do pictograma (1 estrela = 10 pontos).', [['2 estrelas', '20 pontos'], ['5 estrelas', '50 pontos'], ['Meia estrela', '5 pontos']], 'Multiplique cada estrela por 10 pontos.'],
  ['Relacione os conceitos de estatística e probabilidade.', [['Amostra / entrevistados', 'Total de participantes'], ['Frequência', 'Quantas vezes uma resposta aparece'], ['Evento certo', 'Acontece 100% das vezes']], 'Esses termos aparecem na leitura de pesquisas e jogos.']
]) {
  question('p', 2, 'Associações estatísticas', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Leia cada definição com calma.');
}
