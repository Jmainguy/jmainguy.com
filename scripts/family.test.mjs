import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { build } from 'esbuild';

const result = await build({entryPoints:['web/family-data.ts'],bundle:true,write:false,platform:'node',format:'esm'});
const { family, familyStart } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
const charts = JSON.parse(fs.readFileSync('research/family/charts.json','utf8'));
const identities = JSON.parse(fs.readFileSync('research/family/identity-map.json','utf8'));
const layoutBuild = await build({entryPoints:['web/family-parent-layout.ts'],bundle:true,write:false,platform:'node',format:'esm'});
const { orderedParents } = await import(`data:text/javascript;base64,${Buffer.from(layoutBuild.outputFiles[0].text).toString('base64')}`);

test('parent display puts the father left without changing source order', () => {
  const william = family['william-anstruther-maingy'];
  const original = [...william.parents];
  assert.deepEqual(orderedParents(william), ['pierre-32', 'pierre-33']);
  assert.deepEqual(william.parents, original);
  assert.deepEqual(orderedParents(family['pierre-146']), ['pierre-45', 'pierre-46']);
  assert.deepEqual(orderedParents({parents:['euphemia-mary-maingy','charles-pope']}), ['charles-pope','euphemia-mary-maingy']);
  assert.deepEqual(orderedParents({parents:['marcus-nz-62','marcus-nz-63']}), ['marcus-nz-63','marcus-nz-62']);
  assert.deepEqual(orderedParents({parents:['unknown-a','unknown-b']}), ['unknown-a','unknown-b']);
  assert.deepEqual(orderedParents({parents:['maingi-0']}), ['maingi-0']);
  assert.deepEqual(orderedParents({parents:[]}), []);
});

test('all 11 charts and 778 boxes are accounted for', () => {
  assert.equal(Object.keys(charts).length,11);
  assert.equal(Object.values(charts).reduce((sum,c)=>sum+c.people.length,0),778);
  for(const [chart,data] of Object.entries(charts)) data.people.forEach((p,i)=>{
    const person=family[identities[`${chart}:${i}`]];
    assert.ok(person);
    assert.ok(person.sources.some(s=>s.url===data.url));
  });
});

test('all relationships exist, are reciprocal, have no self links or ancestry cycles', () => {
  const done = new Set(), visiting = new Set();
  function visit(id) {
    assert.ok(!visiting.has(id),`cycle at ${id}`);
    if(done.has(id))return;
    visiting.add(id); family[id].parents.forEach(visit); visiting.delete(id); done.add(id);
  }
  for(const [id,person] of Object.entries(family)) {
    assert.ok(person.parents.length<=2,`too many parents for ${id}`);
    for(const [relation,reverse] of [['parents','children'],['children','parents'],['spouses','spouses']]) {
      assert.equal(new Set(person[relation]).size,person[relation].length);
      person[relation].forEach(other=>{
        assert.notEqual(id,other);
        assert.ok(family[other]?.[reverse].includes(id),`${id} ${relation} ${other}`);
      });
    }
    for (const sibling of person.siblings ?? []) {
      assert.notEqual(sibling, id);
      assert.ok(family[sibling]?.siblings?.includes(id), `Missing reciprocal sibling for ${id}`);
    }
    for (const relative of person.relatives ?? []) {
      assert.ok(relative.relationship.trim());
      assert.notEqual(relative.id, id);
      assert.ok(family[relative.id]?.relatives?.some(other => other.id === id));
    }
    visit(id);
  }
});

test('every person is reachable from Jonathan’s profile', () => {
  assert.equal(familyStart, 'jonathan-mainguy');
  const seen = new Set(), todo = [familyStart];
  while(todo.length) {
    const id=todo.pop(); if(seen.has(id))continue; seen.add(id);
    todo.push(...family[id].parents,...family[id].spouses,...family[id].children,...(family[id].siblings ?? []),...(family[id].relatives ?? []).map(relative => relative.id));
  }
  assert.equal(seen.size,Object.keys(family).length);
  assert.ok(seen.has('henry-vasco-clanton'));
  assert.ok(seen.has('leslie-buford-clanton'));
  assert.ok(seen.has('j.-g.-g.-layton'));
});

test('William ascends to early Guillaume; James connects to the Western Canada chart', () => {
  const lineage=['william-anstruther-maingy','pierre-32','pierre-11','pierre-2','maingi-29','maingi-27','maingi-20','maingi-11','maingi-4','maingi-1','maingi-0'];
  lineage.slice(1).forEach((parent,i)=>assert.ok(family[lineage[i]].parents.includes(parent)));
  assert.equal(identities['dan-western-canada:0'],'pierre-146');
  assert.ok(family['pierre-146'].parents.includes('pierre-45'));
  assert.equal(family['pierre-45'].children.length,13);
  assert.equal(family['pierre-146'].children.length,5);
});

test('compact vertical siblings and multiple marriages are interpreted correctly', () => {
  const p=charts.maingi.people;
  assert.deepEqual(p[20].spouses,[18,19,21,22]); // Pierre's four spouses, not spouse-to-spouse links.
  assert.deepEqual(new Set(p[24].parents),new Set([18,20]));
  assert.deepEqual(new Set(p[27].parents),new Set([21,20]));
  assert.ok(family['pierre-107'].parents.includes('pierre-32')); // Edwin is William's sibling.
  assert.ok(!family['pierre-107'].parents.includes('william-anstruther-maingy'));
  assert.equal(identities['pierre:25'],identities['peter:2']); // Undated Anne de la Combe.
  assert.ok(family['pierre-8'].notes.some(n=>n.startsWith('Source discrepancy:')));
});

test('children appear once per parent and only with their own recorded co-parent', async () => {
  const result = await build({entryPoints:['web/family-households.ts'],bundle:true,write:false,platform:'node',format:'esm'});
  const { households, birthKey } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
  for (const [id, person] of Object.entries(family)) {
    const groups = households(id, family);
    assert.deepEqual([...groups.values()].flat().sort(), [...person.children].sort(), id);
    for (const [other, children] of groups) {
      for (const child of children) assert.equal(family[child].parents.filter(p => p !== id).sort().join('|'), other);
    }
  }
  assert.equal(birthKey({facts:['Born 23 Mar 1892']}), 18920323);
  assert.equal(birthKey(family['george-howe-robins']), 18490000);
  assert.equal(birthKey(family['balcaskie-child-jean']), 17400000);
  assert.equal(birthKey(family['gertrude-mainguy']), 18780709);
  const charlie = households('charlie-jones-broward', family);
  assert.deepEqual(charlie.get('wordis-brown'), ['leola-arpha-jones']);
  assert.deepEqual(charlie.get('corene-folston-horne'), ['deborah-williams', 'charles-younger-brother-of-deborah']);
  assert.equal(family['charlie-jones-broward'].knownChildCounts['corene-folston-horne'], 3);
  assert.deepEqual(households('claude-ray-creel',family).get('dorothy-nan-johnson'), ['karen-creel','frances-creel','terry-creel','mark-jay-creel']);
});

test('the Layton sisters connect two Mainguy households without merging their children', () => {
  const parents = ['j.-g.-g.-layton', 'ann-maria-pine'];
  assert.deepEqual(family['anne-layton'].parents, parents);
  assert.deepEqual(family['louise-layton'].parents, parents);
  assert.deepEqual(family['herbert-layton-mainguy'].parents, ['philip-anstruther-wynder-mainguy', 'louise-layton']);
  assert.deepEqual(family['guy-wilson-james-mainguy'].parents, ['lefeuvre-anstruther-mainguy', 'anne-layton']);
  assert.deepEqual(family['lefeuvre-anstruther-mainguy'].parents, family['philip-anstruther-wynder-mainguy'].parents);
});

test('Clifford’s daughter Margaret is separate from the later Margaret and tentative links stay qualified', () => {
  assert.deepEqual(family['margaret-mainguy-1916'].parents, ['clifford-mainguy', 'mary-beatrice-loney']);
  assert.deepEqual(family['margaret-mainguy'].parents, ['david-holden-mainguy', 'terry-creel']);
  assert.equal(family['clifford-mainguy'].children.length, 4);
  assert.deepEqual(family['gertrude-mainguy'].children, []);
  assert.ok(family['gertrude-mainguy'].relatives.some(r => r.id === 'john-arthur-stott' && /probable stepson/i.test(r.relationship)));
  assert.equal(family['patricia-ann-richardson'].parents.length, 0);
});
