import test from 'node:test';
import assert from 'node:assert/strict';
import {fields,makeCard,example} from './engine.mjs';
test('blank input gives no ready sections',()=>assert.deepEqual(makeCard({goal:'   '}),{missing:fields,completed:0,text:''}));
test('example produces four readable sections in stable order',()=>{const c=makeCard(example);assert.equal(c.completed,4);assert.deepEqual(c.missing,[]);assert.match(c.text,/^Goal:[\s\S]+Attempt:[\s\S]+Observed:[\s\S]+Question:/);});
test('missing sections do not create fake answers',()=>{const c=makeCard({ask:' Help with loop? '});assert.equal(c.text,'Question: Help with loop?');assert.equal(c.completed,1);});
test('handles malformed and unusually long content',()=>{assert.equal(makeCard(null).completed,0);assert.equal(makeCard({goal:'x'.repeat(750),tried:42}).text.length,506);});
test('plain text is preserved for text-only rendering and clipboard',()=>{assert.equal(makeCard({ask:'<img onerror=example>'}).text,'Question: <img onerror=example>');});
