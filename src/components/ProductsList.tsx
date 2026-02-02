import { Suspense } from "react";
import { useProducts } from "../app/hooks/useProducts";

export function ProductsList() {
  return (
    <Suspense fallback={<p>Carregando produtos...</p>}>
      <Products />
    </Suspense>
  );
}

function Products() {
  const { data } = useProducts();

  return (
    <ul>
      {data.map((product) => (
        <li key={product.id}>
          {product.name} — R$ {product.price}
        </li>
      ))}
    </ul>
  );
}
