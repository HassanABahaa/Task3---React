import React from "react";

const ProductTable = ({ products, onDelete, onEdit }) => {
  return (
    <div className="overflow-x-auto rounded-lg shadow-sm">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="p-3 font-semibold text-gray-700">id</th>
            <th className="p-3 font-semibold text-gray-700">Product Name</th>
            <th className="p-3 font-semibold text-gray-700">Price</th>
            <th className="p-3 font-semibold text-gray-700">Quantity</th>
            <th className="p-3 font-semibold text-gray-700">Category</th>
            <th className="p-3 font-semibold text-gray-700">Free shipping</th>
            <th className="p-3 font-semibold text-gray-700 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr
              key={p.id} // Use unique id for key
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <td className="p-3 text-gray-600 font-bold">{index + 1}</td>
              <td className="p-3 text-gray-800">{p.name}</td>
              <td className="p-3 text-gray-800">${p.price}</td>
              <td className="p-3 text-gray-800">{p.quantity}</td>
              <td className="p-3 text-gray-800">{p.category}</td>
              <td className="p-3 text-gray-800">
                {p.freeShipping ? "✅" : "❌"}
              </td>
              <td className="p-3 flex justify-center gap-4">
                <button
                  onClick={() => onEdit(p)}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(p.id)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="7" className="p-10 text-center text-gray-400 italic">
                No products added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
