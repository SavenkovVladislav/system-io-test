import type { Column } from "../types";
import type { Product } from "../types";
import { activeOptions, sizeOptions } from "../constants/options";

const productColumns: Column<Product>[] = [
  { key: 'name', header: 'Name', sortable: true, editable: true, inputType: 'text' },
  { key: 'options.size', parent: 'Options', header: 'Size', sortable: true, editable: true, inputType: 'select', options: sizeOptions},
  { key: 'options.amount', parent: 'Options', header: 'Amount', sortable: true, editable: true, inputType: 'number' },
  { key: 'active', header: 'Active', render: (row) => (row.active ? '✅' : '❌'), sortable: true, editable: true, inputType: 'select', options: activeOptions},
  { key: 'createdAt', header: 'Create at', sortable: true, editable: true, inputType: 'date-time' },
];

export default productColumns;