import { ProductI } from '@/interfaces';
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import MyStarIcon from '@/components/myStarIcon/myStarIcon';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import AddToCart from '@/components/addToCart/AddToCart'
import AddToWishlist from '@/components/addToWishlist/AddToWishList';

export default async function Products() {
const response = await fetch ('https://ecommerce.routemisr.com/api/v1/products')
const {data:products}:{data:ProductI[]} = await response.json()
console.log(products);

  return <>
  <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-10'>
    {products.map((products) => <div key={products.id}>

  <Card className=' '>
    <Link href={'/products/'+ products.id}>
  <CardHeader>
    <Image src={products.imageCover} className='w-full' alt='' width={300} height={300} />
    <CardDescription>{products.brand.name}</CardDescription>
    <CardTitle>{products.title.split(' ',2).join(' ')}</CardTitle>
    <CardDescription>{products.category.name}</CardDescription>
    
  </CardHeader>

  <CardContent className=''>
    <div className='flex '>
<MyStarIcon/>
<MyStarIcon/>
<MyStarIcon/>
<MyStarIcon/>
<p>{products.ratingsAverage}</p>
    </div>
  <p className='pt-1'>Price : <span className='font-bold'>{products.price} </span>EGP</p>
  </CardContent>
  </Link>
  <CardFooter className='flex items-center pe-2'>
<AddToCart  productId={products._id}/>
  <AddToWishlist productId={products._id} />
</CardFooter>
  
</Card>
    </div>) }
  
</div>
  </>
}
