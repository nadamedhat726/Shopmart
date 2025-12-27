'use client'
import React from 'react'
import Autoplay from 'embla-carousel-autoplay'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Products from '@/app/(pages)/products/page'
import Image from 'next/image'



export default function ProductSlider({images , altContent}:{images:string[],altContent:string}) {
  return <>
      <Carousel opts={{
    loop:true
  }}
  plugins={[
        Autoplay({
          delay: 1000,
        }),
]}>
  <CarouselContent>

    {images.map((img,index)=><CarouselItem key={index}><Image src={img}  alt={altContent} width={300} height={300} /></CarouselItem>)}
    
  </CarouselContent>

</Carousel>
 </>
}
