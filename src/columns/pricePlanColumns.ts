import type { Column } from "../types";
import type { PricePlan } from "../types";
import { activeOptions } from "../constants/options";

const pricePlanColumns: Column<PricePlan>[] = [
  { key: 'description', header: 'Description', sortable: true, inputType: 'text', editable: true },
  { key: 'active', header: 'Active', render: (row) => (row.active ? '✅' : '❌'), sortable: true, editable: true, inputType: 'select', options: activeOptions},
  { key: 'createdAt', header: 'Created At', sortable: true, editable: true, inputType: 'date-time' },
  { key: 'removedAt', header: 'Removed At', sortable: true, editable: true, inputType: 'date-time' }
];

export default pricePlanColumns;