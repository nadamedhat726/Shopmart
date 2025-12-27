import { ProductI } from '@/interfaces';
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from 'next/image';
import MyStarIcon from '@/components/myStarIcon/myStarIcon';
import Link from 'next/link';
import AddToCart from '@/components/addToCart/AddToCart';
import AddToWishlist from '@/components/addToWishlist/AddToWishList';

interface PageProps {
  params: Promise<{ categoryId: string[] }>;
}

export default async function CategoryPage(props: PageProps) {
  
  const { categoryId } = await props.params;

  let products: ProductI[] = [];
  let categoryName = "Category Products";

  try {

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products?category[in]=${categoryId}`,
      { cache: 'no-store' }
    );
    const resData = await response.json();
    products = resData.data || [];


    if (products.length > 0 && products[0].category) {
      categoryName = products[0].category.name;
    }
  } catch (error) {
    console.error("Fetch Error:", error);
  }

  return (
    <div className="container mx-auto px-4 min-h-screen pb-10">
      <h1 className="text-4xl font-bold py-8 ps-2 border-b mb-6">{categoryName}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products && products.length > 0 ? (
          products.map((product) => (
            <div key={product._id}>
              <Card className="h-full flex flex-col justify-between hover:shadow-lg transition-shadow border rounded-xl overflow-hidden bg-white">
                <Link href={'/products/' + product.id}>
                  <CardHeader className="p-0">
                    <div className="relative h-64 w-full bg-gray-50">
                      <Image
                        src={product.imageCover}
                        fill
                        className="object-contain p-4"
                        alt={product.title}
                        priority={false}
                      />
                    </div>
                  </CardHeader>

                  <CardContent className="p-4">
                    <CardDescription className="text-xs font-medium text-blue-600 uppercase">
                      {product.brand?.name || 'Brand'}
                    </CardDescription>
                    <CardTitle className="text-base font-bold line-clamp-1 mt-1">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-gray-500 mt-1">
                      {product.category?.name}
                    </CardDescription>
                    
                    <div className="flex items-center gap-1 mt-3">
                      <MyStarIcon />
                      <span className="text-sm font-semibold text-gray-700">
                        {product.ratingsAverage}
                      </span>
                    </div>
                    
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-xl font-bold text-gray-900">{product.price}</span>
                      <span className="text-sm font-medium text-gray-500">EGP</span>
                    </div>
                  </CardContent>
                </Link>

                <CardFooter className="p-4 pt-0 flex items-center gap-2">
                  <div className="flex-1">
                    <AddToCart productId={product._id} />
                  </div>
                  <AddToWishlist productId={product._id} />
                </CardFooter>
              </Card>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-gray-50 rounded-xl border-2 border-dashed">
            <p className="text-gray-500 text-xl font-medium">No products found in this category.</p>
            <Link href="/categories" className="text-blue-600 hover:underline mt-4 inline-block">
              Back to all categories
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}












