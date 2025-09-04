import { useState } from "react";
import "../filterable table/Filterable_table.css"
import ProductTable from "../product table/Product_table";
import SearchBar from "../component/search bar/Searchbar";

function FilterableProductTable({ products }) {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div>
      <SearchBar 
        filterText={filterText} 
        inStockOnly={inStockOnly} 
        onFilterTextChange={setFilterText} 
        onInStockOnlyChange={setInStockOnly} />
      <ProductTable 
        products={products} 
        filterText={filterText}
v         inStockOnly={inStockOnly} />
    </div>
  );
}

export default FilterableProductTable