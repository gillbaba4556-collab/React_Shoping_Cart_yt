import React from 'react'

import {CheckCircle} from 'lucide-react'
import { Link } from 'react-router-dom';

const OrderConfirmation = ({deliveryDetails}) => {
  return (
    
    <>
    <div className="container mx-auto md:px-8 pt-12">
      <div className="p-12 bg-gray-900 rounded-3xl shadow-2xl max-w-2xl mx-auto
      text-center mt-12 border border-green-700  text-white">
        <CheckCircle className='mx-auto mb-4 text-green-500' size={48} />
        <h2 className="text-3xl font-bold mb-4">Thank you for your order!</h2>
        <p className="text-lg mb-6">Your order has been successfully placed. We will send you a confirmation email shortly.</p> 
        <div className='p-6 bg-green-900/30 border border-green-700  rounded-xl
        font-mono text-left inline-block text-gray-500 text-sm '>
          <p className="font-semibold  text-lg mb-1">
            {deliveryDetails?.name}
          </p>
          <p>{deliveryDetails?.address}</p>
          <p>{deliveryDetails?.city}, {deliveryDetails?.zip}</p>
        </div>
        <Link to={'/'}
              className=' mt-10 px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-extrabold text-xl uppercase tracking-wider
               shadow-lg shadow-orange-900/40 hover:shadow-orange-600/40 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]'>
              
          <span>CONTINUE SHOPPING</span>
            </Link>
      </div>
    </div>
    
    </>
  );
}

export default OrderConfirmation
