import React from 'react'
import { useParams, Link } from 'react-router-dom';
import { initialProducts } from '../data/product'
import { useState, useEffect } from 'react';
import { ShoppingCart, ChevronLeft, Tag, Zap } from 'lucide-react';
import { useCart } from '../context/ContextCart';

const ProductDetail = () => {

  const { id } = useParams();
  const [product, setproduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    setproduct(initialProducts.find((data) => data.id == id))
  }, [id])


  

  if (!product) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gray-950'>
        <p className='text-gray-400 text-xl animate-pulse'>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <div className='min-h-screen bg-gray-950 py-10 px-4 md:px-10'>
        <div className='max-w-6xl mx-auto bg-gray-900 rounded-3xl shadow-2xl border border-gray-800 p-6 md:p-12'>

          {/* Back Button */}
          <Link to='/'>
            <button className='flex items-center gap-2 text-gray-400 hover:text-orange-400 transition duration-300 mb-10 font-semibold text-base group'>
              <ChevronLeft className='w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300' />
              <span>Back to All Products</span>
            </button>
          </Link>

          {/* Product Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>

            {/* ===== LEFT - Image ===== */}
            <div className='flex items-center justify-center'>
              <div className='relative group'>

                {/* Glow effect */}
                <div className='absolute -inset-2 bg-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500'></div>

               
                <img
                  src={product?.image}
                  alt={product?.name}
                  className='relative w-full max-w-sm h-96 object-cover rounded-2xl border-4 border-gray-800 shadow-2xl group-hover:border-orange-500/50 transition duration-500'
                />

                {/* Category Badge */}
                <div className='absolute top-4 left-4 flex items-center gap-1 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg'>
                  <Tag className='w-3 h-3' />
                  {product?.category}
                </div>

              </div>
            </div>

            {/* ===== RIGHT - Info ===== */}
            <div className='flex flex-col gap-6'>

              {/* Product Name */}
              <h1 className='text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight'>
                {product?.name}
              </h1>

              {/* Price */}
              <div className='flex items-center gap-3'>
                <span className='text-4xl font-extrabold text-orange-400'>
                  ₹{product?.price.toLocaleString()}
                </span>
                <span className='text-sm text-green-400 bg-green-400/10 px-3 py-1 rounded-full font-semibold border border-green-400/20'>
                  In Stock ✓
                </span>
              </div>

              {/* Divider */}
              <div className='border-t border-gray-700'></div>

              {/* Product Overview */}
              <div>
                <h2 className='text-lg font-bold text-gray-200 flex items-center gap-2 mb-3'>
                  <Tag className='w-5 h-5 text-orange-500' />
                  Product Overview
                </h2>
                <p className='text-gray-400 text-base leading-relaxed'>
                  {product?.description}
                </p>
              </div>

              
              {/* Features */}
              <ul className='space-y-3 bg-gray-800/60 rounded-2xl border border-gray-700 p-5'>
                <li className='flex items-center gap-3 text-gray-300 text-sm'>
                  <Zap className='w-5 h-5 text-orange-500 shrink-0' />  {/* ✅ fixed */}
                  <span>High Quality Professional Grade Materials</span>
                </li>
                <li className='flex items-center gap-3 text-gray-300 text-sm'>
                  <Zap className='w-5 h-5 text-orange-500 shrink-0' />  {/* ✅ fixed */}
                  <span>Comprehensive 1 Year Manufacturer Warranty</span>
                </li>
                <li className='flex items-center gap-3 text-gray-300 text-sm'>
                  <Zap className='w-5 h-5 text-orange-500 shrink-0' />  {/* ✅ fixed */}
                  <span>Immediate Shipping for In Stock Items</span>
                </li>
              </ul>

              {/* Divider */}
              <div className='border-t border-gray-700'></div>

              {/* Buttons */}
              <div className='flex flex-col gap-4'>

                {/* Add to Cart */}
                <button
                onClick={() => addToCart(product)}
                
                className='w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-bold text-base uppercase tracking-wider shadow-lg shadow-orange-900/40 hover:shadow-orange-600/40 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]'>
                  <ShoppingCart className='w-5 h-5' />
                  <span>Add to Cart</span>
                </button>

                {/* Keep Shopping */}
                <Link
                  to='/'
                  className='w-full py-4 border-2 border-orange-600 text-orange-400 hover:bg-orange-600 hover:text-white rounded-2xl font-bold text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]'
                >
                  Keep Shopping
                </Link>

              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetail