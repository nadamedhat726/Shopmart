'use client'
import React, { useContext, useState, useEffect } from 'react'
import { Button } from '../ui/button'
import { HeartIcon, LoaderIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { WishlistContext } from '../context/WishListContext'

interface HeartToggleProps {
  productId: string
}

export default function HeartToggle({ productId }: HeartToggleProps) {
  const { wishlistData, setWishlistData } = useContext(WishlistContext)
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

 
  useEffect(() => {
    if (wishlistData) {
      setIsInWishlist(wishlistData.data.some(wishlistitem => wishlistitem.id === productId))
    }
  }, [wishlistData, productId])

  async function toggleWishlist() {
    setIsLoading(true)
    try {
      if (isInWishlist) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/wishlist/${productId}`, {
          method: 'DELETE'
        })
        
        if (!response.ok) {
          throw new Error('Failed to remove from wishlist')
        }
        
        const data = await response.json()
        if (data.status === 'success') {
          toast.success('Removed from wishlist')
          setWishlistData(data)
        }
      } else {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/wishlist`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ productId })
        })
        
        if (!response.ok) {
          throw new Error('Failed to add to wishlist')
        }
        
        const data = await response.json()
        if (data.status === 'success') {
          toast.success('Added to wishlist')
          setWishlistData(data)
        }
      }
    } catch (error) {
      console.error(error)
      toast.error('Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={toggleWishlist} variant="ghost" size="icon">
      {isLoading ? (
        <LoaderIcon className="animate-spin" />
      ) : (
        <HeartIcon className={`${isInWishlist ? 'text-red-500' : 'text-gray-400'}`} />
      )}
    </Button>
  )
}
