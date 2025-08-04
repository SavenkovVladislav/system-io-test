import { pricePlans } from "../data/index";
import type { PricePlan } from "../types/index";
import { Table } from "../components/Table/Table";
import { EditModal } from "../components/Modal/EditModal";
import pricePlanColumns from "../columns/pricePlanColumns";
import { useTableState } from "../hooks/useTableState";
import { useTableHandlers } from "../hooks/useTableHandlers";

export default function PricePlans() {
  const tableState = useTableState<PricePlan>(pricePlans);
  const { handleSort, handleSave } = useTableHandlers(tableState);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Products</h1>
      <Table
        <PricePlan>
        data={tableState.data}
        columns={pricePlanColumns}
        sortKey={tableState.sortKey}
        sortAsc={tableState.sortAsc}
        onSort={handleSort}
        filters={tableState.filters}
        onFilterChange={tableState.setFilters}
        onEdit={(item) => tableState.setEditing(item)}
      />
      <EditModal
        <PricePlan>
        open={!!tableState.editing}
        item={tableState.editing}
        columns={pricePlanColumns}
        onClose={() => tableState.setEditing(null)}
        onSave={handleSave}
      />
    </div>
  );
}
