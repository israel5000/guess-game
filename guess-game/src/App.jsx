import { useState } from 'react';
import FilterableProductTable from './filterable table/Filterable_table.jsx';
import PRODUCTS from "./product/Product"
export default function App() {
  return <FilterableProductTable products={PRODUCTS} />;
}
