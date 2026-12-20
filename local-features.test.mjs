import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const code = readFileSync(new URL('./local-features.js', import.meta.url), 'utf8');
function setup(raw, fail = false) {
  const events = {}, writes = [], alerts = [];
  const context = { nav:[], views:{chat:()=>''}, render:()=>{}, document:{addEventListener:(n,f)=>events[n]=f}, localStorage:{getItem:()=>raw, setItem:(k,v)=>{ if (fail) throw new Error('quota'); writes.push(v); }}, alert:m=>alerts.push(m), confirm:()=>true, FormData:class { constructor(t){this.data=t.data} get(k){return this.data[k] ?? ''} } };
  vm.runInNewContext(code, context);
  const submit = data => events.submit({target:{id:'rpc-needs',data},preventDefault(){}});
  return {context, writes, alerts, submit, events};
}
const ok = setup(null);
ok.submit({subject:'<teste>',owner:'Morgan',detail:'fictício'});
assert.equal(ok.writes.length, 1);
assert.equal(JSON.parse(ok.writes[0]).needs[0].subject, '<teste>');
assert.ok(ok.context.views.needs().includes('&lt;teste&gt;'));
for (const raw of ['{invalido', '{"needs":42,"memories":[]}']) { const bad=setup(raw); bad.submit({subject:'teste'}); assert.equal(bad.writes.length,0); assert.ok(bad.alerts.length >= 1); }
const failed = setup(null, true);
failed.submit({subject:'PENDENCIA-NAO-SALVA'});
assert.ok(!failed.context.views.needs().includes('PENDENCIA-NAO-SALVA'));
const existing = setup(JSON.stringify({needs:[{id:'x',subject:'EXISTENTE',reviewed:false}],memories:[]}), true);
for (const rpc of ['toggle','delete']) existing.events.click({target:{closest:()=>({dataset:{rpc,type:'needs',id:'x'}})}});
assert.ok(existing.context.views.needs().includes('EXISTENTE'));
assert.ok(existing.context.views.needs().includes('Pending locally'));
console.log('OK - local records, HTML escaping, invalid data protection and rollback');
