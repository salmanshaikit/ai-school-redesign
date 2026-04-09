// src/components/Products.jsx
import React from "react";

const products = [
  {
    name: "Cypher",
    desc: "AI learning companion for students"
  },
  {
    name: "Morpheus",
    desc: "AI teaching assistant for educators"
  },
  {
    name: "Zion",
    desc: "AI tools suite for productivity"
  },
  {
    name: "NEO",
    desc: "Innovation lab for AI projects"
  },
  {
    name: "Matrix",
    desc: "AI infrastructure for schools"
  }
];

const Products = () => {
  return (
    <section className="px-6 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold">
          Our AI Ecosystem
        </h2>
        <p className="text-gray-600 mt-4">
          Five powerful products designed to transform education.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {product.name}
            </h3>
            <p className="text-gray-600">
              {product.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;