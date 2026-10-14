import { useCallback, useMemo, useReducer } from 'react';
import {
  historyReducer,
  initialHistory,
  type Action,
  type Block,
} from '../lib/blocks.ts';

export interface BlockHistory {
  blocks: Block[];
  dispatch: (action: Action) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function useBlockHistory(initial: Block[]): BlockHistory {
  const [history, dispatch] = useReducer(historyReducer, initial, initialHistory);

  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const redo = useCallback(() => dispatch({ type: 'REDO' }), []);

  return useMemo(
    () => ({
      blocks: history.present,
      dispatch,
      undo,
      redo,
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
    }),
    [history, undo, redo],
  );
}