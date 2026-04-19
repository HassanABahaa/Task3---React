import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
    );
    setEditProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#e1a6c4] to-[#8eb5f0] py-10 px-4 md:px-20 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-medium text-center text-gray-800 mb-8">
          Product List
        </h1>

        <ProductForm
          addProduct={addProduct}
          editProduct={editProduct}
          updateProduct={updateProduct}
        />

        <ProductTable
          products={products}
          onDelete={deleteProduct}
          onEdit={(p) => setEditProduct(p)}
        />
      </div>
    </div>
  );
};

export default Home;
