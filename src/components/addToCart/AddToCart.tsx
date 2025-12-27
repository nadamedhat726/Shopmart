'use client'
import React, { useContext, useState } from 'react'
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { Heart, HeartIcon, Loader, Loader2, LoaderIcon, ShoppingCartIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { CartContext } from '../context/CartContext'
import { AddToCartAction } from '@/app/(pages)/products/_action/addToCart.action'
import Link from 'next/link'
import HeartToggle from '../ui/hearttoggle'
import AddToWishlist from '../addToWishlist/AddToWishList'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function AddToCart({ productId ,onAddSuccess}: { productId: string ,onAddSuccess?: () => void}) {


let {getCart,setCartData} = useContext(CartContext)
    const [isLoading, setIsLoading] = useState(false)

    const session=useSession()

const router=useRouter()

    async function addProductToCart() {

if (session.status == 'authenticated'){
        setIsLoading(true)
        const data=await AddToCartAction(productId)
        data.status == ('success') && toast.success('product added successfully')
        if (onAddSuccess) {
            onAddSuccess();
          }
        setCartData(data)
        // getCart
        setIsLoading(false)
    }else{
router.push('login')
    }
    }
    return <>
        
            <Button onClick={addProductToCart} className='grow cursor-pointer'> {isLoading ? <LoaderIcon
                className='animate-spin' /> :
                <ShoppingCartIcon className='text-white' />} Add To Cart</Button>
    </>
}
