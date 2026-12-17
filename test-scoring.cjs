const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// Execute the original calc(), fmt(), update() and reset() logic with a minimal
// in-memory stand-in for the fields they read/write. This is not a browser UI test.
const funcs = script.slice(script.indexOf('function calc('), script.indexOf("$('reset').onclick"));
const domainData = script.match(/const D=(\[.*?\]);const \$/)[1];
const elements = new Map();
const $ = id => {
  if (!elements.has(id)) elements.set(id, {textContent:'', className:'', value:'', checked:false});
  return elements.get(id);
};
const rows = Array.from({length:30}, (_,i)=>({i:Math.floor(i/6),s:{value:'3'},t:{value:'',hidden:true}}));
const context=vm.createContext({rows,$,console});
vm.runInContext('const D='+domainData+';'+funcs+';globalThis.test={calc,fmt,update,reset,D}',context);
const {calc,fmt,update,reset,D}=context.test;
assert.equal(D.length,5); assert.ok(D.every(d=>d.length===7));
function display(value,max,percent) {
  const x=calc(rows); assert.equal(x.sum,value); assert.equal(x.max,max); assert.equal(fmt(x.p),percent);
  update(); assert.equal($('overall').textContent,percent);
}
reset('3'); display(90,120,'75.0%');
for(let i=0;i<5;i++) assert.equal($('d'+i).textContent,'75.0%');
reset('4'); display(120,120,'100.0%');
reset('0'); display(0,120,'0.0%');
reset('3'); rows[0].s.value='NA'; rows[0].t.value='Not applicable in hypothetical scope'; display(87,116,'75.0%');
reset('3'); rows[0].s.value=''; update(); assert.equal($('overall').textContent,'Incomplete'); assert.equal($('d0').textContent,'Incomplete');
reset('3'); rows[0].s.value='NA'; update(); assert.equal($('overall').textContent,'Incomplete');
rows[0].t.value='  '; update(); assert.equal($('overall').textContent,'Incomplete');
rows[0].t.value='Hypothetical justification'; update(); assert.equal($('overall').textContent,'75.0%');
reset('3'); rows.forEach(r=>{r.s.value='NA'; r.t.value='Hypothetical non-applicability';}); display(0,0,'N/A');
reset('4'); $('critical').checked=true; update(); assert.equal($('overall').textContent,'100.0%'); assert.match($('status').textContent,/corrective action required regardless of score/);
$('critical').checked=false; update(); assert.match($('status').textContent,/not clinical approval/);
reset(''); assert.equal($('overall').textContent,'Incomplete'); assert.equal($('critical').checked,false);
assert.ok(html.includes('IERP-AI-AMT v1.0')); assert.ok(!html.includes('v0.1'));
console.log('PASS: 30 items, five domains, all-3/all-4/all-0, N/A, incomplete values, critical flag and version label.');
