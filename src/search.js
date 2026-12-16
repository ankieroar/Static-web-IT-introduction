// Index in memory once. Keep primary fields separate to prioritize the question
// over distractors, related terminology and topic names.
function fold(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/đ/g,'d').replace(/−/g,'-').replace(/(\d),(\d)/g,'$1.$2');
}

function tokens(value) {
  return fold(value).match(/[\p{L}\p{N}]+(?:\.[\p{N}]+)*/gu) || [];
}

function record(item, ...fields) {
  const groups = fields.map(field => tokens(field).join(' '));
  return {item, groups, words: groups.join(' ').split(' ')};
}

const searchIndex = {
  questions: topics.flatMap(t => t.questions.map(q => record(q, q.prompt,
    q.choices[0], q.why, q.choices.slice(1).join(' '), q.section.title + ' ' + q.section.keywords, t.title))),
  theory: topics.flatMap(t => t.sections.map(s => record(s, s.title, s.keywords,
    s.note, s.example, s.steps.join(' '), t.title))),
  pdf: topics.flatMap(t => (pages[t.pdf] || []).flatMap((content,i) => content ?
    [record({topic:t, content, page:i+1}, content, t.title)] : []))
};

// A single missing, extra, or mistyped character. Only used when literal search
// fails, so typos won't dilute precise answers for short acronyms like RAM.
function near(a, b) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) [a,b] = [b,a];
  let i=0;
  while (i<a.length && a[i]===b[i]) i++;
  if (a.length !== b.length) return a.slice(i) === b.slice(i+1);
  return a.slice(i+1) === b.slice(i+1) ||
    (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2));
}

const glossary = [
  ['hđh','os','hệ điều hành','operating system'],
  ['cntt','công nghệ thông tin','information technology'],
  ['cnpm','công nghệ phần mềm','software engineering'],
  ['httt','hệ thống thông tin','information system'],
  ['csdl','cơ sở dữ liệu','database'],
  ['dbms','hệ quản trị cơ sở dữ liệu','hệ quản trị csdl','database management system'],
  ['cpu','bộ xử lý trung tâm','central processing unit'],
  ['alu','đơn vị số học và logic','arithmetic logic unit'],
  ['ram','random access memory','bộ nhớ truy cập ngẫu nhiên'],
  ['rom','read only memory','bộ nhớ chỉ đọc'],
  ['bộ nhớ ảo','virtual memory'], ['thanh ghi','register'],
  ['bộ lập lịch','scheduler'], ['bộ điều phối','dispatcher'],
  ['tiến trình','process'], ['nhị phân','binary'], ['thập lục phân','hexadecimal','hex'],
  ['bù hai','bù 2','two s complement'], ['dấu phẩy động','floating point'],
  ['khóa chết','deadlock','bế tắc'], ['phân trang','paging'],
  ['kiểm thử','testing'], ['mô hình thác nước','waterfall'],
  ['dns','domain name system','hệ thống tên miền'],
  ['lan','local area network','mạng cục bộ'], ['wan','wide area network','mạng diện rộng'],
  ['wifi','wi fi'], ['router','bộ định tuyến'], ['switch','bộ chuyển mạch'],
  ['www','world wide web'], ['url','uniform resource locator'],
  ['sql','structured query language'], ['p2p','peer to peer','ngang hàng'],
  ['ai','artificial intelligence','trí tuệ nhân tạo'], ['iot','internet of things','internet vạn vật']
].map(set => set.map(s=>tokens(s).join(' ')));

function search(kind, query, topicId = '') {
  const rows = searchIndex[kind].filter(r => !topicId || r.item.topic.id === topicId);
  const phrase = tokens(query).join(' ');
  if (!phrase) return {items: rows.map(r => r.item), approximate:false};
  const byNumber = fold(query.trim()).match(/^(?:#|cau\s*)(\d+)$/);
  if (kind==='questions' && byNumber) {
    return {items:rows.filter(r=>r.item.index+1===Number(byNumber[1])).map(r=>r.item)};
  }
  const subject = phrase.replace(/^(?:(?:hay )?(?:phan biet|so sanh|giai thich|khai niem|dinh nghia)|what (?:is|does)(?: the)?) /,'')
    .replace(/ (?:la gi|nghia la gi|la nhu the nao|stand for|khac nhau nhu the nao)$/,'')
    .replace(/ (?:voi|va|and|vs) /g,' ') || phrase;
  const aliases = glossary.find(set=>set.includes(phrase) || set.includes(subject)) || [];
  const terms = subject.split(' ');
  const results = [];
  const possible = [];
  for (const {item, groups, words} of rows) {
    const fieldOf = text => groups.findIndex(g => (' '+g+' ').includes(' '+text+' '));
    const exact = fieldOf(phrase);
    if (exact >= 0) {
      const definition = groups[1]===phrase && kind==='questions';
      results.push({item, score:definition ? 220 : 200 - 30*exact});
      continue;
    }
    const related = aliases.reduce((best,s) => {
      const at = fieldOf(s);
      return at < 0 ? best : Math.max(best,100 - 18*at);
    },0);
    if (related > 0) {
      results.push({item,score:related});
      continue;
    }
    let score = 0;
    let typo = false;
    for (const term of terms) {
      const at = fieldOf(term);
      if (at >= 0) score += 18 - 3*at;
      else if (term.length >= 2 && words.some(w => w.startsWith(term))) score += 2;
      else if (!typo && words.some(w => near(term,w))) typo = true;
      else { score = -1; break; }
    }
    if (score < 0) continue;
    score /= terms.length;
    const direct = fieldOf(subject);
    if (direct >= 0) score += 100 - 20*direct;
    for (let i=1; i<terms.length; i++) {
      const at = fieldOf(terms[i-1]+' '+terms[i]);
      if (at >= 0) score += (35 - at*6)/terms.length;
    }
    const scattered = terms.length>1 && !groups.some(group=>terms.every(term=>group.includes(term)));
    (typo || scattered ? possible : results).push({item,score});
  }
  const list = results.length ? results : possible;
  return {items:list.sort((a,b) => b.score - a.score).map(r => r.item),
    approximate: !results.length && !!possible.length};
}
