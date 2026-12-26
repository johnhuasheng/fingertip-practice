const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const E = require(path.join(root, 'engine.js'));
const expected = {lp:'qaz',lr:'wsx',lm:'edc',li:'rtfgvb',ri:'yuhjnm',rm:'ik,',rr:'ol.',rp:'p;/',thumb:' '};
for (const [finger, keys] of Object.entries(expected)) for (const key of keys) assert.equal(E.fingerFor(key),finger, key);
assert.equal(E.fingerFor('!'),null);
const learned = new Set(' ');
for (const lesson of E.lessons) {
  [...lesson.newKeys].forEach(k => learned.add(k));
  assert.equal(E.examples[lesson.id].length,8,`Example count: ${lesson.id}`);
  assert.equal(new Set(E.examples[lesson.id]).size,8,`Duplicate example: ${lesson.id}`);
  assert.equal(E.exampleText(lesson.id,0),lesson.text);
  assert.equal(E.exampleText(lesson.id,8),lesson.text);
  assert.equal(E.exampleText(lesson.id,-1),E.examples[lesson.id][7]);
  for (const [index,text] of E.examples[lesson.id].entries()) {
    assert.ok(text.trim() === text && text.length > 10);
    for (const key of text) {
      assert.ok(E.fingerFor(key), `Unmapped character in ${lesson.id} example ${index+1}: ${key}`);
      assert.ok(learned.has(key), `Unintroduced character in ${lesson.id} example ${index+1}: ${key}`);
    }
  }
}
assert.equal(Object.values(E.examples).reduce((total,list)=>total+list.length,0),96);
const s = E.createSession('fj f', 'test');
assert.deepEqual(E.input(s,'f',0),{accepted:false});
E.start(s,100);
assert.equal(E.input(s,'a',200).correct,false);
assert.equal(s.position,0);
assert.equal(s.errorsByKey.f,1);
assert.equal(E.input(s,'F',300).correct,true);
E.pause(s,1100);
assert.equal(E.elapsed(s,5000),1000);
assert.equal(E.input(s,'j',5000).accepted,false);
E.start(s,6000);
E.input(s,'j',6500);
E.input(s,' ',6600);
assert.equal(E.input(s,'f',6700).completed,true);
assert.equal(E.elapsed(s,10000),1700);
assert.equal(E.stats(s,10000).accuracy,80);
assert.equal(E.stats(s,10000).cpm,141);
assert.equal(E.input(s,'f',11000).accepted,false);
const review = E.reviewText(['t','i','t',' ']);
assert.match(review,/ftf/);
assert.match(review,/kik/);
assert.ok([...review].every(k=>E.fingerFor(k)));
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
for (const localFile of [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1])) {
  assert.ok(!/^https?:/.test(localFile),'Unexpected network dependency');
  assert.ok(fs.existsSync(path.join(root,localFile)),`Missing asset: ${localFile}`);
}
const app = fs.readFileSync(path.join(root,'app.js'),'utf8');
for (const match of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(html.includes(`id="${match[1]}"`),`Missing element: ${match[1]}`);
assert.ok(!/fetch\(|XMLHttpRequest|WebSocket|https?:\/\//.test(app),'Unexpected network call');
console.log('Passed: 96 unique examples, introduced-key limits, example switching/wraparound, finger assignments, error handling, accuracy, pause/resume timing, completion, targeted review, offline assets, DOM references.');
