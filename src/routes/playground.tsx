import { createFileRoute } from "@tanstack/react-router";
import { ProductsList } from "../components/ProductsList";

export const Route = createFileRoute("/playground")({
  component: () => <ProductsList />,
});
