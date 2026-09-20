import test from 'node:test';import assert from 'node:assert/strict';import { project } from '../../src/data/project.js';
test('fictional project remains explicitly disclosed and structured',()=>{assert.match(project.disclosure,/fictional/i);assert.equal(project.residences.length,4);assert.ok(project.residences.every(r=>r.id&&r.name))});
