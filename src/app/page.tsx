'use client'
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const session = useSession()
    console.log(session)
  return <>
  <div className="max-h-screen px-4 max-w-4xl mx-auto text-center sm:px-6 lg:px-8 py-20 ">
    { session.status == 'authenticated' && <h2>Hi {session.data.user.name}</h2> }
    <h1 className=" text-6xl  font-bold pt-10">Welcome to ShopMart</h1>
  <p className="py-6 text-xl max-w-3xl text-gray-600">Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.</p>
  <div className="flex gap-3 justify-center pt-4 text-lg pb-10 ">
    <Button className="py-6 px-10 bg-black font-semibold cursor-pointer "><Link href={'/products'}>Shop Now</Link></Button>
    <Button   className="py-6 px-10 bg-white cursor-pointer text-black border-2 font-semibold hover:bg-gray-100 border-black">
     <Link href={'/categories'}> Browse Categories</Link>
      </Button>
  </div>

</div>
  </>
    
  
}
