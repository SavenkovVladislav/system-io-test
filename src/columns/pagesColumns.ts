import type { Column } from "../types";
import type { PageEntity } from "../types";
import { activeOptions } from "../constants/options";

const pagesColumns: Column<PageEntity>[] = [
  { key: 'title', header: 'Title', sortable: true, inputType: 'text', editable: true },
  { key: 'active', header: 'Active', render: (row) => (row.active ? '✅' : '❌'), sortable: true, editable: true, inputType: 'select', options: activeOptions},
  { key: 'updatedAt', header: 'Update at', sortable: true, editable: true, inputType: 'date-time' },
  { key: 'publishedAt', header: 'Published at', sortable: true, editable: true, inputType: 'date-time' }
];

export default pagesColumns;