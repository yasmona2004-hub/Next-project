import { Loader, Loader2Icon } from 'lucide-react'
import React from 'react'

export default function Loading() {
  return <>
  <div className='min-h-screen flex justify-center items-center'>
    <div>
     <h1 className='font-bold text-4xl p-3'><span className='bg-black text-white py-1 px-3 font-bold rounded-lg'>S</span>ShopMart</h1> 
  <Loader2Icon  className='animate-spin mx-auto size-8'/> 
    </div>
   
    
  </div>
  </>
}
