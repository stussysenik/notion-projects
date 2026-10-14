import type { Action, BlockType } from '../lib/blocks.ts';

const TYPES: BlockType[] = ['text', 'heading', 'bulleted', 'toggle'];

export interface ToolbarProps {
  dispatch: (action: Action) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  visible: number;
}

export function Toolbar({ dispatch, canUndo, canRedo, onUndo, onRedo, visible }: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar__group" role="group" aria-label="Add block">
        {TYPES.map((type) => (
          <button key={type} type="button" onClick={() => dispatch({ type: 'INSERT', blockType: type })}>
            + {type}
          </button>
        ))}
      </div>
      <div className="toolbar__group" role="group" aria-label="History">
        <button type="button" onClick={onUndo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" onClick={onRedo} disabled={!canRedo}>
          Redo
        </button>
      </div>
      <span className="toolbar__count" aria-live="polite">
        {visible} visible
      </span>
    </div>
  );
}