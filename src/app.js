'use strict';

const $ = selector => document.querySelector(selector);
const main = $('#main');
const modal = $('#modal');
const input = $('#query');
const key = 'on-it.v1';
const byId = id => topics.find(t => t.id === id);
const num = n => String(n).padStart(2,'0');
const letters = 'ABCD';
const html = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lookup = new Map(topics.flatMap(t => t.questions.map(q => [q.key,q])));
let storageOK = true;
let state;
try { state = JSON.parse(localStorage.getItem(key)); } catch { storageOK = false; }
state ||= {active: topics[0].id, saved: [], sessions: {}};
let topic = byId(state.active) || topics[0];
let view, position, toastTimer;
let filter = '', kind = 'questions', previous = '#quiz', listLimit = 25;
let showAnswers = false;
let lastSearch = {};

function session(t = topic) {
  return state.sessions[t.id] ||= {at:0, answers:{}, attempt:0};
}
function persist() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { storageOK = false; }
}
function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
}
const selected = q => session(q.topic).answers[q.key];
const statusOf = q => selected(q) == null ? '' : selected(q) === 0 ? 'right' : 'wrong';
const score = t => {
  const all = t.questions.length;
  const right = t.questions.filter(q => statusOf(q) === 'right').length;
  const wrong = t.questions.filter(q => statusOf(q) === 'wrong').length;
  return {all, right, wrong, answered:right+wrong, blank:all-right-wrong};
};
function pdfLink(t, page, label = 'PDF · Trang ' + page) {
  return `<a class="source" target="_blank" rel="noopener" href="docs/${encodeURIComponent(t.pdf)}#page=${page}">${icon('file',17)}${label}${icon('external',15)}</a>`;
}
function nav() {
  const active = ['quiz','answers','results'].includes(view) ? 'quiz' : view;
  $('#nav').innerHTML = [['quiz','quiz','Trắc nghiệm'],['learn','book','Lý thuyết'],['saved','bookmark','Đã lưu']].map(([id,ic,label]) =>
    `<a href="#${id}" ${active === id ? 'aria-current="page"' : ''}>${icon(ic)}${label}</a>`).join('');
}
function hero() {
  return `<section class="hero">
    <div class="eyebrow">${icon('layers',17)} Chủ đề ${num(topic.index+1)} / ${num(topics.length)}</div>
    <h1>${html(topic.title)}</h1>
    <div class="row">
      <button class="button choose" data-act="topics" aria-haspopup="dialog">Đổi chủ đề ${icon('down',17)}</button>
      ${pdfLink(topic,1,'Tài liệu gốc')}
    </div>
    <img class="art" src="src/art.svg" alt="">
  </section>`;
}
function modes() {
  return `<div class="toolbar"><div class="switch">
    <a href="#quiz" class="${view==='quiz'?'on':''}">${icon('pen',17)}Làm bài</a>
    <a href="#answers" class="${view==='answers'?'on':''}">${icon('eye')}Xem đáp án</a>
  </div>${view==='quiz'?`<span class="hint">${icon('keyboard',18)} <kbd>A</kbd>–<kbd>D</kbd> Chọn đáp án <kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>`:
    `<button data-act="search-topic" class="inline">${icon('search',17)} Tìm trong chủ đề</button>`}</div>`;
}
function bookmark(q) {
  const on = state.saved.includes(q.key);
  const title = on ? 'Bỏ lưu câu hỏi' : 'Lưu câu hỏi';
  return `<button class="save ${on?'filled':''}" data-act="bookmark" data-id="${q.key}"
    aria-label="${title}" title="${title}" aria-pressed="${on}">${icon('bookmark',22)}</button>`;
}
function options(q, review = false) {
  const choice = selected(q);
  const reveal = review || choice != null;
  return `<div class="options">${orderFor(q, session(q.topic).attempt).map((id,i) => {
    const flag = reveal && id===0 ? 'right' : choice===id ? 'wrong' : '';
    const tag = review ? 'div' : 'button';
    return `<${tag} class="option ${flag}" ${review ? '' : `data-act="pick" data-id="${id}" ${reveal?'disabled':''}`}>
      <span class="letter">${letters[i]}</span><span>${html(q.choices[id])}</span>
      ${flag?icon(flag==='right'?'check':'close',20):''}
    </${tag}>`;
  }).join('')}</div>`;
}
function explain(q, review=false) {
  const correct = selected(q)===0;
  return `<div class="why">
    <strong class="${review?'':correct?'positive':'negative'}">${icon('bulb',18)}
    ${review?'Giải thích':correct?'Chính xác!':'Chưa đúng · Đáp án ' + letters[orderFor(q,session().attempt).indexOf(0)]}</strong>
    <p>${html(q.why)}</p>
    <div class="row">${pdfLink(q.topic,q.page)}
    <a class="inline" href="#learn/${q.topic.id}/${q.section.index}">${icon('book',16)}Ôn lý thuyết</a></div>
  </div>`;
}
function quiz(q) {
  const i = q.index, total = topic.questions.length;
  return `<article class="panel question" id="current">
    <div class="meta"><span class="pill">Câu ${num(i+1)}</span><span class="section">${html(q.section.title)}</span>${bookmark(q)}</div>
    <h2>${html(q.prompt)}</h2>
    ${options(q)}
    <div aria-live="polite">${statusOf(q)?explain(q):''}</div>
    <div class="actions">
      <button class="button" data-act="move" data-id="-1" ${i===0?'disabled':''}>${icon('left',18)}Câu trước</button>
      <span>${i+1} / ${total}</span>
      <button class="button primary" data-act="move" data-id="1">${i+1 === total ? 'Xem kết quả' : 'Câu tiếp'}${icon('right',18)}</button>
    </div>
  </article>`;
}
function navigatorPanel() {
  const {all,answered,blank,right,wrong} = score(topic);
  return `<aside class="panel navigator">
    <h2>${icon('grid',20)}Danh sách câu hỏi</h2>
    <div class="progress-text">Tiến độ làm bài <span><b>${answered}</b> / ${all}</span></div>
    <progress value="${answered}" max="${all}"></progress>
    <div class="numbers">${topic.questions.map((q,i) => {
      const status = statusOf(q);
      return `<a href="#quiz/${topic.id}/${i}" class="${status}" ${i===position?'aria-current="step"':''}
        aria-label="Câu ${i+1}, ${status==='right'?'đúng':status?'sai':'chưa làm'}">${i+1}</a>`;
    }).join('')}</div>
    <div class="legend"><span class="right">Đúng (${right})</span><span class="wrong">Sai (${wrong})</span><span>Chưa làm (${blank})</span></div>
    <div class="actions"><button class="button" data-act="reset">${icon('reset',17)}Làm lại</button>
    <button class="button tinted" data-act="finish">${icon('flag',17)}Kết quả</button></div>
  </aside>`;
}
function results() {
  const {all,answered,right,wrong,blank} = score(topic);
  const next = topic.questions.find(q => !statusOf(q));
  return `<section class="panel summary">
    <h2>Kết quả làm bài</h2><strong>${right} / ${all} câu đúng</strong>
    <p>${answered} câu đã làm · ${wrong} câu sai · ${blank} câu chưa làm</p>
    <div class="row">
      <a class="button primary" href="#quiz/${topic.id}/${next?.index ?? session().at}">${next?'Làm tiếp':'Xem bài làm'}</a>
      <button class="button" data-act="reset">${icon('reset',16)}Làm lại</button>
    </div></section>
    ${wrong?`<h2 class="sub">Xem lại ${wrong} câu sai</h2>` + topic.questions.filter(q=>statusOf(q)==='wrong').map(q=>reviewCard(q)).join(''):''}`;
}
function reviewCard(q) {
  return `<article class="panel review" id="q-${q.index}">
    <div class="meta"><a class="pill" title="Mở trong bài" href="#quiz/${q.topic.id}/${q.index}">Câu ${num(q.index+1)}</a>
    <span class="section">${html(q.section.title)}</span>${bookmark(q)}</div>
    <h3>${html(q.prompt)}</h3>${options(q,true)}${explain(q,true)}
  </article>`;
}
function lesson(s) {
  return `<article class="panel lesson" id="s-${s.index}">
    <h2><span>${num(s.index+1)}</span>${html(s.title)}</h2>
    <div class="keywords">${html(s.keywords)}</div>
    <p>${html(s.note)}</p>
    <div class="diagram">${s.steps.map(step=>`<span>${html(step)}</span>`).join(icon('right',17))}</div>
    <p class="example"><strong>Ví dụ</strong> ${html(s.example)}</p>
    <div class="row">${pdfLink(s.topic,s.page)}<a class="inline" href="#quiz/${s.topic.id}/${s.first}">Luyện từ câu ${s.first+1}${icon('right',16)}</a></div>
  </article>`;
}
function reading(learn) {
  return `<div class="reading"><aside class="panel toc"><h2>${icon('book')}Mục lục</h2>
    ${topic.sections.map(s=>`<a href="#${view}/${topic.id}/${learn?s.index:s.first}">${num(s.index+1)} · ${html(s.title)}</a>`).join('')}
    <a class="inline" href="#quiz">${icon('left',17)}Về bài làm</a>
    </aside><div>${learn?topic.sections.map(lesson).join(''):topic.questions.map(q=>reviewCard(q)).join('')}</div></div>`;
}

function mark(text) {
  if (view!=='search' || !input.value) return html(text);
  const terms=tokens(input.value);
  return text.split(/([\p{L}\p{N}\p{M}]+(?:[.,][0-9]+)*)/gu).map((part,i) =>
    i%2 && terms.some(t=>fold(part)===t || (t.length>1 && fold(part).startsWith(t)))?
    '<mark>'+html(part)+'</mark>':html(part)).join('');
}

function hit(item) {
  const t = item.topic;
  const label = html(t.title);
  if (item.content) return `<article class="panel hit">
    <div class="meta">${label}${pdfLink(t,item.page)}</div>
    <p lang="en">${mark(item.content)}</p></article>`;
  if (item.note) return `<article class="panel hit">
    <div class="meta">${label}${pdfLink(t,item.page)}</div>
    <h3><a href="#learn/${t.id}/${item.index}">${mark(item.title)} ${icon('external',16)}</a></h3>
    <div class="keywords">${mark(item.keywords)}</div><p>${mark(item.note)}</p>
    <p>Ví dụ · ${mark(item.example)}</p>
    </article>`;
  const q=item;
  const letter=letters[orderFor(q,session(t).attempt).indexOf(0)];
  return `<article class="panel hit">
    <div class="meta"><a href="#quiz/${t.id}/${q.index}" class="pill">Câu ${num(q.index+1)}</a>
    <span>${label} · ${mark(q.section.title)}</span>${bookmark(q)}</div>
    <h3><a href="#quiz/${t.id}/${q.index}">${mark(q.prompt)}</a></h3>
    <details ${showAnswers?'open':''}><summary>${icon('eye',17)} <span>Xem đáp án</span><span>Ẩn đáp án</span> ${icon('down',14)}</summary>
    <div class="answer-line">${letter}. ${mark(q.choices[0])}</div><p>${mark(q.why)}</p>
    ${pdfLink(t,q.page)}</details>
    <a class="inline do" href="#quiz/${t.id}/${q.index}">Làm câu này ${icon('right',16)}</a>
  </article>`;
}
function list() {
  const saved = view==='saved';
  const tabs = {questions:'Câu hỏi',theory:'Lý thuyết',pdf:'Trang PDF'};
  const data = saved ? {items:state.saved.map(k => lookup.get(k)).filter(q=>q && (!filter || q.topic.id===filter))} :
    Object.fromEntries(Object.keys(tabs).map(k=> [k, search(k,input.value,filter)]));
  const {items,approximate} = saved ? data : data[kind];
  const none = saved && !state.saved.length;
  return `<section class="list">
    <div class="list-head"><h1>${saved?'Câu hỏi đã lưu':'Tìm kiếm'}</h1>
    <select id="filter" aria-label="Lọc theo chủ đề">
      <option value="">Tất cả chủ đề</option>
      ${topics.map(t=>`<option value="${t.id}" ${filter===t.id?'selected':''}>${num(t.index+1)} · ${html(t.title)}</option>`).join('')}
    </select></div>
    ${saved?'':`<div class="categories">${Object.entries(tabs).map(([id,title])=>
      `<button class="${id===kind?'on':''}" data-act="kind" data-id="${id}">${title} <b>${data[id].items.length}</b></button>`).join('')}
      <button data-act="back" class="inline">${icon('close',17)} Đóng</button></div>
      ${kind==='pdf'?'<p>Tra phần chữ trích xuất được từ slide. Mở trang PDF để xem hình và công thức gốc.</p>':
        !input.value?'<p>Gõ từ khóa có dấu hoặc không dấu, thuật ngữ tiếng Anh hoặc số câu (ví dụ “câu 12”).</p>':''}
      ${approximate?'<p>Không khớp chính xác. Đang hiển thị kết quả gần đúng.</p>':''}`}
    ${items.length && (saved||kind==='questions')?`<label class="reveal"><input type="checkbox" id="reveal" ${showAnswers?'checked':''}> Hiện tất cả đáp án</label>`:''}
    ${items.length?items.slice(0,listLimit).map(hit).join(''):`
      <div class="panel empty">${icon(saved?'bookmark':'search',32)}
      <h2>${none?'Chưa có câu hỏi đã lưu':'Không có kết quả'}</h2>
      <p>${none?'Nhấn biểu tượng đánh dấu ở mỗi câu hỏi để xem lại tại đây.':'Thử chọn chủ đề khác hoặc rút ngắn từ khóa.'}</p>
      ${none?'<a class="button primary" href="#quiz">Vào làm bài</a>':'<button class="button" data-act="clear">Xóa bộ lọc</button>'}</div>`}
    ${items.length>listLimit?`<button class="button more" data-act="more">Xem thêm (${items.length-listLimit}) ${icon('down',16)}</button>`:''}
  </section>`;
}
function render() {
  nav();
  if (view==='search') lastSearch={query:input.value,filter,kind,listLimit};
  const quizMode = view === 'quiz';
  const notice = storageOK ? '' : '<p class="warning">Trình duyệt chặn lưu cục bộ. Tiến độ chỉ giữ trong lần mở này.</p>';
  if (view==='saved'||view==='search') main.innerHTML = notice+list();
  else main.innerHTML = notice+hero()+(quizMode || view==='answers' ? modes() : '')+
    (quizMode ? `<div class="workspace">${quiz(topic.questions[position])}${navigatorPanel()}</div>`
      : view==='results'?results():reading(view==='learn'));
}
function follow() {
  const [next,id,num] = location.hash.slice(1).split('/');
  const oldView = view;
  if (next!==view) {
    listLimit=25;
    if (next==='saved') filter='';
    if (next!=='search') input.value='';
    else if (lastSearch.query!=null) {
      input.value=lastSearch.query;
      ({filter,kind,listLimit}=lastSearch);
    }
  }
  view = ['quiz','learn','answers','saved','search','results'].includes(next)?next:'quiz';
  if (byId(id)) topic=byId(id);
  state.active=topic.id;
  if (view==='quiz' && topic.questions[num]) session().at=Number(num);
  position=topic.questions[session().at]?session().at:0;
  persist();
  render();
  const anchor = view==='learn'?'s-':view==='answers'?'q-':null;
  if (anchor && num!=null) document.getElementById(anchor+num)?.scrollIntoView();
  else if (view==='quiz' && num!=null && (innerWidth<900 || oldView==='quiz' && scrollY>70))
    $('#current').scrollIntoView();
  else window.scrollTo(0,0);
}
function go(route) {
  if (route===location.hash) follow();
  else location.hash=route;
}
function showDialog(title, body) {
  modal.innerHTML=`<div class="modal-head"><h2 id="modal-title">${title}</h2>
    <button class="save" data-act="dismiss" aria-label="Đóng">${icon('close',22)}</button></div>${body}`;
  modal.showModal();
}
function chooseTopic() {
  showDialog('Chọn chủ đề',topics.map(t=>{
    const {answered,all}=score(t);
    return `<button data-act="topic" data-id="${t.id}" class="topic ${t===topic?'on':''}">
      <span>${num(t.index+1)}</span><span>${html(t.title)}<small>Đã làm ${answered} / ${all} câu</small></span>
      ${t===topic?icon('check'):''}</button>`;
  }).join(''));
}
function pick(id) {
  const q=topic.questions[position];
  if (selected(q)!=null) return;
  session().answers[q.key] = Number(id);
  persist();
  render();
  if ($('.why').getBoundingClientRect().bottom>innerHeight)
    $('.question .actions').scrollIntoView({block:'nearest'});
}
function move(delta) {
  const n = position + Number(delta);
  if (n<0) return;
  go(n>=topic.questions.length?'#results':'#quiz/'+topic.id+'/'+n);
}
function enterSearch(scope='') {
  if (view==='search') return;
  previous=location.hash||'#quiz';
  lastSearch={};
  kind='questions';
  filter=scope;
  go('#search');
}
function toggleBookmark(button,id) {
  const index=state.saved.indexOf(id);
  if (index<0) state.saved.unshift(id);
  else state.saved.splice(index,1);
  persist();
  if (view==='saved') render();
  else button.outerHTML=bookmark(lookup.get(id));
  notify(index<0?'Đã lưu câu hỏi':'Đã bỏ lưu');
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-act]');
  if (!button) return;
  const {act,id}=button.dataset;
  switch(act) {
    case 'topics': chooseTopic(); break;
    case 'dismiss': modal.close(); break;
    case 'topic':
      modal.close();
      go('#'+(view==='results'?'quiz':view)+'/'+id);
      break;
    case 'pick': pick(id); break;
    case 'move': move(id); break;
    case 'bookmark': toggleBookmark(button,id); break;
    case 'finish': go('#results'); break;
    case 'reset':
      showDialog('Làm lại chủ đề này?',`<p>Xóa bài làm của “${html(topic.title)}” và đảo thứ tự đáp án. Các câu đã lưu và chủ đề khác vẫn được giữ.</p>
        <div class="row"><button class="button" data-act="dismiss">Hủy</button><button class="button primary" data-act="restart">Làm lại</button></div>`);
      break;
    case 'restart':
      Object.assign(session(),{answers:{}, at:0, attempt:session().attempt+1});
      persist(); modal.close(); go('#quiz/'+topic.id+'/0'); break;
    case 'kind': kind=id; listLimit=25; render(); break;
    case 'search-topic': enterSearch(topic.id); input.focus(); break;
    case 'back': input.blur(); go(previous); break;
    case 'more': {
      const visible = [...main.querySelectorAll('.hit details')].map(el=>el.open);
      listLimit+=25; render();
      main.querySelectorAll('.hit details').forEach((el,i)=>{ el.open=visible[i] ?? showAnswers; });
      break;
    }
    case 'clear': filter=''; input.value=''; render(); break;
  }
});
modal.addEventListener('click',event=>{
  if(event.target===modal && !modal.matches(':hover')) modal.close();
});
main.addEventListener('change',event=>{
  if(event.target.id==='filter') {filter=event.target.value; listLimit=25; render();}
  if(event.target.id==='reveal') {
    showAnswers=event.target.checked;
    main.querySelectorAll('details').forEach(el=>{ el.open=showAnswers; });
  }
});
input.addEventListener('click',()=>enterSearch());
input.addEventListener('input',()=>{
  if(view!=='search') enterSearch();
  else {listLimit=25; render(); window.scrollTo(0,0);}
});
document.addEventListener('keydown',event=>{
  if (modal.open || event.isComposing || event.altKey) return;
  if (event.key==='Escape' && view==='search') {
    event.preventDefault(); input.blur(); go(previous); return;
  }
  if (event.target.matches?.('input,select,textarea')) return;
  if (event.key==='/' || ((event.ctrlKey || event.metaKey) && event.key==='k')) {
    event.preventDefault(); enterSearch(); input.focus(); input.select(); return;
  }
  if (view!=='quiz' || event.ctrlKey || event.metaKey || event.repeat) return;
  const letter=letters.indexOf(event.key.toUpperCase());
  if (letter>=0) pick(orderFor(topic.questions[position],session().attempt)[letter]);
  if (event.key==='ArrowRight') move(1);
  if (event.key==='ArrowLeft') move(-1);
});
$('#search [data-icon]').innerHTML=icon('search');
window.addEventListener('hashchange',follow);
history.scrollRestoration='manual';
follow();
