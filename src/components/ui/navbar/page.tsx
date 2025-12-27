'use client'
import React, { useContext } from 'react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from 'next/link'
import { Badge } from "@/components/ui/badge"
import { Heart, Loader, ShoppingCartIcon, UserIcon } from 'lucide-react'
import { CartContext } from '@/components/context/CartContext'
import { WishlistContext } from '@/components/context/WishListContext'
import { signOut, useSession } from 'next-auth/react'



export default function Navbar() {
  const session = useSession()
  console.log(session)

  const { cartData, isLoading } = useContext(CartContext)
  const { wishlistData, isLoadingList } = useContext(WishlistContext)
  return <>
    <nav className='bg-gray-100/90 text-2xl font-semibold py-3 sticky top-0  z-30'>
      <div className='container mx-auto '>
        <div className="flex items-center justify-between">
          <h1><span className='font-bold me-1 p-1 text-white bg-black rounded '>S</span><Link href={'/'}>ShopMart</Link></h1>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/products">Products</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/brands">Brands</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/categories">Categories</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className='flex items-center gap-2'>

            {/* { session.status == 'authenticated' && <h2>Hi {session.data.user.name}</h2> } */}
            <DropdownMenu>
              <DropdownMenuTrigger><UserIcon /></DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
              { session.status == 'authenticated' ? 
<>
<Link href={'/profile'}> <DropdownMenuItem>Profile</DropdownMenuItem></Link>

                <DropdownMenuItem onClick={()=>signOut({
                  callbackUrl:'/'
                })}>Logout</DropdownMenuItem>
</>
:
<>
                <Link href={'/login'}> <DropdownMenuItem>Login</DropdownMenuItem></Link>
                <Link href={'/register'}><DropdownMenuItem>Register</DropdownMenuItem></Link>
</>
} 
              </DropdownMenuContent>
            </DropdownMenu>
            {
              session.status == 'authenticated' &&
              <div className='relative'>
                <Link href={'/cart'}> <ShoppingCartIcon />
                  <Badge className="absolute -top-2 -end-2 h-5 min-w-5 rounded-full px-1 font-mono">
                    {isLoading ? <Loader className='animate-spin' /> : cartData?.numOfCartItems}
                  </Badge>
                </Link>
              </div>
            }

            {
              session.status == 'authenticated' &&
              <div className='relative'>
                <Link href={'/wishlist'}> <Heart />
                  <Badge className="absolute -top-2 -end-2 h-5 min-w-5 rounded-full px-1 font-mono">
                    {isLoadingList ? <Loader className='animate-spin' /> : wishlistData?.count}
                  </Badge>
                </Link>
              </div>
            }

          </div>

        </div>
      </div>

    </nav>
  </>

}
