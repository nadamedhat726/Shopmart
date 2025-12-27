'use client'
import { useContext, useState, useEffect } from 'react'
import { WishlistContext } from '@/components/context/WishListContext'
import { Button } from '@/components/ui/button'
import { Loader } from 'lucide-react'
import toast from 'react-hot-toast'
import Link from 'next/link'
import MyStarIcon from '@/components/myStarIcon/myStarIcon'
import Image from 'next/image'
import { WishlistResponse } from '@/interfaces'
import AddToCart from '@/components/addToCart/AddToCart'
import Loading from '@/app/loading'

export default function WishlistPage() {
  const { wishlistData, isLoadingList, getWishlist, setWishlistData } = useContext(WishlistContext)
  const [removingId, setRemovingId] = useState<null | string>(null)


  useEffect(() => {
    if (!wishlistData || !wishlistData.data) {
      getWishlist()
    }
  }, []); 

  async function removeWishlistItem(productId: string) {
    setRemovingId(productId)
    try {
      const response = await fetch(`/api/wishlist/${productId}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to remove item')
      }

      const data: WishlistResponse = await response.json()
      if (data.status === 'success') {
        toast.success('Product removed from wishlist')
        getWishlist() 
      }
    } catch (error) {
      toast.error('Failed to remove item')
    } finally {
      setRemovingId(null)
    }
  }

  if (isLoadingList || !wishlistData) {
    return <Loading />
  }

  return (
    <div className="container mx-auto py-6 px-6">
      <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
      <p className="text-muted-foreground mt-1">
        {wishlistData?.count || 0} Items In Your Wishlist
      </p>

      {wishlistData?.data && wishlistData.data.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-4">
            {wishlistData.data.map((wishlistItem: any) => (
              <div key={wishlistItem._id} className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card">
                <Image 
                  src={wishlistItem.imageCover} 
                  alt={wishlistItem.title} 
                  className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28" 
                  width={300} 
                  height={300} 
                />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                        {wishlistItem.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {wishlistItem.brand?.name} . {wishlistItem.category?.name}
                      </p>
                    </div>
                    <div className="text-right font-semibold">
                      {wishlistItem.price} EGP
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className='flex items-center gap-1'>
                      <MyStarIcon />
                      <p className="text-sm">({wishlistItem.ratingsAverage})</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.preventDefault()
                          removeWishlistItem(wishlistItem._id)
                        }} 
                        className="text-sm cursor-pointer flex text-destructive hover:underline items-center gap-1"
                        disabled={removingId === wishlistItem._id}
                      >
                        {removingId === wishlistItem._id ? <Loader className='animate-spin size-4' /> : null}
                        Remove
                      </button>
                      <AddToCart 
                        productId={wishlistItem._id} 
                        onAddSuccess={() => removeWishlistItem(wishlistItem._id)} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex min-h-[50vh] items-center justify-center flex-col">
          <h2 className='text-2xl my-4'>Your Wishlist Is Empty..!</h2>
          <Link href="/products">
             <Button>Add Products to Wishlist</Button>
          </Link>
        </div>
      )}
    </div>
  )
}




