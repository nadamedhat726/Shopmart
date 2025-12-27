'use client'
import Loading from '@/app/loading'
import { CartContext } from '@/components/context/CartContext'
import { Button } from '@/components/ui/button'
import { CartResponse } from '@/interfaces'
import { Loader, Trash2 } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Link from "next/link"
import CheckOut from '@/components/checkOut/CheckOut'

export default function Cart() {

let {cartData,isLoading,getCart,setCartData} = useContext((CartContext))      

const [removingId, setRemovingId] =useState<null|String>(null)
const [isClearing, setisClearing] =useState<boolean>(false)

const [updatingId, setUpdatingId] =useState<null|String>(null)

useEffect(() => {
 
  const needsFetch = cartData === null || 
    (cartData?.data?.products?.[0]?.product && typeof cartData.data.products[0].product === 'string')
  
  if (needsFetch) {
    getCart()
  }
}, [cartData, getCart])

async function clearCart(){
  setisClearing(true)
  try {
    const response = await fetch('/api/cart', {
      method:'DELETE'
    })
    
    if (!response.ok) {
      throw new Error('Failed to clear cart')
    }
    
    const data:CartResponse = await response.json()
    if (data.message=='success'){
      toast.success('cart cleared successfully')
      setCartData(null)
    }
  } catch (error) {
    toast.error('Failed to clear cart')
  } finally {
    setisClearing(false)
  }
}


async function removeCartItem(productId:string){
  setRemovingId(productId)
  try {
    const response = await fetch(`/api/cart/${productId}`, {
      method:'DELETE'
    })
    
    if (!response.ok) {
      throw new Error('Failed to remove item')
    }
    
    const data:CartResponse = await response.json()
    if (data.status=='success'){
      toast.success('product removed successfully')
      setCartData(data)
    }
  } catch (error) {
    toast.error('Failed to remove item')
  } finally {
    setRemovingId(null)
  }
}

async function updateCartItem(productId:string , count:number){
  setUpdatingId(productId)
  try {
    const response = await fetch(`/api/cart/${productId}`, {
      method:'PUT',
      body:JSON.stringify({count}),
      headers:{
        'content-type':'application/json'
      }
    })
    
    if (!response.ok) {
      throw new Error('Failed to update item')
    }
    
    const data:CartResponse = await response.json()
    if (data.status=='success'){
      toast.success('product quantity updated successfully')
      setCartData(data)
    }
  } catch (error) {
    toast.error('Failed to update item')
  } finally {
    setUpdatingId(null)
  }
}

async function CheckOutSession(cartId:string,details:string,city:string,phone:string){
  const shippingAdress = {
    details,
    city,
    phone
  }
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
  try {
    const response = await fetch(`/api/checkout/${cartId}?url=${baseUrl}`, {
      method:'POST',
      body:JSON.stringify({shippingAdress}),
      headers:{
        'content-type':'application/json'
      }
    })
    
    if (!response.ok) {
      throw new Error('Failed to create checkout session')
    }
    
    const data = await response.json()
    if (data.status === 'success' && data.session?.url) {
      window.location.href = data.session.url
    }
  } catch (error) {
    toast.error('Failed to create checkout session')
  }
}

  return <> 
    {isLoading||typeof cartData?.data.products[0]?.product=='string'?<Loading/> : cartData?.numOfCartItems ! > 0?
    
    <div className="container mx-auto py-6 px-4">

      <h1 className='text-3xl font-bold tracking-tight'>Shopping Cart</h1>
      <p className='text-muted-foreground mt-1'>{cartData?.numOfCartItems} items in your cart</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-start mt-6 ">

        <div className="1g: col-span-2 space-y-4 ">
        {cartData?.data.products.map((item)=> <div key={item._id} className='flex gap-4 rounded-xl border p-4 shadow-sm bg-card'>
            <img src={item.product.imageCover} alt={item.product.title} className='w-24 h-24 rounded-lg object-cover md:w-28 md:h-28' />
            <div className="flex-1 ">
              <div className="flex flex-col sm:flex-row smitems-start sm: justify-between gap-3">
                <div className=''>
                  <h3 className='font-semibold text-base md:text-lg Line-clamp-2'>
                    {item.product.title}
                  </h3>
                  <p className='text-sm text-muted-foreground mt-1'>
                    {item.product.brand.name}-{item.product.category.name}
                  </p>
                </div>
                <div className='text-right'>
                  <div className=" font-semibold">
                  EGP {item.price}
                  </div>
                </div>
              </div>

              <div className='mt-3 flex items-center justify-between'>
                <div className="flex items-center gap-2">
                  <button aria-label='decrease' disabled={item.count==1} onClick={()=>updateCartItem(item.product.id,item.count-1)} className='size-8 rounded-lg border hover: bg-accent'>
                    -
                  </button>
                  <span className="w-6 text-center font-medium">
                    {updatingId==item.product.id?<Loader className='animate-spin' />:item.count}
                  </span>
                  <button aria-label='increase' onClick={()=>updateCartItem(item.product.id,item.count+1)} className='size-8 rounded-lg border hover: bg-accent'>
                    +
                  </button>
                </div>
                <button onClick={()=>removeCartItem(item.product.id)} aria-label=' remove' className='text-sm cursor-pointer flex text-destructive hover:underline items-center'>
                {removingId==item.product.id && <Loader className='animate-spin'/>}
                  Remove
                </button>
              </div>
            </div>
          </div>)}
        </div>

        <div className=" lg: col-span-1 sticky top-18">
          <div className="rounded-xl border p-5 shadow-sm">
            <h2 className='text-lg font-semibold'> Order Summary</h2>
            <div className="mt-4 space-y-2">
              <div className='flex items-center justify-between' >
                <span className='text-sm text-muted-foreground'>
                  Subtotal : {cartData?.numOfCartItems} items
                </ span>
                <span className='font-semibold'> {cartData?.data.totalCartPrice} EGP </span>
              </div>
              <div className="flex items-center justify-between">
                <span className=' text-sm text-muted-foreground'>Shipping</ span>
                <span className=' text-emerald-600 font-medium'>Free</span>
              </div>
            </div>
            <div className="my-4 border-t" />
            <div className='flex itens-center justify-between'>
              <span className='text-base font-semibold'>Total</span>
              <span className='text-base font-bold'> {cartData?.data.totalCartPrice} EGP </span>
            </div>
            {/* <CheckOut  cartId={cartData?.cartId}/> */}
            {cartData?.cartId || cartData?.data?._id ? (
  <CheckOut cartId={cartData?.cartId || cartData?.data?._id || ""} />
) : null}

          <Link href={'/products'}>
            <Button className='w-full text-lg mt-2 cursor-pointer' >Continue Shopping</Button>
          </Link>
          </div>
          <Button variant={'outline'} onClick={clearCart} className='mt-2 ms-auto text-destructive hover:text-destructive flex' > { isClearing ?<Loader className='animate-spin' />:<Trash2/>}Clear Cart</Button>
        </div>
      </div>

    </div> :

    <div className="flex min-h-[75vh] items-center justify-center flex-col ">
    <h2 className='text-2xl my-4'>Your Cart Is Empty..!</h2>
    <Link href={'/products'}>
<Button> Add Products to cart</Button>
</Link>
    </div>
    }
  </> 
}














