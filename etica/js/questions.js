'use strict';

const TOPICS = {
  s: 'Solidariedade e partilha',
  e: 'Empatia e gratidão',
  r: 'Respeito e inclusão',
  b: 'Boas ações e cidadania'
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
  ['Qual é o principal significado da solidariedade nas celebrações de fim de ano?', 'Compartilhar afeto, tempo e ajuda com quem precisa', 'Compartilhar afeto, tempo e ajuda com quem precisa|Comprar o maior número possível de coisas caras|Competir para ver quem ganha mais presentes', 'O espírito solidário valoriza o cuidado humano acima dos bens materiais.', 'Pense em partilha e acolhimento.'],
  ['Qual atitude mostra solidariedade com um colega novo na escola?', 'Convidá-lo para brincar e apresentar a turma', 'Convidá-lo para brincar e apresentar a turma|Deixá-lo sozinho no canto|Rir do sotaque dele', 'Acolher quem chega torna a escola mais humana.', 'Imagine como você gostaria de ser recebido.'],
  ['Doar brinquedos e roupas em bom estado que não servem mais é um exemplo de:', 'Partilha e consumo solidário', 'Partilha e consumo solidário|Egoísmo|Desperdício', 'Objetos em bom estado podem trazer muita alegria a outras crianças.', 'Compartilhar multiplica a felicidade.'],
  ['Por que participar de campanhas solidárias em grupo é especial?', 'Porque a união de várias pessoas ajuda muito mais famílias', 'Porque a união de várias pessoas ajuda muito mais famílias|Porque obriga todos a gastar muito dinheiro|Porque só funciona em dezembro', 'Pequenas contribuições somadas formam grandes resultados.', 'A cooperação multiplica forças.'],
  ['Escrever um cartão feito à mão para os avós ou um vizinho idoso demonstra:', 'Carinho e atenção que valem mais que presentes caros', 'Carinho e atenção que valem mais que presentes caros|Falta de educação|Desinteresse', 'O tempo e o afeto dedicados a alguém têm valor imenso.', 'Gestos simples marcam o coração.'],
  ['Quando um colega esquece o lanche e dividimos o nosso com ele, praticamos:', 'Partilha', 'Partilha|Inveja|Intolerância', 'Dividir com quem precisa é um gesto concreto de amizade.', 'Ajudar quem precisa está ao alcance de todos.'],
  ['A solidariedade deve acontecer apenas no Natal.', 'Falso', 'Verdadeiro|Falso', 'Solidariedade, respeito e bondade devem ser praticados todos os dias do ano.', 'Valores éticos valem o ano inteiro!'],
  ['Para ser solidário é preciso ser rico e dar objetos caros.', 'Falso', 'Verdadeiro|Falso', 'Podemos ser solidários com atenção, escuta, ajuda nas tarefas e pequenas partilhas.', 'A atitude importa mais que o preço.'],
  ['A cooperação em sala de aula melhora o aprendizado e a amizade entre todos.', 'Verdadeiro', 'Verdadeiro|Falso', 'Quando colegas se ajudam, o ambiente fica mais seguro e feliz.', 'Juntos aprendemos melhor.'],
  ['Visitar ou dar atenção a familiares mais velhos nas festas traz alegria para eles e para nós.', 'Verdadeiro', 'Verdadeiro|Falso', 'Conviver com diferentes gerações fortalece os laços familiares.', 'O tempo junto é o melhor presente.'],
  ['Jogar fora brinquedos inteiros e limpos é melhor do que doá-los.', 'Falso', 'Verdadeiro|Falso', 'Doar evita lixo e faz outra criança feliz.', 'Sempre doe o que estiver em bom estado!'],
  ['A paz e a fraternidade começam com pequenas escolhas de respeito no nosso dia a dia.', 'Verdadeiro', 'Verdadeiro|Falso', 'Grandes mudanças nascem de atitudes cotidianas.', 'Cada gesto positivo conta.']
]) {
  question('s', options.startsWith('Verdadeiro') ? 1 : 0, 'Partilha e solidariedade', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os gestos ao valor que representam.', [['Dividir o lanche', 'Partilha'], ['Doar roupas em bom estado', 'Solidariedade'], ['Fazer cartão para os avós', 'Afeto e cuidado']], 'Esses gestos traduzem a ética em ações.'],
  ['Relacione as situações às atitudes solidárias.', [['Colega sem lápis', 'Emprestar um lápis'], ['Turma arrecadando alimentos', 'Cooperação'], ['Amigo triste no recreio', 'Ouvir e acolher']], 'Cada situação pede um gesto de apoio.'],
  ['Relacione os conceitos.', [['Generosidade', 'Ajudar sem esperar troca'], ['Fraternidade', 'Conviver como irmãos com respeito'], ['Partilha', 'Dividir o que temos com alegria']], 'Valores que fortalecem a comunidade.']
]) question('s', 2, 'Valores da partilha', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada atitude ao seu significado.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que é empatia?', 'Tentar compreender os sentimentos do outro, colocando-se no lugar dele', 'Tentar compreender os sentimentos do outro, colocando-se no lugar dele|Obrigar os outros a fazerem o que queremos|Ignorar quem está chorando', 'Empatia ajuda a agir com sensibilidade e respeito.', 'Pergunte como você se sentiria na mesma situação.'],
  ['O que significa praticar a gratidão?', 'Reconhecer e agradecer às pessoas e pelos momentos bons', 'Reconhecer e agradecer às pessoas e pelos momentos bons|Nunca dizer obrigado|Reclamar de tudo o tempo todo', 'A gratidão valoriza o esforço de quem nos ajuda.', 'Dizer “obrigado” transforma o dia de quem ouve.'],
  ['Qual atitude demonstra empatia quando um amigo erra na leitura em voz alta?', 'Incentivar com paciência e não rir dele', 'Incentivar com paciência e não rir dele|Dar gargalhadas para a turma ver|Apontar o dedo', 'Todos estão aprendendo; o apoio dá confiança ao colega.', 'Ninguém gosta de ser motivo de piada ao errar.'],
  ['Quando dois colegas querem brincar de coisas diferentes, qual é a melhor forma de resolver?', 'Conversar, ouvir os dois lados e combinar de alternar as brincadeiras', 'Conversar, ouvir os dois lados e combinar de alternar as brincadeiras|Brigar e empurrar|Rasgar o caderno', 'O diálogo justo permite que todos fiquem satisfeitos.', 'Ouvir é essencial para resolver conflitos.'],
  ['O que devemos fazer quando percebemos que magoamos alguém sem querer?', 'Pedir desculpas com sinceridade e tentar corrigir a atitude', 'Pedir desculpas com sinceridade e tentar corrigir a atitude|Fingir que não foi conosco|Culpar o colega', 'Assumir o erro mostra caráter e respeito pela amizade.', 'Desculpar-se fortalece os laços.'],
  ['Qual destas frases é uma “palavra mágica” de gentileza?', '“Por favor” e “Muito obrigado”', '“Por favor” e “Muito obrigado”|“Sai daqui agora!”|“Não me importo!”', 'Boas maneiras mostram consideração por quem está ao nosso redor.', 'Gentileza abre portas e cria amizades.'],
  ['Agradecer à equipe de limpeza e da cozinha da escola é um sinal de educação e gratidão.', 'Verdadeiro', 'Verdadeiro|Falso', 'Todas as profissões da escola merecem nosso respeito e agradecimento.', 'Um sorriso e um “obrigado” fazem diferença.'],
  ['Perdoar um amigo que pediu desculpas sinceras ajuda a manter a amizade saudável.', 'Verdadeiro', 'Verdadeiro|Falso', 'Guardar mágoa faz mal; o perdão permite recomeçar.', 'Todos merecem chance de melhorar após pedir desculpas.'],
  ['Ter empatia significa ter que concordar com coisas erradas.', 'Falso', 'Verdadeiro|Falso', 'Empatia é compreender sentimentos, mas mantendo limites de justiça e respeito.', 'Podemos ser firmes contra o erro e ainda respeitosos.'],
  ['Ouvir sem interromper mostra que você valoriza o colega que está falando.', 'Verdadeiro', 'Verdadeiro|Falso', 'Esperar a vez de falar torna a conversa organizada e respeitosa.', 'Saber ouvir é parte do diálogo.'],
  ['Pessoas gratas costumam perceber melhor as coisas boas que acontecem no dia a dia.', 'Verdadeiro', 'Verdadeiro|Falso', 'A gratidão melhora o humor e os relacionamentos.', 'Agradeça pelas pequenas conquistas diárias.'],
  ['Gritar durante uma discussão ajuda a resolver o problema mais rápido.', 'Falso', 'Verdadeiro|Falso', 'Gritar aumenta a raiva; falar com calma ajuda todos a se entenderem.', 'Calma e diálogo resolvem conflitos.']
]) {
  question('e', options.startsWith('Verdadeiro') ? 1 : 0, 'Empatia e diálogo', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os sentimentos e respostas éticas.', [['Colega triste', 'Ouvir e acolher com empatia'], ['Recebeu ajuda', 'Agradecer com gratidão'], ['Cometeu um erro', 'Pedir desculpas sinceramente']], 'Cada situação pede uma resposta respeitosa.'],
  ['Relacione as palavras gentis ao momento de uso.', [['Por favor', 'Ao fazer um pedido'], ['Com licença', 'Ao passar ou pedir espaço'], ['Desculpe', 'Ao esbarrar ou errar']], 'Boas maneiras facilitam a convivência.'],
  ['Relacione conflito e solução.', [['Divergência de brincadeira', 'Combinar um turno para cada'], ['Discussão acalorada', 'Respirar fundo e dialogar'], ['Ofensa recebida e reparada', 'Aceitar desculpas e perdoar']], 'O diálogo constrói paz na escola.']
]) question('e', 2, 'Convivência empática', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Pense no respeito mútuo.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que torna uma família verdadeira e especial?', 'O amor, o cuidado e o respeito entre quem cuida uns dos outros', 'O amor, o cuidado e o respeito entre quem cuida uns dos outros|Ter exatamente o mesmo sobrenome|Morar em uma mansão', 'Existem famílias formadas por mães, pais, avós, tios, famílias adotivas e todas merecem respeito.', 'Afeto e cuidado definem uma família.'],
  ['Se a família de um colega celebra o fim de ano de um jeito diferente da sua, como devemos agir?', 'Com respeito e valorização da diversidade', 'Com respeito e valorização da diversidade|Dizendo que o jeito dele é errado|Excluindo o colega', 'Cada família tem suas tradições, histórias e crenças.', 'Respeitar diferenças enriquece a turma.'],
  ['O que é inclusão escolar?', 'Garantir que todos os alunos participem das atividades e brincadeiras com respeito', 'Garantir que todos os alunos participem das atividades e brincadeiras com respeito|Deixar alguns alunos sem brincar|Separar quem tem dificuldade', 'Incluir é adaptar o espaço e as atitudes para acolher a todos.', 'Ninguém deve ficar de fora!'],
  ['O que caracteriza o bullying?', 'Agressões ou humilhações repetidas e intencionais contra alguém', 'Agressões ou humilhações repetidas e intencionais contra alguém|Um erro sem querer seguido de desculpa|Uma brincadeira em que todos se divertem', 'Se alguém fica triste, humilhado ou com medo, não é brincadeira — é bullying.', 'Bullying machuca e deve ser combatido.'],
  ['Qual é a atitude certa ao ver um colega sofrendo bullying?', 'Apoiar o colega e contar imediatamente a um professor ou responsável', 'Apoiar o colega e contar imediatamente a um professor ou responsável|Rir junto para parecer popular|Ficar gravando no celular', 'Silenciar ou rir fortalece a agressão; buscar ajuda protege quem precisa.', 'Não seja cúmplice do bullying.'],
  ['Por que apelidos que deixam o colega triste não devem ser usados?', 'Porque ferem a dignidade e o bem-estar da pessoa', 'Porque ferem a dignidade e o bem-estar da pessoa|Porque gastam a voz|Porque o caderno rasga', 'Só é apelido carinhoso quando a própria pessoa gosta.', 'Se incomoda o outro, pare imediatamente.'],
  ['Pessoas com deficiência têm direito à acessibilidade e ao respeito em todos os lugares.', 'Verdadeiro', 'Verdadeiro|Falso', 'Rampas, pisos táteis, Libras e atitudes inclusivas garantem direitos iguais.', 'Inclusão é direito de todos!'],
  ['Rir de alguém pela cor da pele, religião, peso ou jeito de falar é preconceito e desrespeito.', 'Verdadeiro', 'Verdadeiro|Falso', 'Todas as pessoas merecem dignidade e respeito às suas características.', 'Combater preconceitos torna a sociedade mais justa.'],
  ['Se uma brincadeira só diverte quem bate ou zomba, e faz o outro chorar, ela é uma brincadeira saudável.', 'Falso', 'Verdadeiro|Falso', 'Brincadeira saudável só existe quando todos se sentem seguros e felizes.', 'Diversão de verdade não machuca ninguém.'],
  ['Ouvir histórias de colegas de outros bairros, estados ou países ajuda a combater preconceitos.', 'Verdadeiro', 'Verdadeiro|Falso', 'Conhecer outras realidades amplia nossa empatia e respeito.', 'Aprender com o outro nos torna melhores.'],
  ['Famílias adotivas formam laços de amor tão verdadeiros quanto famílias biológicas.', 'Verdadeiro', 'Verdadeiro|Falso', 'O afeto, a proteção e o compromisso são o coração da família.', 'Toda forma de família baseada no cuidado merece respeito.'],
  ['Excluir colegas no recreio por serem mais tímidos é uma atitude ética.', 'Falso', 'Verdadeiro|Falso', 'Convidar colegas tímidos ajuda todos a se sentirem parte da turma.', 'Acolher quem é quieto faz uma grande diferença.']
]) {
  question('r', options.startsWith('Verdadeiro') ? 1 : 0, 'Respeito e inclusão', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os conceitos à sua prática.', [['Inclusão', 'Adaptar a brincadeira para todos participarem'], ['Respeito familiar', 'Valorizar diferentes tipos de família'], ['Combate ao bullying', 'Avisar um adulto e acolher o colega']], 'Essas ações constroem uma escola segura.'],
  ['Relacione o tipo de respeito ao exemplo.', [['Acessibilidade', 'Deixar rampas e passagens livres'], ['Respeito cultural', 'Valorizar festas e comidas de outras famílias'], ['Respeito escolar', 'Chamar os colegas pelo nome, sem apelidos ofensivos']], 'Respeito aparece nos detalhes do dia a dia.'],
  ['Relacione certo e errado na convivência.', [['Brincadeira saudável', 'Todos se divertem com segurança'], ['Bullying', 'Humilhação repetida que machuca'], ['Acolhimento', 'Convidar quem está sozinho']], 'Saiba diferenciar brincadeira de agressão.']
]) question('r', 2, 'Ética na convivência', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe o impacto de cada ação nos colegas.');

for (const [prompt, answer, options, explanation, tip] of [
  ['O que significa agir com honestidade?', 'Falar a verdade e respeitar o que pertence aos outros mesmo sem ninguém olhando', 'Falar a verdade e respeitar o que pertence aos outros mesmo sem ninguém olhando|Copiar a prova do colega|Inventar histórias para escapar de regras', 'Honestidade é a base da confiança entre pessoas.', 'Faça o certo mesmo quando ninguém está vendo.'],
  ['Ao encontrar um objeto perdido no pátio da escola, qual é a atitude ética?', 'Entregar na secretaria ou procurar o dono', 'Entregar na secretaria ou procurar o dono|Guardar na mochila escondido|Jogar no lixo', 'Devolver o que não é nosso mostra honestidade e empatia com quem perdeu.', 'Imagine se fosse o seu objeto perdido!'],
  ['Qual atitude demonstra respeito às pessoas idosas?', 'Oferecer o assento no ônibus, ouvir com paciência e ajudar quando precisarem', 'Oferecer o assento no ônibus, ouvir com paciência e ajudar quando precisarem|Furar a fila preferencial|Falar com impaciência', 'Idosos merecem cuidado, prioridade e gratidão pela sua história.', 'Respeitar os mais velhos é dever ético e legal.'],
  ['Qual atitude demonstra ética e responsabilidade com os animais?', 'Oferecer água, alimento, abrigo e nunca maltratar', 'Oferecer água, alimento, abrigo e nunca maltratar|Abandonar animais na rua|Assustar animais por diversão', 'Animais são seres vivos que sentem dor e precisam de proteção.', 'Cuidar é um compromisso sério.'],
  ['Por que devemos cuidar das carteiras, livros e paredes da escola?', 'Porque é um bem coletivo usado por nós e pelos próximos alunos', 'Porque é um bem coletivo usado por nós e pelos próximos alunos|Porque a tinta é cara só no Natal|Para não ter recreio', 'Zelar pelo espaço público é exercer a cidadania.', 'O que é de todos precisa do cuidado de todos.'],
  ['Cumprir os combinados da turma e os horários mostra:', 'Responsabilidade e respeito pelo grupo', 'Responsabilidade e respeito pelo grupo|Falta de criatividade|Medo sem sentido', 'Quando cada um faz sua parte, o grupo funciona melhor.', 'Combinado cumprido gera confiança.'],
  ['Ser gentil com porteiros, motoristas de ônibus e atendentes faz parte da cidadania.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cumprimentar e agradecer valoriza todas as pessoas da comunidade.', 'Todos merecem cordialidade.'],
  ['Jogar lixo pela janela do carro ou na praça prejudica toda a cidade.', 'Verdadeiro', 'Verdadeiro|Falso', 'Manter o espaço limpo é dever de todo cidadão.', 'Guarde o lixo até encontrar uma lixeira.'],
  ['Colar ou copiar a resposta do colega ajuda a aprender melhor.', 'Falso', 'Verdadeiro|Falso', 'Copiar engana a si mesmo e impede o aprendizado verdadeiro.', 'Aprender com esforço próprio traz confiança real.'],
  ['Economizar papel, água e energia na escola também é uma boa ação para o planeta.', 'Verdadeiro', 'Verdadeiro|Falso', 'Cuidar dos recursos naturais protege o futuro de todos.', 'Ética ambiental começa na escola e em casa.'],
  ['Não há problema em quebrar uma regra do jogo quando estamos perdendo.', 'Falso', 'Verdadeiro|Falso', 'Jogar limpo (fair play) significa respeitar as regras ganhando ou perdendo.', 'Honestidade vale também nas brincadeiras!'],
  ['Pequenas boas ações diárias ajudam a transformar o mundo em um lugar mais justo.', 'Verdadeiro', 'Verdadeiro|Falso', 'A transformação começa nas atitudes de cada pessoa.', 'Seja a mudança positiva no seu espaço!']
]) {
  question('b', options.startsWith('Verdadeiro') ? 1 : 0, 'Cidadania e caráter', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os valores às atitudes cotidianas.', [['Honestidade', 'Devolver objeto encontrado'], ['Responsabilidade', 'Fazer a tarefa e cuidar do material'], ['Fair play (jogo limpo)', 'Respeitar as regras da partida']], 'Esses valores fortalecem a confiança em você.'],
  ['Relacione o cuidado ético ao alvo.', [['Idosos', 'Ouvir com carinho e dar preferência'], ['Animais', 'Proteger, alimentar e não maltratar'], ['Escola e praças', 'Preservar limpos para toda a comunidade']], 'Ética é cuidado com pessoas, animais e espaços.'],
  ['Relacione atitude e resultado.', [['Falar a verdade', 'Construir confiança'], ['Jogar lixo na lixeira', 'Cuidar da cidade e evitar enchentes'], ['Cumprir combinados', 'Manter a turma organizada']], 'Boas escolhas geram um ambiente melhor para todos.']
]) question('b', 2, 'Boas ações na prática', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe como cada ação melhora a convivência.');
