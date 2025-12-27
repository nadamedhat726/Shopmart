import { CategoryI } from '@/interfaces';
import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link';
export default async function Categories() {
  const res= await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`)
  const{data:categories}:{data:CategoryI[]}=  await res.json()
  
  return <>
  <div className=" py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5">
   
   {categories.map((category) => <div key={category._id} >
    <Link href={'/categories/'+category._id}>
      <Card className='h-[400] overflow-hidden'>
      <CardHeader>
        <Image src={category.image} alt='' height={200} width={200} className='w-full h-[300] ' />
      </CardHeader>
      <CardContent className='text-center font-bold pt-2 '>
        <p>{category.name}</p>
      </CardContent>
     
    </Card>
    </Link>
   
  </div>)}

  </div>

  </>
}

