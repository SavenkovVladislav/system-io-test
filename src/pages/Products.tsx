import { products } from '../data/index.ts';
import type { Product } from "../types/index.ts";
import { Table } from '../components/Table/Table';
import { EditModal } from '../components/Modal/EditModal';
import productColumns from '../columns/productColumns'
import { useTableState } from "../hooks/useTableState";
import { useTableHandlers } from "../hooks/useTableHandlers";

export default function ProductsPage() {
  const tableState = useTableState<Product>(products);
  const { handleSort, handleSave } = useTableHandlers(tableState);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Products</h1>
      <Table
        <Product>
        data={tableState.data}
        columns={productColumns}
        sortKey={tableState.sortKey}
        sortAsc={tableState.sortAsc}
        onSort={handleSort}
        filters={tableState.filters}
        onFilterChange={tableState.setFilters}
        onEdit={(item) => tableState.setEditing(item)}
      />
      <EditModal
        <Product>
        open={!!tableState.editing}
        item={tableState.editing}
        columns={productColumns}
        onClose={() => tableState.setEditing(null)}
        onSave={handleSave}
      />
    </div>
  );
}
