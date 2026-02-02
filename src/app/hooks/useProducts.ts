import { useSuspenseQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/products";

export function useProducts() {
  return useSuspenseQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}
