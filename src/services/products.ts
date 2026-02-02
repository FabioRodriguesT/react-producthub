export type Product = {
  id: string;
  name: string;
  price: number;
};

const mockProducts: Product[] = [
  { id: "1", name: "Keyboard", price: 199 },
  { id: "2", name: "Mouse", price: 99 },
  { id: "3", name: "Monitor", price: 1299 },
];

export async function getProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 1000)); // simula API
  return mockProducts;
}
