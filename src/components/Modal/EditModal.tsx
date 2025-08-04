import { useEffect, useState } from "react";
import type { Column } from "../../types/index";
import { getNestedValue } from "../../utils/getNestedValue";

type Props<T> = {
  open: boolean;
  item: T;
  onClose: () => void;
  onSave: (updated: T) => void;
  columns: Column<T>[];
};

export function EditModal<T extends { id: number }>({
  open,
  item,
  onClose,
  onSave,
  columns,
}: Props<T>) {
  const [form, setForm] = useState<T>(item);

  useEffect(() => {
    setForm(item);
  }, [item]);

  const setNestedValue = (obj: any, path: string, value: any) => {
    const parts = path.split('.');
    const copy = structuredClone(obj);
    let curr: any = copy;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!curr[parts[i]]) curr[parts[i]] = {};
      curr = curr[parts[i]];
    }
    curr[parts[parts.length - 1]] = value;
    return copy;
  };

  const handleChange = (key: string, value: any) => {
    setForm((prev) => setNestedValue(prev, key, value));
  };

  const editableColumns = columns.filter((col) => col.editable);

  if (!form || !open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Редактировать</h2>

        <div className="space-y-4">
          {editableColumns.map((col) => {
            const value = getNestedValue(form, col.key as string);

            return (
              <div key={col.key as string}>
                <label className="block font-medium mb-1">{col.header}</label>

                {col.inputType === 'text' || col.inputType === 'number' ? (
                  <input
                    type={col.inputType}
                    className="w-full border p-2"
                    value={value ?? ''}
                    onChange={(e) =>
                      handleChange(
                        col.key as string,
                        col.inputType === 'number' ? +e.target.value : e.target.value
                      )
                    }
                  />
                ) : col.inputType === 'select' ? (
                  <select
                    className="w-full border p-2"
                    value={value ?? ''}
                    onChange={(e) =>
                      handleChange(
                        col.key as string,
                        e.target.value === 'true'
                          ? true
                          : e.target.value === 'false'
                            ? false
                            : e.target.value
                      )
                    }
                  >
                    {col.options?.map((opt) => (
                      <option key={opt.value?.toString()} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : col.inputType === 'date-time' ? (
                  <input
                    type="datetime-local"
                    className="w-full border p-2"
                    value={value ? new Date(value).toISOString().slice(0, 16) : ''}
                    onChange={(e) =>
                      handleChange(col.key as string, new Date(e.target.value).toISOString())
                    }
                  />
                ) : (
                  <input
                    className="w-full border p-2"
                    value={value ?? ''}
                    onChange={(e) => handleChange(col.key as string, e.target.value)}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button className="px-4 py-2 border rounded" onClick={onClose}>
            Отмена
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={() => onSave(form)}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}
