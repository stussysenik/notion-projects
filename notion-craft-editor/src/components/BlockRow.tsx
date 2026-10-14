import { memo, type DragEvent, type KeyboardEvent } from 'react';
import type { Action, Block, BlockType } from '../lib/blocks.ts';

export interface BlockRowProps {
  block: Block;
  index: number;
  dispatch: (action: Action) => void;
  onDropBlock: (id: string, index: number) => void;
}

const MARKS: Record<BlockType, string> = {
  text: '',
  heading: 'H',
  bulleted: '•',
  toggle: '▸',
};

function BlockRowImpl({ block, index, dispatch, onDropBlock }: BlockRowProps) {
  const { id, type, text, collapsed } = block;
  const hasChildren = block.children.length > 0;

  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('text/block-id', id);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData('text/block-id');
    if (draggedId) onDropBlock(draggedId, index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab' && type !== 'heading') {
      event.preventDefault();
      dispatch({ type: 'INDENT', id });
    }
  };

  return (
    <div className={`row row--${type}${collapsed ? ' row--collapsed' : ''}`} data-id={id}>
      <div
        className="row__gutter"
        draggable
        onDragStart={handleDragStart}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <button
          type="button"
          className="row__mark"
          aria-label={type === 'toggle' ? (collapsed ? 'Expand' : 'Collapse') : `Reorder ${type} block`}
          onClick={() => (type === 'toggle' ? dispatch({ type: 'TOGGLE', id }) : undefined)}
        >
          {type === 'toggle' && hasChildren ? (collapsed ? '▸' : '▾') : MARKS[type]}
        </button>
      </div>

      <input
        className="row__input"
        value={text}
        placeholder={type === 'heading' ? 'Heading' : type === 'toggle' ? 'Toggle' : "Type '/' for blocks"}
        aria-label={`${type} block`}
        onChange={(event) => dispatch({ type: 'UPDATE', id, text: event.target.value })}
        onKeyDown={handleKeyDown}
      />

      <div className="row__actions">
        <button type="button" aria-label="Move up" onClick={() => dispatch({ type: 'MOVE', id, index: index - 1 })}>
          ↑
        </button>
        <button type="button" aria-label="Move down" onClick={() => dispatch({ type: 'MOVE', id, index: index + 2 })}>
          ↓
        </button>
        <button type="button" aria-label="Nest under previous block" onClick={() => dispatch({ type: 'INDENT', id })}>
          ⌄
        </button>
        <button type="button" aria-label="Delete block" onClick={() => dispatch({ type: 'DELETE', id })}>
          ✕
        </button>
      </div>

      {hasChildren && !collapsed && (
        <div className="row__children">
          {block.children.map((child, childIndex) => (
            <BlockRow
              key={child.id}
              block={child}
              index={childIndex}
              dispatch={dispatch}
              onDropBlock={(draggedId, target) =>
                dispatch({ type: 'MOVE', id: draggedId, parentId: id, index: target })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

export const BlockRow = memo(BlockRowImpl);