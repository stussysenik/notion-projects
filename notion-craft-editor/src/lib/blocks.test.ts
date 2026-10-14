import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createBlock,
  flatten,
  historyReducer,
  initialHistory,
  reducer,
  removeDeep,
  type Block,
} from './blocks.ts';

const insert = (state: Block[], text: string, type: 'text' | 'heading' | 'bulleted' | 'toggle' = 'text') =>
  reducer(state, { type: 'INSERT', blockType: type, text });

describe('blocks reducer — take-home core', () => {
  it('inserts text, heading and bulleted blocks', () => {
    let s = insert([], 'hello');
    s = insert(s, 'Title', 'heading');
    s = insert(s, 'item', 'bulleted');
    assert.deepEqual(s.map((b) => b.type), ['text', 'heading', 'bulleted']);
  });

  it('updates text in place and deletes a block', () => {
    let s = insert([], 'a');
    const id = s[0].id;
    s = reducer(s, { type: 'UPDATE', id, text: 'b' });
    assert.equal(s[0].text, 'b');
    assert.equal(reducer(s, { type: 'DELETE', id }).length, 0);
  });

  it('move reorders within a list', () => {
    let s = insert([], '1');
    s = insert(s, '2');
    s = insert(s, '3');
    const id = s[0].id;
    s = reducer(s, { type: 'MOVE', id, index: 2 });
    assert.deepEqual(s.map((b) => b.text), ['2', '3', '1']);
  });

  it('move nests a block under a parent', () => {
    let s = insert([], 'parent');
    const parentId = s[0].id;
    s = insert(s, 'child');
    const childId = s[1].id;
    s = reducer(s, { type: 'MOVE', id: childId, parentId, index: 0 });
    assert.equal(s.length, 1);
    assert.deepEqual(s[0].children.map((b) => b.text), ['child']);
  });

  it('toggle collapses a subtree and flatten respects it', () => {
    let s: Block[] = [{ id: 't', type: 'toggle', text: 'T', collapsed: false, children: [] }];
    s = reducer(s, { type: 'MOVE', id: 'child', parentId: 't' });
    s = insert(s, 'child');
    const childId = s[1].id;
    s = reducer(s, { type: 'MOVE', id: childId, parentId: 't' });
    assert.equal(flatten(s).length, 2);
    s = reducer(s, { type: 'TOGGLE', id: 't' });
    assert.equal(flatten(s).length, 1);
  });

  it('indent nests under the previous sibling', () => {
    let s = insert([], 'parent');
    s = insert(s, 'child');
    const childId = s[1].id;
    s = reducer(s, { type: 'INDENT', id: childId });
    assert.equal(s.length, 1);
    assert.equal(s[0].children[0].id, childId);
  });

  it('indent is a no-op for the first block', () => {
    const s = insert([], 'first');
    assert.deepEqual(reducer(s, { type: 'INDENT', id: s[0].id }), s);
  });

  it('removeDeep returns the removed subtree', () => {
    const kid = createBlock('text', 'kid');
    const parent: Block = { ...createBlock('toggle', 'parent'), children: [kid] };
    const { removed } = removeDeep([parent], kid.id);
    assert.equal(removed?.id, kid.id);
  });
});

describe('history reducer — undo/redo', () => {
  it('undo and redo walk the present pointer', () => {
    let h = initialHistory();
    h = historyReducer(h, { type: 'INSERT', blockType: 'text', text: 'one' });
    h = historyReducer(h, { type: 'INSERT', blockType: 'text', text: 'two' });
    assert.equal(h.present.length, 2);

    h = historyReducer(h, { type: 'UNDO' });
    assert.equal(h.present.length, 1);
    h = historyReducer(h, { type: 'REDO' });
    assert.equal(h.present.length, 2);
  });

  it('undo past the beginning and redo past the end are no-ops', () => {
    const h = initialHistory();
    assert.equal(historyReducer(h, { type: 'UNDO' }), h);
    assert.equal(historyReducer(h, { type: 'REDO' }), h);
  });

  it('a new edit clears the redo stack', () => {
    let h = initialHistory();
    h = historyReducer(h, { type: 'INSERT', blockType: 'text', text: 'one' });
    h = historyReducer(h, { type: 'UNDO' });
    h = historyReducer(h, { type: 'INSERT', blockType: 'text', text: 'two' });
    assert.equal(historyReducer(h, { type: 'REDO' }).future.length, 0);
  });

  it('history is bounded at HISTORY_LIMIT', () => {
    let h = initialHistory();
    for (let i = 0; i < 60; i++) h = historyReducer(h, { type: 'INSERT', blockType: 'text', text: `b${i}` });
    assert.equal(h.past.length, 50);
  });
});