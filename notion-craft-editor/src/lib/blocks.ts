export type BlockType = 'text' | 'heading' | 'bulleted' | 'toggle';

export interface Block {
  id: string;
  type: BlockType;
  text: string;
  collapsed?: boolean;
  children: Block[];
}

export type Action =
  | { type: 'INSERT'; block?: Block; blockType?: BlockType; text?: string; index?: number }
  | { type: 'UPDATE'; id: string; text: string }
  | { type: 'DELETE'; id: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'MOVE'; id: string; index?: number; parentId?: string }
  | { type: 'INDENT'; id: string };

let seq = 0;

export function createBlock(type: BlockType = 'text', text = ''): Block {
  seq += 1;
  return { id: `b${seq}_${Date.now().toString(36)}`, type, text, children: [] };
}

export function updateDeep(blocks: Block[], id: string, fn: (b: Block) => Block): Block[] {
  return blocks.map((b) => {
    if (b.id === id) return fn(b);
    if (b.children.length === 0) return b;
    const children = updateDeep(b.children, id, fn);
    return children === b.children ? b : { ...b, children };
  });
}

export function removeDeep(blocks: Block[], id: string): { blocks: Block[]; removed: Block | null } {
  let removed: Block | null = null;
  const out: Block[] = [];
  for (const b of blocks) {
    if (b.id === id) {
      removed = b;
      continue;
    }
    if (b.children.length > 0) {
      const res = removeDeep(b.children, id);
      if (res.removed) {
        removed = res.removed;
        out.push({ ...b, children: res.blocks });
        continue;
      }
    }
    out.push(b);
  }
  return { blocks: out, removed };
}

export function reducer(state: Block[], action: Action): Block[] {
  switch (action.type) {
    case 'INSERT': {
      const block = action.block ?? createBlock(action.blockType, action.text);
      const index = Math.max(0, Math.min(action.index ?? state.length, state.length));
      return [...state.slice(0, index), block, ...state.slice(index)];
    }
    case 'UPDATE':
      return updateDeep(state, action.id, (b) => ({ ...b, text: action.text }));
    case 'DELETE':
      return removeDeep(state, action.id).blocks;
    case 'TOGGLE':
      return updateDeep(state, action.id, (b) => (b.type === 'toggle' ? { ...b, collapsed: !b.collapsed } : b));
    case 'MOVE': {
      const { blocks: rest, removed } = removeDeep(state, action.id);
      if (!removed) return state;
      if (action.parentId) {
        return updateDeep(rest, action.parentId, (b) => {
          const index = Math.max(0, Math.min(action.index ?? b.children.length, b.children.length));
          return { ...b, children: [...b.children.slice(0, index), removed, ...b.children.slice(index)] };
        });
      }
      const index = Math.max(0, Math.min(action.index ?? rest.length, rest.length));
      return [...rest.slice(0, index), removed, ...rest.slice(index)];
    }
    case 'INDENT': {
      const index = state.findIndex((b) => b.id === action.id);
      if (index <= 0) return state;
      const target = state[index - 1];
      const { blocks: rest, removed } = removeDeep(state, action.id);
      if (!removed) return state;
      return updateDeep(rest, target.id, (b) => ({ ...b, children: [...b.children, removed] }));
    }
  }
}

export function flatten(blocks: Block[]): Block[] {
  const out: Block[] = [];
  const walk = (list: Block[]) => {
    for (const b of list) {
      out.push(b);
      if (b.children.length > 0 && !b.collapsed) walk(b.children);
    }
  };
  walk(blocks);
  return out;
}

export interface History {
  past: Block[][];
  present: Block[];
  future: Block[][];
}

export type HistoryAction = Action | { type: 'UNDO' } | { type: 'REDO' };

export const HISTORY_LIMIT = 50;

export function initialHistory(blocks: Block[] = []): History {
  return { past: [], present: blocks, future: [] };
}

/** Undo/redo as pure state: undo moves the present pointer, redo moves it back. */
export function historyReducer(history: History, action: HistoryAction): History {
  const { past, present, future } = history;

  if (action.type === 'UNDO') {
    if (past.length === 0) return history;
    return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] };
  }

  if (action.type === 'REDO') {
    if (future.length === 0) return history;
    return { past: [...past, present], present: future[0], future: future.slice(1) };
  }

  const next = reducer(present, action);
  if (next === present) return history;
  return {
    past: [...past, present].slice(-HISTORY_LIMIT),
    present: next,
    future: [],
  };
}