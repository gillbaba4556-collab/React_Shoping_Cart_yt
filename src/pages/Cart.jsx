import React from 'react'
import { useCart } from '../context/ContextCart';
import { Link } from 'react-router-dom';
import { ShoppingCart, ChevronLeft, Zap } from 'lucide-react';
import CartItem from '../components/CartItem'; // ✅ FIXED

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart();

  return (
    <>
      <div className='container mx-auto px-4 md:px-8 pt-8'>
        <div className="flex items-center mb-10">
          <Link to={'/'} className='flex items-center gap-2 text-gray-400 hover:text-orange-400 transition duration-300'>
            <ChevronLeft className='w-5 h-5 mr-1' />
            <span>Back to Store</span>
          </Link>
        </div>
        <h2 className='text-4xl font-extrabold text-white mb-10 tracking-tight'>
          Shopping Cart ({cartCount})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl border-1-4 
          sticky top-20 h-fit border  border-gray-800">
            <h3 className="text-3xl font-bold text-white mb-5 border-b border-y-gray-600 pb-3 flex 
            items-center space-x-2">
              <div className="flex justify-between">
                <span className="w-6 h-6 text-orange-400">₹</span>
                <span>Order Total</span>
              </div>
            </h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex justify-between text-xl">
                <span>SubTotal:</span>
                <span className="font-semibold text-white" >₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl">
                <span>Shipping (Express)</span>
                <span className="font-semibold text-green-400" >Free</span>
              </div>
              <div className="flex justify-between pt-6 border-t border-gray-700 ">
                <span className='text-2xl font-extrabold text-white'>Estimated Total</span>
                <span className="  text-2xl  font-extrabold text-orange-400" >₹{cartTotal.toFixed(2)}</span>
              </div>

            </div>
            <Link to={'/checkout'}
              

              className='w-full mt-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-extrabold text-xl uppercase tracking-wider
               shadow-lg shadow-orange-900/40 hover:shadow-orange-600/40 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]'>
              <Zap className='w-5 h-5' />
              <span>PROCEED SECURLY</span>
            </Link>
            <p className="text-gray-500 text-sm mt-4">
              By proceeding, you agree to our <Link to={'/terms'} className="text-orange-400 hover:underline">Terms of Service</Link> and <Link to={'/privacy'} className="text-orange-400 hover:underline">Privacy Policy</Link>.
            </p>
          </div>

        </div>



      </div>

    </>
  );
}

export default Cart