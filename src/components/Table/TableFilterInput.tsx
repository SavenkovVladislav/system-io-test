import type { Column, Filters } from '../../types/index';

type Props<T> = {
  column: Column<T>;
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
};

export function TableFilterInput<T>({ column, filters, onFilterChange }: Props<T>) {
  const key = column.key as string;
  const value = filters[key];

  switch (column.inputType) {
    case 'text':
    case 'number':
      return (
        <input
          type={column.inputType}
          className="w-full border p-1 text-sm"
          placeholder="Search..."
          value={typeof value === 'string' ? value : ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              [key]: e.target.value,
            })
          }
        />
      );

    case 'select':
      return (
        <select
          className="w-full border p-1 text-sm"
          value={typeof value === 'string' ? value : ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              [key]: e.target.value,
            })
          }
        >
          <option value="">All</option>
          {column.options?.map((opt) => (
            <option key={opt.value.toString()} value={opt.value.toString()}>
              {opt.label}
            </option>
          ))}
        </select>
      );

    case 'date-time':
      const dateValue = (value ?? {}) as { from?: string; to?: string };
      return (
        <div className="flex flex-col gap-1">
          <input
            type="datetime-local"
            className="w-full border p-1 text-xs"
            value={dateValue.from ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                [key]: {
                  ...dateValue,
                  from: e.target.value,
                },
              })
            }
          />
          <input
            type="datetime-local"
            className="w-full border p-1 text-xs"
            value={dateValue.to ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                [key]: {
                  ...dateValue,
                  to: e.target.value,
                },
              })
            }
          />
        </div>
      );

    default:
      return null;
  }
}
