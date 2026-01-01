import { POSMaterialSelection } from '@components/pos-terminal/MaterialPOS';
import POSCart from '@components/pos-terminal/POSCart';
import React from 'react'
import { CartProvider } from "react-use-cart";

const POSterminalPage = () => {
  return (
    <CartProvider>
      <main className='flex flex-row h-[calc(100vh-110px)] w-full'>
        <POSMaterialSelection/>
        <POSCart/>
      </main>
    </CartProvider>
  )
}

export default POSterminalPage
