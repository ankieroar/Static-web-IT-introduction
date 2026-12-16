// Classic scripts work directly on file:// without fetch or a module server.
const topics = [];

function fingerprint(text) {
  let result = 2166136261;
  for (const char of text) result = Math.imul(result ^ char.charCodeAt(0), 16777619);
  return result >>> 0;
}

function addTopic(id, title, pdf, source) {
  if (topics.some(t => t.id === id) || !/^[a-z0-9-]+$/.test(id)) throw Error('Invalid topic ' + id);
  const topic = {id, title, pdf, sections: [], questions: [], index: topics.length};
  let section;
  for (const row of source.trim().split(/\r?\n/)) {
    if (!row.trim()) continue;
    const fields = row.trim().split('|').map(s => s.trim());
    const isSection = row.startsWith('#');
    const page = parseInt(fields[0].replace('#', ''), 10);
    if (!(page > 0) || fields.includes('') || fields.length !== (isSection ? 5 : 7))
      throw Error(id + ' — invalid row ' + row);
    if (isSection) {
      const [head, keywords, note, diagram, example] = fields;
      section = {
        topic, page, title: head.replace(/^#\d+\s+/, ''), keywords, note,
        steps: diagram.split(' > '), example, index: topic.sections.length,
        first: topic.questions.length
      };
      topic.sections.push(section);
    } else {
      const [,prompt,correct,b,c,d,why] = fields;
      const choices = [correct,b,c,d];
      if (!section || new Set(choices).size !== 4) throw Error(id + ' — ' + prompt);
      const key = id + '-' + fingerprint(prompt + correct);
      topic.questions.push({topic, section, page, key, prompt, choices, why, index: topic.questions.length});
    }
  }
  topics.push(topic);
}

function shuffled(order, seed) {
  for (let i = order.length - 1; i > 0; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// The same attempt must show the same letters across quiz, review and search.
// Balance correct answers over A-D, then shuffle the other three independently.
const layouts = new Map();
function orderFor(question, attempt = 0) {
  const t = question.topic;
  if (layouts.get(t)?.attempt !== attempt) {
    const seed = fingerprint(t.id + '/' + attempt);
    const slots = shuffled(t.questions.map((_,i)=>(i + seed) % 4),seed);
    layouts.set(t, {attempt, slots});
  }
  const order = shuffled([1,2,3], fingerprint(attempt + '/' + question.key));
  order.splice(layouts.get(t).slots[question.index],0,0);
  return order;
}
