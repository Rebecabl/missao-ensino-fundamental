'use strict';

const TOPICS = {
  p: 'Professions',
  w: 'Workplaces & Actions',
  r: 'Daily Routine',
  g: 'Time & Simple Present'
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
  ['Como se diz “professor(a)” em inglês?', 'Teacher', 'Teacher|Doctor|Chef', '“Teacher” é o profissional que ensina na escola.', 'Vem do verbo “teach” (ensinar).'],
  ['Como se diz “médico(a)” em inglês?', 'Doctor', 'Doctor|Driver|Pilot', '“Doctor” atende pacientes no hospital ou clínica.', 'Parece com “doutor”.'],
  ['Como se diz “enfermeiro(a)” em inglês?', 'Nurse', 'Nurse|Baker|Artist', '“Nurse” trabalha cuidando dos pacientes ao lado dos médicos.', 'Trabalha em hospitais e postos de saúde.'],
  ['O que significa “firefighter” em português?', 'Bombeiro(a)', 'Bombeiro(a)|Policial|Motorista', '“Fire” = fogo; “firefighter” = bombeiro(a).', 'Pense em quem combate incêndios.'],
  ['O que significa “police officer”?', 'Policial', 'Policial|Veterinário(a)|Padeiro(a)', '“Police officer” protege a segurança da cidade.', '“Police” lembra polícia.'],
  ['Quem cuida da saúde dos animais de estimação?', 'Vet', 'Vet|Chef|Pilot', '“Vet” é a abreviação de “veterinarian”.', 'Parece com “veterinário”.'],
  ['Como se diz “cozinheiro(a)” em inglês?', 'Chef', 'Chef|Nurse|Engineer', '“Chef” prepara refeições em restaurantes.', 'Usamos essa palavra também em português!'],
  ['Como se diz “motorista” em inglês?', 'Driver', 'Driver|Singer|Dentist', '“Drive” significa dirigir; “driver” é motorista.', 'Quem dirige ônibus, carro ou caminhão.'],
  ['Como se diz “piloto” de avião em inglês?', 'Pilot', 'Pilot|Baker|Teacher', '“Pilot” pilota aviões e helicópteros.', 'Escreve-se quase igual a “piloto”.'],
  ['Qual opção completa corretamente: “He is ___ engineer.”?', 'an', 'an|a|two', 'Usamos “an” antes de palavras que começam com som de vogal (engineer).', 'Observe a primeira letra/som de “engineer”.'],
  ['“A baker makes bread and cakes.” O que é “baker”?', 'Padeiro(a)', 'Padeiro(a)|Dentista|Bombeiro(a)', '“Baker” assa pães e bolos na padaria (bakery).', 'Pense em quem faz pão.'],
  ['Em inglês, usamos “a” antes de “doctor” (a doctor) e “an” antes de “artist” (an artist).', 'Verdadeiro', 'Verdadeiro|Falso', '“a” vem antes de som consoante e “an” antes de som vogal.', 'Regra básica do artigo indefinido em inglês.']
]) {
  question('p', options.startsWith('Verdadeiro') ? 1 : 0, 'Vocabulary: Professions', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione cada profissão em inglês à tradução.', [['Teacher', 'Professor(a)'], ['Doctor', 'Médico(a)'], ['Firefighter', 'Bombeiro(a)']], 'Essas três profissões são muito presentes no cotidiano.'],
  ['Relacione mais profissões à tradução.', [['Vet', 'Veterinário(a)'], ['Driver', 'Motorista'], ['Chef', 'Cozinheiro(a)']], 'Cada palavra indica uma ocupação diferente.'],
  ['Relacione o artigo correto (a / an) à profissão.', [['a', 'teacher'], ['an', 'artist'], ['an', 'engineer']], 'Use “an” antes de som de vogal e “a” antes de consoante.']
]) question('p', 2, 'Matching Professions', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe o significado e a primeira letra.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Where does a teacher work? (Onde trabalha um professor?)', 'At a school', 'At a school|At a fire station|At an airport', '“School” significa escola.', 'Onde estudamos todos os dias.'],
  ['Where does a nurse work?', 'At a hospital', 'At a hospital|At a bakery|At a restaurant', 'Enfermeiros e médicos trabalham em hospitais e clínicas.', '“Hospital” escreve-se igual em inglês e português.'],
  ['Where does a pilot work?', 'At an airport', 'At an airport|At a school|At a bakery', 'Pilotos trabalham em aeroportos e aviões.', '“Air” = ar; “airport” = aeroporto.'],
  ['Where does a baker work?', 'At a bakery', 'At a bakery|At a hospital|At a police station', '“Baker” trabalha na “bakery” (padaria).', 'As duas palavras começam com “bake”.'],
  ['What does a chef do?', 'Cooks food', 'Cooks food|Puts out fires|Flies airplanes', '“Cook” significa cozinhar.', 'Pense na cozinha de um restaurante.'],
  ['What does a vet do?', 'Takes care of animals', 'Takes care of animals|Teaches math|Drives a bus', '“Takes care of animals” = cuida dos animais.', '“Animals” dá a dica principal.'],
  ['What does a firefighter do?', 'Puts out fires and rescues people', 'Puts out fires and rescues people|Sells bread|Sings songs', '“Puts out fires” significa apagar incêndios.', 'Lembre de “fire” (fogo).'],
  ['What does a bus driver do?', 'Drives a bus', 'Drives a bus|Cures teeth|Cooks dinner', '“Drives a bus” = dirige um ônibus.', '“Driver” vem de “drive”.'],
  ['Qual frase significa “Eu quero ser veterinário(a)”?', 'I want to be a vet.', 'I want to be a vet.|I am at school.|He has lunch.', '“I want to be…” significa “Eu quero ser…”.', 'Procure “want to be” e “vet”.'],
  ['“A dentist takes care of our teeth.” Isso está correto?', 'Verdadeiro', 'Verdadeiro|Falso', '“Teeth” significa dentes; o dentista cuida dos dentes.', '“Dentist” cuida de “teeth”.'],
  ['“A police officer works at a restaurant cooking pasta.”', 'Falso', 'Verdadeiro|Falso', 'Quem cozinha em restaurantes é o chef; o policial trabalha pela segurança.', 'Confira a profissão e o local de trabalho.'],
  ['“An artist paints pictures and creates art.”', 'Verdadeiro', 'Verdadeiro|Falso', '“Paints pictures” significa pintar quadros.', '“Artist” está ligado à arte.']
]) {
  question('w', options.startsWith('Verdadeiro') ? 1 : 0, 'Workplaces & Actions', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione o profissional ao local de trabalho.', [['Teacher', 'School'], ['Doctor', 'Hospital'], ['Baker', 'Bakery']], 'Cada profissão combina com seu espaço de trabalho.'],
  ['Relacione o profissional à sua ação.', [['Chef', 'Cooks food'], ['Pilot', 'Flies airplanes'], ['Vet', 'Helps animals']], 'Observe o verbo principal de cada profissão.'],
  ['Relacione as palavras em inglês ao português.', [['School', 'Escola'], ['Airport', 'Aeroporto'], ['Fire station', 'Quartel dos bombeiros']], 'Vocabulário essencial de lugares da cidade.']
]) question('w', 2, 'Matching Workplaces', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Ligue a profissão ao lugar ou ação.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que significa “wake up”?', 'Acordar', 'Acordar|Dormir|Jantar', '“Wake up” é abrir os olhos ao acordar pela manhã.', 'É a primeira ação do dia.'],
  ['O que significa “brush my teeth”?', 'Escovar meus dentes', 'Escovar meus dentes|Tomar banho|Fazer a tarefa', '“Teeth” = dentes; “brush” = escovar.', 'Fazemos após acordar e após as refeições.'],
  ['O que significa “take a shower”?', 'Tomar banho (de chuveiro)', 'Tomar banho (de chuveiro)|Almoçar|Ir à escola', '“Shower” significa chuveiro/banho.', 'Ação de higiene diária.'],
  ['Qual expressão significa “tomar café da manhã”?', 'Have breakfast', 'Have breakfast|Have lunch|Have dinner', '“Breakfast” é a primeira refeição do dia.', 'Diferencie breakfast (café), lunch (almoço) e dinner (jantar).'],
  ['Qual expressão significa “almoçar”?', 'Have lunch', 'Have lunch|Have breakfast|Wake up', 'Atenção ao falso cognato: “lunch” em inglês é almoço!', 'Nunca confunda “lunch” com lanche da tarde.'],
  ['Qual expressão significa “jantar”?', 'Have dinner', 'Have dinner|Have breakfast|Go to school', '“Dinner” é a refeição da noite.', 'Acontece no fim do dia.'],
  ['O que significa “do homework”?', 'Fazer a tarefa de casa', 'Fazer a tarefa de casa|Assistir TV|Brincar no parque', '“Home” = casa; “work” = trabalho/tarefa.', 'Fazemos depois da escola para estudar.'],
  ['Qual expressão significa “ir dormir / ir para a cama”?', 'Go to bed', 'Go to bed|Get up|Go to school', '“Bed” significa cama.', 'É a última ação da rotina diária.'],
  ['Como se diz “De manhã” em inglês?', 'In the morning', 'In the morning|At night|In the afternoon', '“Morning” = manhã.', 'Começo do dia.'],
  ['Como se diz “À tarde” em inglês?', 'In the afternoon', 'In the afternoon|In the morning|At night', '“Afternoon” = depois do meio-dia (tarde).', '“After” = depois; “noon” = meio-dia.'],
  ['Em inglês dizemos “at night” (e não “in the night”) para falar “à noite”.', 'Verdadeiro', 'Verdadeiro|Falso', '“at night” é a expressão fixa correta em inglês.', 'Guarde: in the morning, in the afternoon, at night.'],
  ['“Go to school” significa “sair de férias para a praia”.', 'Falso', 'Verdadeiro|Falso', '“Go to school” significa ir para a escola.', '“School” = escola.']
]) {
  question('r', options.startsWith('Verdadeiro') ? 1 : 0, 'Daily Routine', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione as refeições do dia em inglês.', [['Have breakfast', 'Tomar café da manhã'], ['Have lunch', 'Almoçar'], ['Have dinner', 'Jantar']], 'As três principais refeições da rotina.'],
  ['Relacione as ações da rotina diária.', [['Wake up', 'Acordar'], ['Do homework', 'Fazer tarefa de casa'], ['Go to bed', 'Ir dormir']], 'Acompanhe a ordem do dia da manhã até a noite.'],
  ['Relacione os períodos do dia.', [['In the morning', 'De manhã'], ['In the afternoon', 'À tarde'], ['At night', 'À noite']], 'Lembre do uso de “in the” e “at”.']
]) question('r', 2, 'Routine Matching', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Siga a ordem do dia.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Como perguntamos “Que horas são?” em inglês?', 'What time is it?', 'What time is it?|What is your name?|Where are you from?', '“What time is it?” é a pergunta padrão para saber as horas.', '“Time” significa hora/tempo.'],
  ['Como dizemos “São 7 horas em ponto” em inglês?', 'It is seven o’clock.', 'It is seven o’clock.|It is seven night.|I wake up seven.', 'Usamos “o’clock” para horas exatas.', 'Seven = 7; o’clock = em ponto.'],
  ['Qual opção completa: “I ___ at 7 o’clock every morning.”?', 'wake up', 'wake up|wakes up|waking up', 'Com o pronome “I”, o verbo fica na forma base sem -s.', 'I, you, we, they → verbo sem -s.'],
  ['Qual opção completa: “She ___ to school by bus.”?', 'goes', 'goes|go|going', 'Com “She”, o verbo “go” recebe -es: “goes”.', 'He, she, it → verbo com -s / -es.'],
  ['Qual opção completa: “He ___ breakfast at 8 a.m.”?', 'has', 'has|have|having', 'Com “He, she, it”, “have” transforma-se em “has”.', 'Lembre da forma especial “has”.'],
  ['Qual opção completa: “We ___ homework in the afternoon.”?', 'do', 'do|does|doing', 'Com “We”, usamos “do” na forma normal.', 'I, you, we, they → do.'],
  ['Qual opção completa: “My mother ___ at a hospital.”?', 'works', 'works|work|working', '“My mother” equivale a “she”, então o verbo ganha -s: “works”.', 'Substitua “My mother” por “She” para conferir.'],
  ['O que significa o advérbio “always”?', 'Sempre', 'Sempre|Nunca|Às vezes', '“I always brush my teeth” = Eu sempre escovo os dentes.', 'Always = 100% das vezes.'],
  ['O que significa o advérbio “never”?', 'Nunca', 'Nunca|Sempre|Geralmente', '“Never” indica 0% de frequência.', 'Exemplo: “I never go to school on Sunday.”'],
  ['O que significa “half past eight”?', '8:30 (oito e meia)', '8:30 (oito e meia)|8:00 em ponto|7:30', '“Half past” significa meia hora depois da hora citada.', 'Half = metade (30 minutos).'],
  ['Com “he” e “she”, adicionamos -s ou -es ao verbo no Simple Present afirmativo.', 'Verdadeiro', 'Verdadeiro|Falso', 'Exemplos: he plays, she studies, he watches, she works.', 'Regra principal da 3ª pessoa do singular.'],
  ['“They goes to bed at 10 p.m.” está gramaticalmente correto.', 'Falso', 'Verdadeiro|Falso', 'Com “They” (eles), o correto é “go” sem -es: “They go to bed at 10 p.m.”.', 'Só usamos “goes” com he, she, it.']
]) {
  question('g', options.startsWith('Verdadeiro') ? 1 : 0, 'Grammar & Time', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os pronomes à forma correta do verbo “work”.', [['I / You / We / They', 'work'], ['He / She', 'works'], ['My father (he)', 'works']], 'Na 3ª pessoa do singular (he/she/it), o verbo recebe -s.'],
  ['Relacione os advérbios de frequência ao significado.', [['Always', 'Sempre'], ['Sometimes', 'Às vezes'], ['Never', 'Nunca']], 'Eles mostram com que frequência fazemos a rotina.'],
  ['Relacione os horários em inglês.', [['7:00', 'Seven o’clock'], ['8:30', 'Half past eight'], ['At 9 p.m.', 'Às 9 da noite']], '“o’clock” marca hora exata e “half past” marca meia hora.']
]) question('g', 2, 'Simple Present Match', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe o sujeito e o horário.');
