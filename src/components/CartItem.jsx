import React from 'react'
import { useCart } from '../context/ContextCart';
import { X } from 'lucide-react';

const CartItem = ({ item }) => {
  const { addToCart,  removeFromCart } = useCart();
  const increaseQ=() => {
    addToCart(item);
  }
  const decreaseQ=() => {
    removeFromCart(item.id);
  }
  return (
   
   <>
   <div className="flex flex-col justify-between p-4 sm:p-6 mb-4 bg-gray-900
   rounded-xl shadow-2xl  border-gray-800  transition duration-300 hover:border-orange-600/50">
    <div className="flex items-center gap-4 space-x-4 w-full sm:w-auto">
      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg border-2 border-gray-700" />
      <div className="flex-1">
        <h3 className="text-lg font-bold text-white">{item.name}</h3>
        <p className="text-gray-400">${item.price.toFixed(2)}</p>
      </div>
      <button onClick={decreaseQ} className="text-gray-400 hover:text-orange-400 transition duration-300">
        <X className="w-5 h-5" />
      </button> 
      
    </div>
   </div>

   </>
  );
}

export default CartItem
