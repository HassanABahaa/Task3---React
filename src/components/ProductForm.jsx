import React, { useState, useRef, useEffect } from "react";

const ProductForm = ({ addProduct, editProduct, updateProduct }) => {
  // Controlled
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [freeShipping, setFreeShipping] = useState(false);

  // Uncontrolled
  const qtyRef = useRef();
  const catRef = useRef();

  useEffect(() => {
    if (editProduct && qtyRef.current && catRef.current) {
      setName(editProduct.name);
      setPrice(editProduct.price);
      setFreeShipping(editProduct.freeShipping);

      qtyRef.current.value = editProduct.quantity;
      catRef.current.value = editProduct.category;
    }
  }, [editProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      name,
      price,
      freeShipping,
      quantity: qtyRef.current.value,
      category: catRef.current.value,
    };

    // 
    if (editProduct) {
      updateProduct({ ...productData, id: editProduct.id });
    } else {
      addProduct(productData);
    }

    // Reset form
    setName("");
    setPrice("");
    setFreeShipping(false);
    qtyRef.current.value = "";
    catRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-10">
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700 ml-1">Product Name</label>
        <input
          type="text"
          placeholder="Enter Product Name"
          className="w-full p-2 rounded-md border-none focus:ring-2 focus:ring-purple-400  outline-none shadow-sm "
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700 ml-1">Product Price</label>
        <input
          type="number"
          placeholder="Enter Product Price"
          className="w-full p-2 rounded-md border-none focus:ring-2 focus:ring-purple-400 outline-none shadow-sm"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700 ml-1">Product Quantity</label>
        <input
          type="number"
          placeholder="Quantity"
          className="w-full p-2 rounded-md border-none focus:ring-2 focus:ring-purple-400 outline-none shadow-sm"
          ref={qtyRef}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700 ml-1">Product Category</label>
        <input
          type="text"
          placeholder="Category"
          className="w-full p-2 rounded-md border-none focus:ring-2 focus:ring-purple-400 outline-none shadow-sm"
          ref={catRef}
          required
        />
      </div>

      <div className="flex items-center gap-2 ml-1">
        <input
          type="checkbox"
          className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
          checked={freeShipping}
          onChange={(e) => setFreeShipping(e.target.checked)}
        />
        <label className="text-sm text-gray-700">Free Shipping</label>
      </div>

      <button
        type="submit"
        className="bg-[#1a1a1a] text-white px-6 py-2 rounded-md w-fit mt-2 hover:bg-gray-800 transition-colors shadow-lg"
      >
        {editProduct ? "Update Product" : "Add New Product"}
      </button>
    </form>
  );
};

export default ProductForm;
