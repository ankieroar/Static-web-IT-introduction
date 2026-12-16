const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

process.chdir(path.join(__dirname,'..'));
const context = vm.createContext({});
const run = code=>vm.runInContext(code,context);
for (const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="(.*?)"/g)) {
  if (file === 'src/app.js') continue;
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
const {topics,pages,orderFor,search} = run('({topics,pages,orderFor,search})');
const ids=new Set(), prompts=new Set();
for(const t of topics) {
  assert(fs.existsSync(path.join('docs',t.pdf)));
  const total = pages[t.pdf].length;
  const counts=[0,0,0,0];
  for(const s of t.sections) {
    assert(s.page<=total && s.steps.length>=2);
    assert(t.questions[s.first].section === s);
  }
  for(const q of t.questions) {
    assert(q.page<=total);
    assert(!prompts.has(q.prompt) && !ids.has(q.key), q.prompt);
    prompts.add(q.prompt);
    ids.add(q.key);
    for(let i=0;i<3;i++) assert.equal(new Set(orderFor(q,i)).size,4);
    counts[orderFor(q).indexOf(0)]++;
    assert(search('questions',q.prompt,t.id).items.includes(q), q.prompt);
  }
  assert(Math.max(...counts) - Math.min(...counts) <= 1);
  console.log(t.id,t.questions.length,'questions',t.sections.length,'sections',total,'pages',counts);
}
for (const file of fs.readdirSync('docs').filter(name=>name.endsWith('.pdf'))) {
  assert(topics.some(t=>t.pdf===file),file);
}
for (const [kind,query,id] of [
  ['questions','chuong trinh luu','intro'], ['questions','THANH GHI','cpu'],
  ['questions','bo nho ao','os'],['questions','hamming','data'],['questions','deadlok','os'],
  ['questions','csma/cd','network'],['theory','thac nuoc','se'], ['pdf','JOIN','is']
]) {
  const results = search(kind,query,id).items;
  assert(results.length && results.every(item=>item.topic.id===id),query);
}
assert.equal(search('questions','#12').items.length,topics.length);
assert.equal(search('questions','Câu 9','os').items[0].index,8);
assert.match(search('questions','phân biệt RAM và ROM').items[0].prompt,/RAM và ROM/);
assert.match(search('questions','What is the World Wide Web').items[0].prompt,/WWW/);
assert.match(search('questions','bo nho ao').items[0].choices[0],/Bộ nhớ ảo/);
assert(search('questions','deadlok','os').approximate);
assert.equal(search('questions','zzzzzzzzzzzzzzzzz').items.length,0);
console.log(ids.size,'questions checked');
