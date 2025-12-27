import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import Image from 'next/image'
import { BrandI } from '@/interfaces'
import Link from 'next/link'

export default async function Brand() {
    const res= await fetch('https://ecommerce.routemisr.com/api/v1/brands')
    const {data:brands}:{data:BrandI[]} =await res.json()
  
  return <>
<div className=" py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5">
  {brands.map((brand)=>  <div key={brand._id}>

<Link href={'/brands/'+brand._id}>
    <Card className=' hover:shadow-lg transition-shadow duration-300'>
  <CardHeader>
    <Image src={brand.image} alt='' height={200} width={200} className='w-full' />
  </CardHeader>
  <CardContent className='text-center font-bold'>
    <p>{brand.name}</p>
  </CardContent>
 
</Card>
</Link>
</div>
  )}

  </div>

  </>
}
  
  


