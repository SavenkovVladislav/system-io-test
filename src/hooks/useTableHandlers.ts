import type { TableState } from './useTableState';

export function useTableHandlers<T>(tableState: TableState<T>) {
  const handleSort = (key: string) => {
    if (key === tableState.sortKey) {
      tableState.setSortAsc(!tableState.sortAsc);
    } else {
      tableState.setSortKey(key);
      tableState.setSortAsc(true);
    }
  };

  const handleSave = (updated: T) => {
    tableState.setData((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
    tableState.setEditing(null);
  };

  return {
    handleSort,
    handleSave,
  };
}
