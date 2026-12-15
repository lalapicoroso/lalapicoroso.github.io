const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, 'portfolio-ui.js'), 'utf8');
const context = { module: { exports: {} } };
vm.runInNewContext(source, context);
const { chooseActiveSection, nextProject, projectOrder } = context.module.exports;
const sections = [{id:'top',top:-500},{id:'work',top:120},{id:'about',top:1700},{id:'contacto',top:3200}];
test('highlights Work when scrolling into Work', () => assert.equal(chooseActiveSection(sections,200,false),'work'));
test('highlights About when scrolling into About', () => assert.equal(chooseActiveSection(sections,1800,false),'about'));
test('returns to Home when scrolling back up', () => assert.equal(chooseActiveSection(sections,100,false),'top'));
test('highlights the last section at the bottom', () => assert.equal(chooseActiveSection(sections,200,true),'contacto'));
test('does not invent a section on case pages', () => assert.equal(chooseActiveSection([],200,false),null));
const expected = ['plazo-fijo', 'dialpad', 'yuda', 'kavak', 'shiftmed', 'plei', 'iunigo'];
test('sequence matches the seven case cards; Built lives in LAB', () => assert.deepEqual(Array.from(projectOrder), expected));
expected.forEach((id, index) => {
  test(`${id} links to the next visible project`, () => assert.equal(nextProject(id), expected[(index + 1) % expected.length]));
});
test('the LAB case links back to the first case', () => assert.equal(nextProject('built'), 'plazo-fijo'));
test('a legacy Panda visit returns to a visible project', () => assert.equal(nextProject('panda'), 'plazo-fijo'));const content = context.module.exports.getContent();
test('What I do best is condensed to four principles', () => assert.equal(content.principles.length, 4));
expected.concat('built').forEach((id) => {
  test(`${id} opens with three key decisions, each with a reason`, () => {
    const decisions = Array.from(content.caseDecisions[id] || []);
    assert.equal(decisions.length, 3);
    decisions.forEach((d) => { assert.ok(d[0].length > 0); assert.ok(d[1].length > 0); });
  });
});
