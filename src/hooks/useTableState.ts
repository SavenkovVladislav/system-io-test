import { Dispatch, SetStateAction, useState } from 'react';
import type { Filters } from '../types/index';

export type TableState<T> = {
  sortKey: string,
  setSortKey: Dispatch<SetStateAction<string>>,
  sortAsc: boolean,
  setSortAsc: Dispatch<SetStateAction<boolean>>,
  editing: T | null,
  setEditing: Dispatch<SetStateAction<T | null>>,
  data: T[],
  setData: Dispatch<SetStateAction<T[]>>,
  filters: Filters,
  setFilters: Dispatch<SetStateAction<Filters>>,
}

export function useTableState<T>(initialData: T[]): TableState<T> {
  const [sortKey, setSortKey] = useState<string>('');
  const [sortAsc, setSortAsc] = useState(true);
  const [editing, setEditing] = useState<T | null>(null);
  const [data, setData] = useState<T[]>(initialData);
  const [filters, setFilters] = useState<Filters>({});

  return {
    sortKey,
    setSortKey,
    sortAsc,
    setSortAsc,
    editing,
    setEditing,
    data,
    setData,
    filters,
    setFilters,
  };
}
