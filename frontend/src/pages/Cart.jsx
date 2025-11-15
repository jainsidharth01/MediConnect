import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, total, addToCart, removeFromCart, clearItem, clearCart } = useContext(CartContext);

  return (
    <div className='my-6'>
      <h1 className='text-2xl font-semibold mb-4'>My Cart</h1>

      {cartItems.length === 0 ? (
        <p className='text-gray-600'>Your cart is empty.</p>
      ) : (
        <div className='space-y-4'>
          {cartItems.map((it) => (
            <div key={it.id} className='border rounded-lg p-4 flex items-center justify-between'>
              <div>
                <div className='font-medium'>{it.name}</div>
                <div className='text-sm text-gray-600'>₹{it.price} x {it.qty} = ₹{it.price * it.qty}</div>
              </div>
              <div className='flex items-center gap-2'>
                <button className='px-3 py-1 border rounded-full' onClick={() => removeFromCart(it.id)}>-</button>
                <span>{it.qty}</span>
                <button className='px-3 py-1 border rounded-full' onClick={() => addToCart(it.id)}>+</button>
                <button className='ml-4 text-red-600' onClick={() => clearItem(it.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className='flex items-center justify-between border-t pt-4'>
            <div className='text-lg font-medium'>Total: ₹{total}</div>
            <div className='flex items-center gap-3'>
              <button className='px-4 py-2 border rounded-full' onClick={clearCart}>Clear Cart</button>
              <button className='px-4 py-2 bg-primary text-white rounded-full'>Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
