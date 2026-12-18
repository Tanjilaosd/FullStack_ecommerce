import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';

const Order = () => {
  const { currency } = useContext(ShopContext)
  void currency
  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={'MY'} text2={"ORDER"} />
      </div>
      <div className='py-10 text-gray-500'>
        <p>You have no orders yet.</p>
      </div>
    </div>
  )
}

export default Order
