'use strict';

const TOPICS = {
  p: 'Propriedades dos materiais',
  u: 'Diversidade e uso dos materiais',
  e: 'Eletricidade e circuitos',
  s: 'Segurança e consumo consciente'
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
  ['Qual propriedade indica o quanto um material é difícil de ser riscado?', 'Dureza', 'Dureza|Transparência|Elasticidade', 'Materiais com alta dureza, como o aço e o diamante, resistem a riscos.', 'Pense em riscar um objeto com outro.'],
  ['Qual material permite enxergar nitidamente através dele por deixar a luz passar?', 'Transparente (como vidro limpo)', 'Transparente (como vidro limpo)|Opaco (como madeira)|Metálico escuro', 'Materiais transparentes deixam a luz atravessar quase totalmente.', 'Lembre da janela de vidro.'],
  ['Um material que não deixa nenhuma luz passar através dele é chamado de:', 'Opaco', 'Opaco|Transparente|Translúcido', 'Madeira, parede e metal são exemplos de materiais opacos.', 'Não conseguimos ver através dele.'],
  ['Qual propriedade permite esticar um objeto e vê-lo voltar ao formato original?', 'Elasticidade', 'Elasticidade|Dureza|Fragilidade', 'Borrachas e molas são exemplos clássicos de elasticidade.', 'Pense em um elástico de cabelo.'],
  ['Por que os cabos das panelas costumam ser feitos de plástico ou madeira?', 'Porque são isolantes térmicos (não conduzem calor rápido)', 'Porque são isolantes térmicos (não conduzem calor rápido)|Porque atraem ímãs|Porque são transparentes', 'Assim podemos segurar a panela sem queimar a mão.', 'O calor do fogo não deve chegar facilmente à mão.'],
  ['Qual objeto afunda na água por ser mais denso que ela?', 'Chave de ferro', 'Chave de ferro|Rolha de cortiça|Bolinha de isopor', 'O ferro tem maior densidade que a água, por isso afunda.', 'Compare ferro com cortiça e isopor.'],
  ['Qual objeto flutua na água?', 'Bolinha de isopor', 'Bolinha de isopor|Moeda de metal|Pedra grande', 'O isopor é bem menos denso que a água.', 'Tem muito ar preso dentro dele.'],
  ['Um ímã atrai com facilidade objetos feitos de:', 'Ferro ou aço', 'Ferro ou aço|Madeira|Plástico', 'O magnetismo atua sobre materiais ferromagnéticos como ferro e aço.', 'Teste mentalmente aproximando um ímã de geladeira.'],
  ['O vidro tem alta transparência, mas apresenta baixa resistência a quedas, sendo considerado:', 'Frágil', 'Frágil|Elástico|Flexível', 'Frágil é o material que quebra ou estilhaça facilmente ao cair.', 'Diferencie dureza (riscar) de fragilidade (quebrar ao cair).'],
  ['Papel vegetal e vidro fosco deixam passar parte da luz, mas não permitem ver com nitidez; eles são:', 'Translúcidos', 'Translúcidos|Opacos|Magnéticos', 'Ficam no meio-termo entre transparente e opaco.', 'A luz passa desfocada.'],
  ['Materiais flexíveis dobram sem quebrar com facilidade.', 'Verdadeiro', 'Verdadeiro|Falso', 'Tecido, couro e papel são exemplos de materiais flexíveis.', 'O contrário de flexível é rígido.'],
  ['Um material duro (difícil de riscar) nunca pode quebrar se cair no chão.', 'Falso', 'Verdadeiro|Falso', 'O vidro é duro (difícil de riscar com a unha), mas é frágil e quebra ao cair.', 'Dureza e resistência a quedas são propriedades diferentes.']
]) {
  question('p', options.startsWith('Verdadeiro') ? 1 : 0, 'Propriedades físicas', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione cada material à sua propriedade principal.', [['Vidro limpo', 'Transparente'], ['Elástico', 'Elástico'], ['Madeira', 'Opaco e isolante térmico']], 'Cada material tem características próprias.'],
  ['Relacione o teste na água ou com ímã.', [['Rolha de cortiça na água', 'Flutua'], ['Moeda de metal na água', 'Afunda'], ['Prego de ferro perto do ímã', 'É atraído']], 'Densidade e magnetismo explicam esses comportamentos.'],
  ['Relacione a propriedade ao significado.', [['Dureza', 'Resistência a ser riscado'], ['Flexibilidade', 'Capacidade de dobrar sem quebrar'], ['Condutividade térmica', 'Facilidade para transmitir calor']], 'Essas propriedades guiam o uso dos materiais.']
]) question('p', 2, 'Propriedades na prática', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe o comportamento de cada material.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Qual material é usado nas capas de chuva por ser impermeável?', 'Plástico', 'Plástico|Papel comum|Algodão fino', 'O plástico impede a passagem da água.', 'Impermeável = não deixa água entrar.'],
  ['O papel comum é produzido principalmente a partir da:', 'Celulose das árvores (madeira)', 'Celulose das árvores (madeira)|Areia derretida|Petróleo líquido', 'Fibras vegetais da madeira formam a polpa de celulose do papel.', 'Por isso reciclar papel preserva árvores.'],
  ['O vidro é fabricado principalmente a partir da:', 'Areia aquecida em altas temperaturas', 'Areia aquecida em altas temperaturas|Lã de ovelha|Folhas secas', 'A sílica da areia derrete e forma o vidro.', 'É um material muito antigo e 100% reciclável.'],
  ['Qual material é ideal para lentes de óculos por unir transparência e leveza?', 'Vidro ou acrílico transparente', 'Vidro ou acrílico transparente|Ferro fundido|Couro grosso', 'Precisamos enxergar através das lentes com nitidez.', 'A luz precisa atravessar o material.'],
  ['Qual material natural é usado para fazer camisetas leves e confortáveis?', 'Algodão', 'Algodão|Alumínio|Cimento', 'O algodão é uma fibra vegetal macia e respirável.', 'Cresce no algodoeiro.'],
  ['Por que devemos reduzir o uso de plásticos descartáveis?', 'Porque demoram centenas de anos para se decompor e poluem rios e mares', 'Porque demoram centenas de anos para se decompor e poluem rios e mares|Porque derretem na chuva fria|Porque são transparentes', 'Sacolas e copos descartáveis geram muito lixo se não forem reduzidos ou reciclados.', 'Pense no impacto ambiental do lixo plástico.'],
  ['Qual é o material das latas de refrigerante que pode ser reciclado muitas vezes sem perder qualidade?', 'Alumínio (metal)', 'Alumínio (metal)|Argila|Gesso', 'A reciclagem de alumínio economiza muita energia elétrica.', 'Lembre das latinhas na coleta seletiva amarela.'],
  ['Para construir uma ponte que suporte carros pesados, escolhemos materiais como:', 'Aço e concreto (alta resistência)', 'Aço e concreto (alta resistência)|Papelão e isopor|Vidro fino', 'Pontes exigem materiais rígidos e muito resistentes.', 'Pense na força necessária para sustentar veículos.'],
  ['O plástico é um material sintético (produzido pelo ser humano em indústrias).', 'Verdadeiro', 'Verdadeiro|Falso', 'Plásticos são fabricados industrialmente, geralmente a partir do petróleo.', 'Não nascem prontos na natureza como madeira ou algodão.'],
  ['Reutilizar um pote de vidro para guardar temperos ajuda a diminuir a produção de lixo.', 'Verdadeiro', 'Verdadeiro|Falso', 'Reutilizar dá nova função a objetos que iriam para o lixo.', 'Faz parte dos 3 Rs da sustentabilidade.'],
  ['Todos os materiais usados nas construções humanas vêm prontos da natureza sem nenhuma transformação.', 'Falso', 'Verdadeiro|Falso', 'Vidro, aço, plástico e cimento passam por transformações industriais.', 'Pense na diferença entre madeira e plástico.'],
  ['A madeira, a argila e o algodão são exemplos de materiais de origem natural.', 'Verdadeiro', 'Verdadeiro|Falso', 'São obtidos diretamente de plantas ou do solo.', 'Vêm da natureza antes de serem moldados.']
]) {
  question('u', options.startsWith('Verdadeiro') ? 1 : 0, 'Uso e origem dos materiais', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione cada objeto ao material mais adequado.', [['Janela', 'Vidro transparente'], ['Cabo de panela', 'Plástico isolante'], ['Ponte de carros', 'Aço e concreto']], 'Cada objeto exige propriedades específicas.'],
  ['Relacione os materiais à sua origem.', [['Algodão e madeira', 'Origem vegetal'], ['Lã e couro', 'Origem animal'], ['Vidro e plástico', 'Produzidos na indústria']], 'Os materiais têm origens naturais ou industriais.'],
  ['Relacione os materiais à coleta seletiva.', [['Garrafa PET', 'Lixeira vermelha (plástico)'], ['Caixa de papelão', 'Lixeira azul (papel)'], ['Lata de alumínio', 'Lixeira amarela (metal)']], 'Separar corretamente facilita a reciclagem.']
]) question('u', 2, 'Seleção de materiais', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe a função e o descarte de cada item.');

for (const [prompt, answer, options, explanation, tip] of [
  ['No Brasil, a maior parte da energia elétrica vem de:', 'Usinas hidrelétricas (força da água)', 'Usinas hidrelétricas (força da água)|Pilhas pequenas|Motores a vapor antigos', 'Grandes rios giram turbinas nas hidrelétricas para gerar eletricidade.', 'Lembre das represas e rios brasileiros.'],
  ['Qual fonte de energia utiliza a luz do Sol para gerar eletricidade?', 'Energia solar', 'Energia solar|Energia eólica|Energia fóssil', 'Painéis solares (fotovoltaicos) transformam luz solar em eletricidade.', '“Solar” vem de Sol.'],
  ['Qual fonte de energia usa a força dos ventos?', 'Energia eólica', 'Energia eólica|Energia solar|Energia nuclear', 'Os aerogeradores (cataventos gigantes) giram com o vento.', '“Eólica” refere-se ao vento.'],
  ['Materiais que permitem a passagem fácil da corrente elétrica chamam-se:', 'Condutores elétricos', 'Condutores elétricos|Isolantes elétricos|Opacos', 'Metais como cobre, ouro e alumínio são ótimos condutores.', 'Eles “conduzem” a eletricidade.'],
  ['Qual material é um ótimo condutor usado dentro dos fios elétricos?', 'Cobre', 'Cobre|Borracha|Plástico', 'O cobre conduz muito bem a corrente elétrica.', 'É o fio metálico alaranjado dentro do cabo.'],
  ['Qual material funciona como isolante elétrico, protegendo contra choques?', 'Borracha e plástico', 'Borracha e plástico|Cobre|Ferro molhado', 'Isolantes bloqueiam ou dificultam a passagem da corrente elétrica.', 'Por isso cobrimos os fios com plástico.'],
  ['Para que uma lâmpada acenda em um circuito com pilha e fios, o circuito precisa estar:', 'Fechado (sem interrupções)', 'Fechado (sem interrupções)|Aberto e cortado|Sem pilha', 'A corrente elétrica só circula quando há um caminho contínuo fechado.', 'O interruptor fecha o circuito para ligar.'],
  ['Em um chuveiro elétrico, a energia elétrica transforma-se principalmente em:', 'Calor (energia térmica)', 'Calor (energia térmica)|Som de música|Movimento de rodas', 'O chuveiro aquece a água usando resistência elétrica.', 'Sinta o resultado: água quentinha.'],
  ['Em uma lâmpada acesa, a energia elétrica transforma-se principalmente em:', 'Luz (energia luminosa)', 'Luz (energia luminosa)|Gelo|Vento', 'A função da lâmpada é iluminar o ambiente.', 'Pense no que ela produz ao ligar.'],
  ['Em um ventilador, a energia elétrica transforma-se principalmente em:', 'Movimento (energia mecânica)', 'Movimento (energia mecânica)|Calor intenso|Luz forte', 'O motor gira as pás para movimentar o ar.', 'Observe as hélices girando.'],
  ['A água com sais minerais pode conduzir eletricidade, por isso piso molhado aumenta o risco de choque.', 'Verdadeiro', 'Verdadeiro|Falso', 'Água comum da torneira conduz corrente elétrica.', 'Nunca mexa em eletricidade com o corpo molhado.'],
  ['Quando desligamos o interruptor da parede, abrimos o circuito elétrico e a lâmpada apaga.', 'Verdadeiro', 'Verdadeiro|Falso', 'Com o circuito aberto, a corrente para de passar.', 'Interruptor serve para abrir e fechar o circuito.']
]) {
  question('e', options.startsWith('Verdadeiro') ? 1 : 0, 'Eletricidade e circuitos', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione os aparelhos à principal transformação de energia.', [['Lâmpada', 'Energia luminosa (luz)'], ['Ventilador', 'Movimento'], ['Chuveiro elétrico', 'Calor']], 'A energia elétrica se transforma conforme o aparelho.'],
  ['Relacione os materiais ao comportamento elétrico.', [['Cobre e alumínio', 'Condutores elétricos'], ['Plástico e borracha', 'Isolantes elétricos'], ['Pilha', 'Fonte de energia do circuito']], 'Condutores levam a corrente e isolantes protegem.'],
  ['Relacione as fontes de energia ao seu recurso.', [['Hidrelétrica', 'Água dos rios'], ['Eólica', 'Vento'], ['Solar', 'Luz do Sol']], 'Cada usina aproveita um recurso da natureza.']
]) question('e', 2, 'Sistemas elétricos', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Observe o recurso e a função de cada elemento.');

for (const [prompt, answer, options, explanation, tip] of [
  ['Qual atitude economiza energia elétrica todos os dias?', 'Apagar as luzes ao sair dos cômodos', 'Apagar as luzes ao sair dos cômodos|Deixar o computador ligado a noite toda|Abrir a geladeira sem necessidade', 'Luzes acesas sem ninguém por perto desperdiçam energia.', 'Use luz apenas quando precisar.'],
  ['Qual tipo de lâmpada ilumina bem e consome menos energia elétrica?', 'Lâmpada de LED', 'Lâmpada de LED|Lâmpada incandescente antiga|Vela comum', 'Lâmpadas de LED são muito mais econômicas e duráveis.', 'É o padrão mais eficiente hoje.'],
  ['Qual é o maior risco de colocar objetos metálicos dentro de uma tomada?', 'Levar um choque elétrico grave', 'Levar um choque elétrico grave|Aumentar a velocidade da internet|Carregar o relógio', 'Metais são condutores e a tomada tem energia da rede elétrica.', 'Nunca insira nada além de plugues adequados.'],
  ['O que fazer ao ver um fio elétrico caído na rua após uma tempestade?', 'Manter distância e avisar adultos ou a companhia elétrica', 'Manter distância e avisar adultos ou a companhia elétrica|Pegar o fio com a mão para tirar do caminho|Jogar água no fio', 'Fios caídos podem estar energizados e causar acidentes fatais.', 'Fique longe e chame ajuda especializada.'],
  ['Por que é perigoso empinar pipas perto de postes e fios da rede elétrica?', 'Porque a linha ou a pipa pode tocar nos fios e transmitir choque elétrico', 'Porque a linha ou a pipa pode tocar nos fios e transmitir choque elétrico|Porque o vento para|Porque a pipa fica mais pesada', 'Empine pipas sempre em locais abertos e longe de fiação elétrica.', 'Procure parques e campos sem fios.'],
  ['Durante uma tempestade com muitos raios, qual cuidado é importante dentro de casa?', 'Evitar usar aparelhos ligados na tomada e manter distância de janelas metálicas', 'Evitar usar aparelhos ligados na tomada e manter distância de janelas metálicas|Tomar banho demorado no chuveiro elétrico|Ficar debaixo de uma árvore isolada na rua', 'Raios podem causar descargas na rede elétrica.', 'Desligar aparelhos protege equipamentos e pessoas.'],
  ['Onde devem ser descartadas pilhas e baterias usadas?', 'Em pontos de coleta específicos para reciclagem de pilhas', 'Em pontos de coleta específicos para reciclagem de pilhas|No lixo orgânico de restos de comida|No vaso sanitário', 'Metais tóxicos das pilhas contaminam o solo e a água se forem para o lixo comum.', 'Procure coletores próprios em escolas e mercados.'],
  ['Tomar banhos rápidos ajuda a economizar ao mesmo tempo:', 'Água e energia elétrica', 'Água e energia elétrica|Apenas papel|Apenas vidro', 'O chuveiro elétrico gasta muita energia enquanto a água corre.', 'Banhos curtos fazem bem para a conta e para o planeta.'],
  ['Abrir e fechar a geladeira muitas vezes faz o motor trabalhar mais e gastar mais energia.', 'Verdadeiro', 'Verdadeiro|Falso', 'O ar quente entra e a geladeira gasta mais eletricidade para resfriar novamente.', 'Pense no que quer pegar antes de abrir a porta.'],
  ['Não há problema em ligar vários aparelhos de alto consumo em um mesmo adaptador (“benjamim/T”) velho.', 'Falso', 'Verdadeiro|Falso', 'Sobrecarregar tomadas pode esquentar os fios e causar curtos-circuitos ou incêndios.', 'Evite sobrecarga em tomadas.'],
  ['Aproveitar a luz natural do dia abrindo janelas e cortinas reduz o gasto com iluminação.', 'Verdadeiro', 'Verdadeiro|Falso', 'A luz do Sol é gratuita e ilumina naturalmente os ambientes.', 'Deixe a luz do dia entrar!'],
  ['Fios desencapados ou quebrados devem ser consertados ou trocados por um adulto/eletricista.', 'Verdadeiro', 'Verdadeiro|Falso', 'Sem o isolamento plástico intacto, há risco de choque e curto-circuito.', 'Cuidado e manutenção evitam acidentes.']
]) {
  question('s', options.startsWith('Verdadeiro') ? 1 : 0, 'Segurança e economia', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}
for (const [prompt, pairs, explanation] of [
  ['Relacione o hábito ao seu benefício.', [['Apagar luzes vazias', 'Economia de energia elétrica'], ['Usar lâmpada LED', 'Maior eficiência com menor gasto'], ['Descartar pilhas em coletor próprio', 'Proteção do solo e da água']], 'Pequenos cuidados fazem grande diferença.'],
  ['Relacione o risco à prevenção correta.', [['Mãos molhadas', 'Secar bem antes de tocar em interruptores'], ['Pipa perto de fios', 'Brincar apenas em áreas abertas sem rede elétrica'], ['Tomada com fio solto', 'Não tocar e avisar um adulto']], 'Prevenir acidentes elétricos salva vidas.'],
  ['Relacione os aparelhos ao consumo.', [['Chuveiro elétrico', 'Alto consumo por aquecer água'], ['Geladeira', 'Fica ligada 24h (evite abrir toda hora)'], ['Lâmpada LED', 'Baixo consumo de energia']], 'Conhecer o consumo ajuda a economizar.']
]) question('s', 2, 'Consumo consciente', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Associe cada atitude ao seu efeito.');
