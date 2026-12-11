'use strict';

const main = document.querySelector('#main');
const key = 'missao-ciencias:progresso:1';
const topics = Object.keys(TOPICS);
const byId = new Map(QUESTIONS.map(q => [q.id, q]));
const target = 8;
const modeNames = { praticar: 'Praticar', revisar: 'Revisar erros', desafio: 'Desafio misto', simulado: 'Simulado da prova' };

const SVG_PATHS = {
  p: '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
  u: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  e: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  s: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  praticar: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  revisar: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  desafio: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
  simulado: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  lesson: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  lock: '<circle cx="12" cy="12" r="9"/>',
  printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>'
};

function svgIcon(name, className = 'icon-svg') {
  return '<svg class="' + className + '" viewBox="0 0 24 24" aria-hidden="true">' + (SVG_PATHS[name] || '') + '</svg>';
}
function renderStars(count, max = 3) {
  return '<span class="stars" aria-label="' + count + ' de ' + max + ' estrelas">'
    + Array.from({ length: max }, (_, i) => svgIcon('star', 'star-icon' + (i < count ? ' filled' : ''))).join('') + '</span>';
}

const defaults = { attempts: [], lessons: {}, history: [], sound: false, round: null };
let data;
try {
  const raw = JSON.parse(localStorage.getItem(key) || '{}');
  data = {
    attempts: Array.isArray(raw.attempts) ? raw.attempts : [],
    lessons: raw.lessons && typeof raw.lessons === 'object' ? raw.lessons : {},
    history: Array.isArray(raw.history) ? raw.history : [],
    sound: Boolean(raw.sound),
    round: raw.round && Array.isArray(raw.round.items) && raw.round.items.every(item => byId.has(item.id)) ? raw.round : null
  };
} catch { data = { ...defaults }; }

let draft; let spoken = ''; let storageWarning = false; let soundContext;
function save() { try { localStorage.setItem(key, JSON.stringify(data)); } catch { storageWarning = true; } updateHeader(); }
function stats(attempts) { const hits = attempts.filter(a => a.ok).length; return { count: attempts.length, hits, errors: attempts.length - hits, rate: attempts.length ? Math.round(100 * hits / attempts.length) : 0 }; }
function streaks() { let current = 0, best = 0; for (const { ok } of data.attempts) { current = ok ? current + 1 : 0; best = Math.max(best, current); } return { current, best }; }
function topicStatus(topic) {
  const attempts = data.attempts.filter(a => byId.get(a.id)?.topic === topic);
  const lessons = data.lessons[topic]?.length || 0;
  const correct = new Set(attempts.filter(a => a.ok).map(a => a.id)).size;
  const stars = Number(lessons === LESSONS[topic].length) + Number(correct >= target) + Number(correct >= 14);
  return { ...stats(attempts), lessons, correct, stars };
}
function pending() { const errors = new Map(); for (const { id, ok } of data.attempts) { if (ok) errors.delete(id); else errors.set(id, (errors.get(id) || 0) + 1); } return errors; }
function shuffle(values) { const s = [...values]; for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; } return s; }
function matchQuestions(count) { const pools = shuffle(topics).map(t => shuffle(QUESTIONS.filter(q => q.topic === t))); return shuffle(Array.from({ length: count }, (_, i) => pools[i % pools.length].pop()).filter(Boolean)); }
function escape(v) { return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function button(label, action, extra = '', kind = '') { return '<button type="button" class="btn ' + kind + '" data-action="' + action + '" ' + extra + '>' + label + '</button>'; }
function link(label, to, kind = '') { return '<a class="btn ' + kind + '" href="#' + to + '">' + label + '</a>'; }
function progress(value, max, label) { return '<progress value="' + value + '" max="' + max + '" aria-label="' + label + '"></progress>'; }
function moduleTile(topic) {
  const status = topicStatus(topic); const total = LESSONS[topic].length; const pct = Math.round((status.lessons / total) * 100);
  return '<a class="tile" href="#modulo/' + topic + '"><div class="tile-top"><span class="tile-icon">' + svgIcon(topic) + '</span>' + renderStars(status.stars) + '</div><h3>' + TOPICS[topic] + '</h3><div class="tile-meta"><div class="mini-progress" aria-hidden="true"><span style="width:' + pct + '%"></span></div><div class="tile-meta-row"><span>' + status.lessons + '/' + total + '</span></div></div></a>';
}
function missionTile(title, iconName, to, badge = '') {
  return '<a class="tile" href="#' + to + '"><div class="tile-top"><span class="tile-icon">' + svgIcon(iconName) + '</span>' + (badge ? '<span class="tile-badge">' + badge + '</span>' : '') + '</div><h3>' + title + '</h3></a>';
}
function updateHeader() { const xp = stats(data.attempts).hits * 10; document.querySelector('#xp').innerHTML = svgIcon('star', 'icon-svg') + '<span>' + xp + ' XP</span>'; }
function go(r) { if (location.hash === '#' + r) render(); else location.hash = r; }
function route() { return (location.hash.slice(1) || 'inicio').split('/'); }

function home() {
  const pendingCount = pending().size;
  return '<p><a class="btn" href="../">Todas as matérias</a></p>'
    + '<section class="hero"><div><p class="kicker">Ciências</p><h1>Missão Ciências</h1><p>Oi, eu sou a Lumi! Escolha sua próxima missão.</p></div><img src="./assets/lumi.svg" alt="Lumi, um livro sorridente com uma estrela" width="192" height="192"></section>'
    + (data.round && !data.round.done ? '<div class="card row between"><strong>Você tem uma missão aberta</strong>' + link('Continuar', 'rodada', 'primary') + '</div>' : '')
    + '<h2 class="heading">Trilha de aprendizagem</h2><div class="grid">' + topics.map(moduleTile).join('') + '</div>'
    + '<h2 class="heading">Missões de treino</h2><div class="grid">'
    + missionTile('Praticar', 'praticar', 'praticar')
    + missionTile('Revisar erros', 'revisar', 'revisar', pendingCount ? String(pendingCount) : '')
    + missionTile('Desafio misto', 'desafio', 'desafio')
    + missionTile('Simulado da prova', 'simulado', 'simulado')
    + '</div><div class="card row between sound-row"><strong>Efeitos sonoros</strong>' + button(data.sound ? 'Som ativado' : 'Som desativado', 'sound', 'aria-pressed="' + data.sound + '"') + '</div>';
}
function moduleView(topic) {
  return '<p>' + link('Voltar às missões', 'inicio') + '</p><h1 class="row">' + svgIcon(topic) + '<span>' + TOPICS[topic] + '</span></h1><p class="muted">Cinco aulas curtas para dominar o assunto.</p><div class="grid">'
    + LESSONS[topic].map(([title], i) => {
      const done = data.lessons[topic]?.includes(i);
      return '<a class="tile" href="#aula/' + topic + '/' + i + '"><div class="tile-top"><span class="tile-icon">' + svgIcon(done ? 'check' : 'lesson') + '</span>' + (done ? '<span class="tile-badge done">Concluída</span>' : '<span class="tile-meta-row">Aula ' + (i + 1) + '</span>') + '</div><h3>' + title + '</h3></a>';
    }).join('') + '</div>' + link('Praticar ' + TOPICS[topic].toLowerCase(), 'praticar/' + topic, 'primary');
}
function listenButton() { return 'speechSynthesis' in window ? button(svgIcon('volume') + '<span>Ouvir</span>', 'listen') : ''; }
function lessonView(topic, index) {
  const [title, lesson, example, tip, prompt, answers] = LESSONS[topic][index];
  spoken = [title, lesson, example, prompt].join('. ');
  return '<p>' + link('Voltar ao módulo', 'modulo/' + topic) + '</p><section class="card"><p class="kicker">' + TOPICS[topic] + ' · Aula ' + (index + 1) + ' de ' + LESSONS[topic].length + '</p><h1>' + title + '</h1><div class="row between"><img src="./assets/lumi.svg" width="56" height="56" alt="" class="lumi">' + listenButton() + '</div><p>' + lesson + '</p><p class="example"><strong>Exemplo</strong><br>' + example + '</p><p><strong>Dica da Lumi</strong><br>' + tip + '</p></section><section class="card"><h2>Agora é sua vez</h2><p>' + prompt + '</p><div class="options">' + shuffle(answers).map(answer => '<button type="button" class="option" data-action="lesson-answer" data-answer="' + escape(answer) + '">' + escape(answer) + '</button>').join('') + '</div><div id="feedback" class="feedback" role="status"></div><div id="lesson-next" class="row"></div></section>';
}
function config(mode, topic) {
  if (mode === 'revisar') return '<p>' + link('Voltar às missões', 'inicio') + '</p><h1>Revisar erros</h1><section class="card"><h2>' + (pending().size ? pending().size + ' questões para tentar de novo' : 'Sua revisão está em dia!') + '</h2><p>As questões que você errar aparecem aqui. Um acerto tira a questão da lista.</p>' + (pending().size ? button('Começar revisão', 'start', 'data-mode="revisar"', 'primary') : link('Praticar agora', 'praticar', 'primary')) + '</section>';
  const practice = mode === 'praticar'; const sizes = practice || mode === 'desafio' ? [5, 10, 15] : [10, 15, 20];
  return '<p>' + link('Voltar às missões', 'inicio') + '</p><h1>' + modeNames[mode] + '</h1><section class="card">' + (mode === 'simulado' ? '<p>Questões equilibradas entre todos os assuntos. A nota e a correção aparecem no final.</p>' : '<p>Confira a explicação logo depois de cada resposta.</p>') + '<div class="fields">' + (practice ? '<label>Assunto<select id="topic">' + topics.map(t => '<option value="' + t + '"' + (t === topic ? ' selected' : '') + '>' + TOPICS[t] + '</option>').join('') + '</select></label><label>Nível<select id="level"><option value="all">Todos os níveis</option>' + LEVELS.map((l, i) => '<option value="' + i + '">' + l + '</option>').join('') + '</select></label>' : '') + '<label>Número de questões<select id="count">' + sizes.map(s => '<option>' + s + '</option>').join('') + '</select></label></div>' + button('Começar missão', 'start', 'data-mode="' + mode + '"', 'primary') + '</section>';
}
function start(mode, settings) {
  const { topic, level, count } = settings;
  let questions;
  if (mode === 'praticar') questions = shuffle(QUESTIONS.filter(q => q.topic === topic && (level === 'all' || q.level === Number(level)))).slice(0, count);
  else if (mode === 'revisar') questions = shuffle([...pending().keys()].map(id => byId.get(id)).filter(Boolean));
  else questions = matchQuestions(count);
  if (!questions.length) { go('revisar'); return; }
  data.round = { mode, settings, items: questions.map(q => ({ id: q.id, choices: shuffle(q.choices), pairs: q.type === 'match' ? shuffle(q.answer.map((_, i) => i)) : [] })), answers: [], position: 0, done: false };
  if (data.sound) setupAudio(); save(); go('rodada');
}
function formatAnswer(q, value) { return q.type === 'match' ? value.map(p => p.join(' → ')).join(' · ') : Array.isArray(value) ? value.join(' ') : value; }
function explanation(q, attempt) {
  return '<div class="feedback-title">' + svgIcon(attempt.ok ? 'check' : 'revisar') + '<span>' + (attempt.ok ? 'Muito bem!' : 'Vamos aprender com essa!') + '</span></div><p>' + (attempt.ok ? '+10 XP. ' : 'Resposta correta: ' + escape(formatAnswer(q, q.answer)) + '. ') + escape(q.explanation) + '</p>' + (!attempt.ok ? '<p><strong>' + (attempt.repeats > 1 ? 'Outra forma de pensar' : 'Dica da Lumi') + '</strong><br>' + escape(q.tip) + '</p>' : '');
}
function roundView() {
  const round = data.round; if (!round) return '<h1>Escolha uma missão</h1>' + link('Ver missões', 'inicio', 'primary'); if (round.done) return results(round);
  const item = round.items[round.position]; const q = byId.get(item.id); const attempt = round.answers[round.position]; const exam = round.mode === 'simulado';
  const format = { words: 'Selecione a resposta', choice: 'Múltipla escolha', bool: 'Verdadeiro ou falso', match: 'Relacione as colunas', order: 'Organize os itens', blank: 'Complete a frase' };
  spoken = q.prompt;
  return '<p>' + link('Voltar às missões', 'inicio') + '</p><p class="kicker">' + modeNames[round.mode] + ' · Questão ' + (round.position + 1) + ' de ' + round.items.length + '</p>' + progress(round.answers.length, round.items.length, 'Questões respondidas') + '<section class="card"><div class="row between"><p class="pill">' + TOPICS[q.topic] + ' · ' + LEVELS[q.level] + '</p>' + listenButton() + '</div><p class="muted">' + format[q.type] + ' · ' + q.sub + '</p><h1 class="prompt">' + escape(q.prompt) + '</h1><div id="answer-area">' + answerArea(q, item, attempt) + '</div><div id="feedback" role="status" class="feedback ' + (attempt?.ok ? 'good' : 'retry') + '">' + (attempt && !exam ? explanation(q, attempt) : '') + '</div><div class="row">' + (attempt ? button(round.position + 1 === round.items.length ? 'Ver resultado' : 'Próxima questão', 'next', '', 'primary') : button(exam ? 'Registrar resposta' : 'Conferir', 'submit', 'id="submit" disabled', 'primary')) + '</div></section>';
}
function answerArea(q, item, attempt) {
  if (attempt) return '<p class="example"><strong>Sua resposta</strong><br>' + escape(formatAnswer(q, attempt.value)) + '</p>';
  if (q.type === 'match') return '<div class="fields">' + item.pairs.map(index => '<label>' + escape(q.answer[index][0]) + '<select data-pair="' + index + '"><option value="">Escolha uma opção</option>' + item.choices.map(c => '<option' + (draft[index] === c ? ' selected' : '') + '>' + escape(c) + '</option>').join('') + '</select></label>').join('') + '</div>';
  return '<div class="options">' + item.choices.map(c => '<button type="button" class="option" data-action="pick" data-answer="' + escape(c) + '" aria-pressed="' + (draft === c) + '">' + escape(c) + '</button>').join('') + '</div>';
}
function resultStats(s) { return '<div class="stats">' + [['Exercícios', s.count], ['Acertos', s.hits], ['Erros', s.errors], ['Taxa de acerto', s.rate + '%']].map(([l, n]) => '<div class="stat"><strong>' + n + '</strong>' + l + '</div>').join('') + '</div>'; }
function grade(hits, count) { return (hits * 10 / count).toFixed(1).replace('.', ','); }
function results(round) {
  const scores = stats(round.answers); const exam = round.mode === 'simulado'; const review = topics.filter(t => round.answers.some(a => byId.get(a.id).topic === t && !a.ok));
  return '<section class="hero celebrate"><div><p class="kicker">' + modeNames[round.mode] + '</p><h1>Missão concluída!</h1><p>Você ganhou ' + scores.hits * 10 + ' XP' + (exam ? ' · Nota ' + grade(scores.hits, scores.count) + ' de 10' : '') + '.</p></div><img src="./assets/lumi.svg" alt="" width="192" height="192"></section>' + resultStats(scores) + '<section class="card"><h2>Por assunto</h2>' + topics.map(t => { const s = stats(round.answers.filter(a => byId.get(a.id).topic === t)); return s.count ? '<p><strong>' + TOPICS[t] + '</strong> · ' + s.hits + ' de ' + s.count + ' acertos</p>' : ''; }).join('') + '<p>' + (review.length ? '<strong>Vale revisar</strong> · ' + review.map(t => TOPICS[t]).join(', ') : 'Você acertou todas nesta rodada!') + '</p></section><section class="card"><h2>Veja suas respostas</h2>' + round.answers.map((a, i) => { const q = byId.get(a.id); return '<details><summary>' + svgIcon(a.ok ? 'check' : 'revisar') + '<span>' + (a.ok ? 'Acerto' : 'Para revisar') + ' · Questão ' + (i + 1) + ' · ' + TOPICS[q.topic] + '</span></summary><p class="prompt">' + escape(q.prompt) + '</p><p><strong>Sua resposta</strong> · ' + escape(formatAnswer(q, a.value)) + '</p><div class="feedback ' + (a.ok ? 'good' : 'retry') + '">' + explanation(q, a) + '</div></details>'; }).join('') + '</section><div class="row">' + (round.mode !== 'revisar' ? button(exam ? 'Refazer simulado' : 'Jogar de novo', 'restart', '', 'primary') : link('Ver minha revisão', 'revisar', 'primary')) + link('Meu Progresso', 'progresso') + '</div>';
}
function progressView() {
  const all = stats(data.attempts); const statuses = Object.fromEntries(topics.map(t => [t, topicStatus(t)])); const { current, best } = streaks(); const xp = all.hits * 10;
  const badges = [['Cientista dos Materiais', statuses.p.stars >= 2], ['Mestre do Cotidiano', statuses.u.stars >= 2], ['Explorador Elétrico', statuses.e.stars >= 2], ['Guardião Seguro', statuses.s.stars >= 2], ['Cinco Acertos Seguidos', best >= 5], ['Dez Acertos Seguidos', best >= 10], ['Campeão das Ciências', topics.every(t => statuses[t].stars === 3)]];
  const difficulty = [...topics].filter(t => statuses[t].errors).sort((a, b) => statuses[a].rate - statuses[b].rate || statuses[b].errors - statuses[a].errors)[0];
  const next = difficulty || [...topics].sort((a, b) => statuses[a].stars - statuses[b].stars || statuses[a].correct - statuses[b].correct)[0];
  return '<h1>Meu Progresso</h1>' + resultStats(all) + '<section class="card"><h2>Nível ' + (1 + Math.floor(xp / 100)) + ' · ' + xp + ' XP</h2>' + progress(xp % 100, 100, 'XP no nível atual') + '<p class="muted">Faltam ' + (100 - xp % 100) + ' XP para o próximo nível · Sequência atual: ' + current + ' · Recorde: ' + best + '</p></section><section class="card"><h2>Metas por assunto</h2><p class="muted">Ganhe estrelas ao concluir as cinco aulas, acertar 8 questões diferentes e acertar 14 questões diferentes.</p>' + topics.map(t => { const s = statuses[t]; return '<div class="topic-goal"><div class="row between"><h3 class="row">' + svgIcon(t) + '<span>' + TOPICS[t] + '</span></h3>' + renderStars(s.stars) + '</div><p class="muted">' + s.lessons + '/' + LESSONS[t].length + ' aulas · ' + s.correct + ' questões diferentes acertadas · ' + (s.count ? s.rate + '% de aproveitamento' : 'Sem tentativas') + '</p>' + progress(Math.min(14, s.correct), 14, 'Meta de questões de ' + TOPICS[t]) + '</div>'; }).join('') + '<p><strong>Assunto com maior dificuldade:</strong> ' + (difficulty ? TOPICS[difficulty] : 'Sem erros registrados') + '</p><p><strong>Próximo estudo sugerido:</strong> ' + TOPICS[next] + '</p><div class="no-print">' + link('Estudar ' + TOPICS[next].toLowerCase(), 'modulo/' + next) + '</div></section><section class="card"><h2>Medalhas</h2><ul class="badge-list">' + badges.map(([name, earned]) => '<li class="badge-item ' + (earned ? 'earned' : 'locked') + '">' + svgIcon(earned ? 'award' : 'lock') + '<span>' + name + '</span></li>').join('') + '</ul></section><section class="card"><h2>Histórico de simulados</h2>' + (data.history.length ? '<ul class="history-list">' + [...data.history].reverse().map(h => '<li>' + new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(h.date)) + ' · Nota ' + grade(h.hits, h.count) + ' · ' + h.hits + ' de ' + h.count + ' acertos</li>').join('') + '</ul>' : '<p class="muted">Seu primeiro simulado vai aparecer aqui.</p>') + '</section>' + button(svgIcon('printer') + '<span>Imprimir ou salvar PDF</span>', 'print', '', 'primary');
}
function render(moveFocus = true) {
  const [view, topic, rawIndex] = route(); const index = Number(rawIndex); const item = data.round?.items[data.round.position]; const q = item && byId.get(item.id);
  draft = q?.type === 'match' ? {} : ''; spoken = ''; updateHeader();
  document.querySelectorAll('.dock a').forEach(a => { if (a.hash === '#' + view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  let html;
  if (view === 'modulo' && topics.includes(topic)) html = moduleView(topic);
  else if (view === 'aula' && topics.includes(topic) && LESSONS[topic][index]) html = lessonView(topic, index);
  else if (Object.hasOwn(modeNames, view)) html = config(view, topic);
  else if (view === 'rodada') html = roundView();
  else if (view === 'progresso') html = progressView();
  else html = home();
  main.innerHTML = (storageWarning ? '<p role="alert" class="feedback retry">O navegador bloqueou o salvamento.</p>' : '') + html;
  if (moveFocus) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
function ready() { const r = data.round; const q = byId.get(r.items[r.position].id); if (q.type === 'match') return q.answer.every((_, i) => draft[i]) && new Set(Object.values(draft)).size === q.answer.length; return Boolean(draft); }
function setupAudio() { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { soundContext ||= new A(); soundContext.resume().catch(() => {}); } catch {} }
function play(ok) {
  if (!data.sound) return; setupAudio(); if (!soundContext || soundContext.state !== 'running') return;
  const now = soundContext.currentTime;
  (ok ? [523, 659, 784] : [392, 330]).forEach((hz, i) => {
    const t = soundContext.createOscillator(); const g = soundContext.createGain(); const s = now + i * .075;
    t.frequency.value = hz; t.connect(g).connect(soundContext.destination); g.gain.setValueAtTime(.08, s); g.gain.exponentialRampToValueAtTime(.001, s + .14); t.start(s); t.stop(s + .15);
  });
}
function submitAnswer() {
  const round = data.round; if (round.answers[round.position] || !ready()) return;
  const q = byId.get(round.items[round.position].id);
  const value = q.type === 'match' ? q.answer.map(([label], i) => [label, draft[i]]) : draft;
  const ok = JSON.stringify(value) === JSON.stringify(q.answer);
  round.answers.push({ id: q.id, ok, value, repeats: ok ? 0 : (pending().get(q.id) || 0) + 1 });
  if (round.mode !== 'simulado') { data.attempts.push({ id: q.id, ok }); play(ok); }
  save(); render(false);
  const fb = document.querySelector('#feedback');
  if (round.mode !== 'simulado') { fb.tabIndex = -1; fb.focus(); } else document.querySelector('[data-action="next"]').focus();
}
function nextQuestion() {
  const round = data.round; if (!round.answers[round.position] || round.done) return;
  if (round.position + 1 < round.items.length) round.position++;
  else { round.done = true; if (round.mode === 'simulado') { const t = stats(round.answers); data.attempts.push(...round.answers.map(({ id, ok }) => ({ id, ok }))); data.history.push({ date: new Date().toISOString(), hits: t.hits, count: t.count }); } play(true); }
  save(); render();
}
function lessonAnswer(control) {
  const [, topic, rawIndex] = route(); const index = Number(rawIndex); const lesson = LESSONS[topic][index]; const ok = control.dataset.answer === lesson[5][0];
  const fb = document.querySelector('#feedback'); fb.className = 'feedback ' + (ok ? 'good' : 'retry');
  fb.innerHTML = '<div class="feedback-title">' + svgIcon(ok ? 'check' : 'revisar') + '<span>' + (ok ? 'Isso mesmo!' : 'Tente de novo.') + '</span></div><p>' + escape(ok ? lesson[2] : lesson[3]) + '</p>';
  play(ok); if (!ok) return;
  data.lessons[topic] ||= []; if (!data.lessons[topic].includes(index)) data.lessons[topic].push(index); save();
  document.querySelectorAll('[data-action="lesson-answer"]').forEach(el => { el.disabled = true; });
  document.querySelector('#lesson-next').innerHTML = index + 1 < LESSONS[topic].length ? link('Próxima aula', 'aula/' + topic + '/' + (index + 1), 'primary') : link('Praticar agora', 'praticar/' + topic, 'primary');
  document.querySelector('#lesson-next a').focus();
}
main.addEventListener('change', e => { const i = e.target.dataset.pair; if (i === undefined) return; draft[i] = e.target.value; document.querySelector('#submit').disabled = !ready(); });
main.addEventListener('click', e => {
  const c = e.target.closest('button[data-action]'); if (!c) return; const { action, answer, mode } = c.dataset;
  if (action === 'start') start(mode, { topic: document.querySelector('#topic')?.value, level: document.querySelector('#level')?.value, count: Number(document.querySelector('#count')?.value) });
  else if (action === 'restart') start(data.round.mode, data.round.settings);
  else if (action === 'pick') { draft = answer; main.querySelectorAll('.option').forEach(el => el.setAttribute('aria-pressed', String(el === c))); document.querySelector('#submit').disabled = false; }
  else if (action === 'submit') submitAnswer();
  else if (action === 'next') nextQuestion();
  else if (action === 'lesson-answer') lessonAnswer(c);
  else if (action === 'print') window.print();
  else if (action === 'sound') { data.sound = !data.sound; play(true); save(); render(false); main.querySelector('[data-action="sound"]').focus(); }
  else if (action === 'listen') { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(spoken); u.lang = 'pt-BR'; u.rate = .9; window.speechSynthesis.speak(u); }
});
window.addEventListener('hashchange', () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); render(); });
render(false);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(() => {});
