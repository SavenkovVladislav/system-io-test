import { useMemo } from "react";
import type { Column, Filters, TableProps } from "../../types/index";
import { TableFilterInput } from "./TableFilterInput";
import { getNestedValue } from "../../utils/getNestedValue";
import { TableHeaderSort } from "./TableHeaderSort";

function applyFilters<T>(data: T[], filters: Filters, columns: Column<T>[]): T[] {
  return data.filter((item) => {
    return columns.every((col) => {
      const key = col.key as string;
      const filterValue = filters[key];
      const value = getNestedValue(item, key);

      if (!filterValue) return true;

      switch (col.inputType) {
        case 'text':
          return typeof value === 'string' && value.toLowerCase().includes(String(filterValue).toLowerCase());
        case 'number':
        case 'select':
          return String(value) === String(filterValue);
        case 'date-time': {
          if (typeof filterValue !== 'object') return true;

          const from = filterValue.from ? new Date(filterValue.from) : null;
          const to = filterValue.to ? new Date(filterValue.to) : null;
          const date = value ? new Date(value) : null;
          if (!date) return false;
          if (from && date < from) return false;
          if (to && date > to) return false;
          return true;
        }
        default:
          return true;
      }
    });
  });
}

export function Table<T extends { id: number }>({
  data,
  columns,
  filters = {},
  onFilterChange,
  onEdit,
  sortKey,
  sortAsc,
  onSort,
}: TableProps<T>) {
  const filteredData = useMemo(() => {
    return applyFilters(data, filters, columns);
  }, [data, filters, columns]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a: any, b: any) => {
      const aVal = getNestedValue(a, sortKey);
      const bVal = getNestedValue(b, sortKey);
      return (aVal > bVal ? 1 : -1) * (sortAsc ? 1 : -1);
    });
  }, [filteredData, sortKey, sortAsc]);

  const grouped = useMemo(() => {
    const parents: { [parent: string]: Column<T>[] } = {};
    const top: Column<T>[] = [];
    columns.forEach(col => {
      if (col.parent) {
        if (!parents[col.parent]) parents[col.parent] = [];
        parents[col.parent].push(col);
      } else {
        top.push(col);
      }
    });
    return { top, parents };
  }, [columns]);

  if (!data.length) {
    return <div className="p-4 text-center">Нет данных</div>
  }

  return (
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr>
          {grouped.top.map(col => (
            <th
              key={col.key}
              rowSpan={grouped.parents[col.key] ? 1 : 2}
              className="text-left border p-2 align-middle cursor-pointer"
              onClick={() => col.sortable && onSort?.(col.key)}
            >
              <span className="mr-1">{col.header}</span>
              <TableHeaderSort sortAsc={sortAsc} currentColumn={sortKey === col.key}/>
            </th>
          ))}
          {Object.entries(grouped.parents).map(([parent, children]) => (
            <th key={parent} colSpan={children.length} className="text-center border p-2 text-center">
              {parent}
            </th>
          ))}
          {onEdit && <th rowSpan={2} className="p-2 border">Actions</th>}
        </tr>
        <tr>
          {Object.values(grouped.parents).flatMap((cols) =>
            cols.map((col) => (
              <th
                key={col.key}
                className="text-left border p-2 cursor-pointer"
                onClick={() => col.sortable && onSort?.(col.key)}
              >
                <span className="mr-1">{col.header}</span>
                <TableHeaderSort sortAsc={sortAsc} currentColumn={sortKey === col.key}/>
              </th>
            ))
          )}
        </tr>
        <tr>
          {grouped.top.map((col) => (
            <th key={col.key} className="p-2 border">
              <TableFilterInput column={col} filters={filters} onFilterChange={onFilterChange} />
            </th>
          ))}
          {Object.values(grouped.parents).flatMap((cols) =>
            cols.map((col) => (
              <th key={col.key} className="p-2 border">
                <TableFilterInput column={col} filters={filters} onFilterChange={onFilterChange} />
              </th>
            ))
          )}
          {onEdit && <th className="p-2 border"></th>}
        </tr>
      </thead>
      {sortedData.length ? (
        <tbody>
          {sortedData.map(item => (
            <tr key={item.id} className="border-t">
              {grouped.top.map(col => (
                <td key={col.key} className="p-2 border">
                  {col.render ? col.render(item) : getNestedValue(item, col.key)}
                </td>
              ))}
              {Object.values(grouped.parents).flatMap((cols) =>
                cols.map((col) => (
                  <td key={col.key} className="p-2 border">
                    {col.render ? col.render(item) : getNestedValue(item, col.key)}
                  </td>
                ))
              )}
              {onEdit && (
                <td className="p-2 border">
                  <button onClick={() => onEdit(item)} className="text-blue-600 underline">
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      ) : (
        <tbody>
        <tr>
          <td colSpan={columns.length + (onEdit ? 1 : 0)} className="p-4 text-center">
            Совпадений не найдено
          </td>
        </tr>
        </tbody>
      )}

    </table>
  );
}
