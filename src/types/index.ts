import { ReactNode } from "react";

export type Product = {
  id: number;
  name: string;
  options: {
    size: string;
    amount: number;
  };
  active: boolean;
  createdAt: string;
};

export type PricePlan = {
  id: number;
  description: string;
  active: boolean;
  createdAt: string;
  removedAt: string;
};

export type PageEntity = {
  id: number;
  title: string;
  active: boolean;
  updatedAt: string;
  publishedAt: string;
};

export type FilterValue = string | { from?: string; to?: string };
export type Filters = Record<string, FilterValue>;

export type InputType = 'text' | 'number' | 'select' | 'date-time';

export type Column<T> = {
  key: keyof T | string;
  parent?: string;
  header: ReactNode;
  render?: (item: T) => ReactNode;
  sortable?: boolean;
  editable: boolean;
  inputType: InputType;
  options?: { label: string; value: string | boolean }[];
};

export type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  onEdit?: (item: T) => void;
  sortKey?: string;
  sortAsc?: boolean;
  onSort?: (key: string) => void;
};
