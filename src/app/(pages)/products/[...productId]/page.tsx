import { ProductI } from '@/interfaces'
import { Params } from 'next/dist/server/request/params'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import React from 'react'
import Image from 'next/image'
import Products from '../page'
import MyStarIcon from '@/components/myStarIcon/myStarIcon'
import { HeartIcon, ShoppingCartIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Autoplay from 'embla-carousel-autoplay'
import ProductSlider from '@/components/productSlider/productSlider'
import AddToCart from '@/components/addToCart/AddToCart'
import AddToWishlist from '@/components/addToWishlist/AddToWishList'


export default async function ProductDetails({params} : {params:Params}) {
let {productId}=await params

const response = await fetch ('https://ecommerce.routemisr.com/api/v1/products/'+ productId)
const {data:product}:{data:ProductI} = await response.json()
console.log(product);
  return <>
  <div className=' py-25'>
  <Card className='grid md:grid-cols-2 items-center justify-around w-1/2 mx-auto px-5 '>
  <div >
<ProductSlider images={product.images} altContent={product.title}/>
</div>
<div>
    <CardHeader className='gap-3'>
    <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle className='font-bold'>{product.title}</CardTitle>
    <CardDescription className='font-semibold text-black'>{product.description}</CardDescription>
  </CardHeader>

  <CardContent className=''>
    <CardDescription className='py-3'>{product.category.name}</CardDescription>
    <div className='flex gap-1'>
   <MyStarIcon/>
   <MyStarIcon/>
   <MyStarIcon/>
   <MyStarIcon/>
   <MyStarIcon/>
   <p>{product.ratingsQuantity}</p>
      </div>
      <div className='mt-3 flex justify-between'>
        <p>Price: <span className='font-bold'>{product.price}</span> EGP</p>
        <p>Quantity: <span className='font-bold'>{product.quantity}</span> Pieces</p>
      </div>
  </CardContent >
  <CardFooter>
  <AddToCart  productId={product._id}/>
    <AddToWishlist productId={product._id} />
    </CardFooter>
</div>
</Card>
</div>
  </>
}
