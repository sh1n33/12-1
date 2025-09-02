"use client";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { id: 1, name: "Leather Backpack", price: "$120", image: "bagpack.webp" },
  { id: 2, name: "Running Shoes", price: "$90", image: "shoes.jpg" },
  { id: 3, name: "Smart Watch", price: "$250", image: "watch.jpg" },
  { id: 4, name: "Wireless Headphones", price: "$150", image: "headphones.jpeg" },
];

export default function Home() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">ShopMate</h1>
        <div className="text-gray-700">Cart ({cart.length})</div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-500 text-white text-center py-20">
        <h2 className="text-4xl font-bold mb-4">Discover Your Style</h2>
        <p className="text-lg mb-6">High-quality products curated just for you</p>
        <button className="bg-white text-blue-500 font-semibold px-6 py-2 rounded-full hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold text-lg text-gray-800">{product.name}</h4>
                <p className="text-blue-500 font-bold">{product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-2 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        &copy; 2025 ShopMate. All rights reserved.
      </footer>
    </div>
  );
}