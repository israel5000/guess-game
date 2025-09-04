import { useState } from "react";
import "../produc caetigory row/Product_category_row.css"

function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">
        {category}
      </th>
    </tr>
  );
}
export default ProductCategoryRow