import { HolderOutlined } from '@ant-design/icons';
import { useState, type DragEvent, type HTMLAttributes } from 'react';

import { theme } from './antd';

type RowProps = HTMLAttributes<HTMLElement>;

/**
 * Drag a table row onto another row to reorder (real app uses a drag handle column). Plain HTML5
 * drag and drop, so the prototype needs no extra package. Returns the `onRow` props and the handle
 * icon for the first column.
 */
export function useRowDragReorder<T extends { id: string }>(onReorder: (id: string, targetId: string) => void) {
  const { token } = theme.useToken();
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const rowProps = (row: T): RowProps => ({
    draggable: true,
    onDragStart: (e: DragEvent<HTMLElement>) => {
      setDragId(row.id);
      e.dataTransfer.effectAllowed = 'move';
    },
    onDragOver: (e: DragEvent<HTMLElement>) => {
      if (!dragId) return;
      e.preventDefault();
      if (overId !== row.id) setOverId(row.id);
    },
    onDrop: (e: DragEvent<HTMLElement>) => {
      e.preventDefault();
      if (dragId) onReorder(dragId, row.id);
      setDragId(null);
      setOverId(null);
    },
    onDragEnd: () => {
      setDragId(null);
      setOverId(null);
    },
    style: {
      opacity: dragId === row.id ? 0.5 : 1,
      boxShadow: overId === row.id && dragId !== row.id ? `inset 0 2px 0 ${token.colorPrimary}` : undefined,
    },
  });

  const handle = (
    <HolderOutlined
      aria-label="Drag to reorder"
      style={{ cursor: 'grab', color: token.colorTextTertiary }}
    />
  );

  return { rowProps, handle };
}
