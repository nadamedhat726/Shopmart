import React from 'react'
import { Params } from 'next/dist/server/request/params';
import { BrandI, ProductI } from '@/interfaces';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import MyStarIcon from '@/components/myStarIcon/myStarIcon';
import AddToCart from '@/components/addToCart/AddToCart';
import AddToWishlist from '@/components/addToWishlist/AddToWishList';


export default async function BrandId({ params }: { params: Params }) {
    const { brandId } = await params
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/brands/' + brandId)
    const { data: brand }: { data: BrandI } = await res.json()
    const productRes = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`)
    const { data: products }: { data: ProductI [] } = await productRes.json()
    console.log(products);

    return <>
        <div className='min-h-screen '>
            <h1 className=' mb-0 text-4xl py-4 ps-4'> {brand.name}</h1>
            <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-2 mt-0 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-5 px-3">
                {products.map((product) => <div key={product.id} >

                    <Card className='p-2  overflow-hidden'>
                        <Link href={'/products/' + product._id}>
                            <Image className='w-full object-cover h-[300px] ' src={product.imageCover} alt='' width={200} height={200} />
                            <CardHeader>
                                <CardDescription>{product.brand.name}</CardDescription>
                                <CardTitle>{product.title.split(' ', 2).join(' ')}</CardTitle>
                                <CardDescription >{product.category.name}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className='flex'>
                                    <MyStarIcon />
                                    <MyStarIcon />
                                    <MyStarIcon />
                                    <MyStarIcon />
                                    <p>({product.ratingsAverage})</p>
                                </div>
                                <p className=' font-semibold'>Price:{product.price} EGP</p>
                            </CardContent>
                        </Link>
                        <CardFooter className="gap-2 pb-2 py-2">
                            <AddToCart productId={product._id} />
                            <AddToWishlist productId={product._id} />
                        </CardFooter>
                    </Card>
                </div>)}

            </div>
        </div>


    </>
}