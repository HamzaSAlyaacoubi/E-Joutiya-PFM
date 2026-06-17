import React, { createContext, useContext, useMemo, useState } from "react";

import { products } from "../data/products";

type Product = (typeof products)[number];

interface ProductsContextValue {
  items: Product[];
  addProduct: (product: Omit<Product, "id" | "condition" | "image">) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
}

const ProductsContext = createContext<ProductsContextValue | undefined>(
  undefined,
);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([...products]);

  const addProduct = (product: Omit<Product, "id" | "condition" | "image">) => {
    setItems((prev) => [
      {
        id: Date.now().toString(),
        condition: "New",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        ...product,
      },
      ...prev,
    ]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const deleteProduct = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({ items, addProduct, updateProduct, deleteProduct }),
    [items],
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("useProducts must be used inside ProductsProvider");
  }

  return context;
}
