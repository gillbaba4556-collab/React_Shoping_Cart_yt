import React, { useState } from 'react'
import SearchFilter from '../components/SearchFilter';
import CategaryFilter from '../components/CategaryFilter';
import { useCart } from '../context/ContextCart';
import ProductCart from '../components/ProductCart';

const ProductList = () => {
  const { products } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [SelectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      SelectedCategory === "All" || product.category === SelectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="container mx-auto px-4 md:px-8 py-8">
        <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategaryFilter
          SelectedCategory={SelectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <h2 className='text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4'>
          Featured Gear ({filteredProducts.length} Items) {/* ✅ fixed */}
        </h2>

        <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center'>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCart key={product.id} product={product} /> // ✅ use id not index
            ))
          ) : (
            // ✅ Show message when no results found
            <p className='text-gray-400 col-span-full text-center text-lg mt-10'>
              No products found for <span className='text-orange-500'>"{searchTerm}"</span>
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductList