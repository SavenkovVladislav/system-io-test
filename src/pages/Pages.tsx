import { pages } from "../data/index.ts";
import type { PageEntity } from "../types/index";
import { Table } from "../components/Table/Table";
import { EditModal } from "../components/Modal/EditModal";
import pagesColumns from "../columns/pagesColumns"
import { useTableState } from "../hooks/useTableState";
import { useTableHandlers } from "../hooks/useTableHandlers";

export default function Pages() {
  const tableState = useTableState<PageEntity>(pages);
  const { handleSort, handleSave } = useTableHandlers(tableState);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Pages</h1>
      <Table
        <PageEntity>
        data={tableState.data}
        columns={pagesColumns}
        sortKey={tableState.sortKey}
        sortAsc={tableState.sortAsc}
        onSort={handleSort}
        filters={tableState.filters}
        onFilterChange={tableState.setFilters}
        onEdit={(item) => tableState.setEditing(item)}
      />
      <EditModal
        <PageEntity>
        open={!!tableState.editing}
        item={tableState.editing}
        columns={pagesColumns}
        onClose={() => tableState.setEditing(null)}
        onSave={handleSave}
      />
    </div>
  );
}
