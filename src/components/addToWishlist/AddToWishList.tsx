'use client'
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import { HeartIcon, LoaderIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { WishlistContext } from '../context/WishListContext'

export default function AddToWishlist({ productId }: { productId: string }) {

  const { getWishlist, wishlistData } = useContext(WishlistContext)
  const [listIsLoading, setListIsLoading] = useState(false)


  const isInWishlist = wishlistData?.data?.some((item: any) => 
    (typeof item === 'string' ? item === productId : item._id === productId)
  );

  async function addProductToWishlist() {
    setListIsLoading(true)
    try {
      const response = await fetch('/api/wishlist', {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ productId })
      })

      if (!response.ok) {
        throw new Error('Failed to add to wishlist')
      }

      const data = await response.json()
      
      if (data.status === 'success') {
        toast.success('Product added to wishlist')
       
        await getWishlist() 
      } else {
        toast.error(data.message || 'Failed to add')
      }
    } catch (error) {
      toast.error('Connection error')
    } finally {
      setListIsLoading(false)
    }
  }

  return (
    <Button 
      className='m-5' 
      onClick={(e) => {
        e.preventDefault(); 
        addProductToWishlist();
      }} 
      variant="outline" 
      size="icon"
    >
      {listIsLoading ? (
        <LoaderIcon className="animate-spin" />
      ) : (
        <HeartIcon className={isInWishlist ? "fill-red-500 text-red-500" : ""} />
      )}
    </Button>
  )
}






