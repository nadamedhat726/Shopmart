import { Loader } from 'lucide-react'
import React from 'react'

export default function Loading() {
  return (
    <div className='min-h-screen flex justify-center items-center'>
<h1><span className='font-bold me-1 p-1 text-white bg-black rounded '>S</span>ShopMart {''}</h1>
       <h1> <Loader/> </h1>
        </div>
  )
}
