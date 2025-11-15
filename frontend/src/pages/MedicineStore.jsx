import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const MedicineStore = () => {
  const { defaultItems, addToCart, cart } = useContext(CartContext);

  return (
    <div className='my-6'>
      <h1 className='text-2xl font-semibold mb-4'>Medicine Store</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        {defaultItems.map((item) => (
          <div key={item.id} className='border rounded-lg p-4 flex flex-col justify-between'>
            <div>
              <h2 className='text-lg font-medium'>{item.name}</h2>
              <p className='text-gray-600 mt-1'>Price: ₹{item.price}</p>
              {cart[item.id] ? (
                <p className='text-sm text-green-700 mt-2'>In cart: {cart[item.id]}</p>
              ) : null}
            </div>
            <button
              onClick={() => addToCart(item.id)}
              className='mt-4 bg-primary text-white px-4 py-2 rounded-full w-max'
            >
              {cart[item.id] ? 'Add another' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicineStore;
