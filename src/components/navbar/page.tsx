'use client'
import React, { useContext, } from 'react'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { HeartIcon, Loader, ShoppingCartIcon, User2Icon } from 'lucide-react';
import { Badge } from "@/components/ui/badge"
import { CartContext } from '../addToCart/cartContext/cartContext';
import { wishListContext } from '../addToWishList/context/wishListContext'
import { signOut, useSession } from 'next-auth/react'
export default function Navbar() {
  const {cartData,isLoading}=useContext(CartContext)
  const {wishListData,isLoadingWish}=useContext(wishListContext)
        const session= useSession()
        // console.log(session);
        
  return <>
 <nav className='bg-muted shadow font-semibold px-6 py-3 sticky top-0 z-50'>
  <div className="container  mx-auto">
  <div className=" flex items-center justify-between">
  <h1 className='font-bold'> <Link href={'/'}> <span className='bg-black hidden md:inline text-white py-1 px-3 font-bold rounded-lg'>S</span> ShopMart</Link></h1>
   <NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem >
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
<div className="flex gap-2">
  {/* {session.status=='authenticated'&&<h2>Hi {session.data.user.name}</h2>} */}
  <DropdownMenu>
  <DropdownMenuTrigger><User2Icon/></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    {session.status=='authenticated'?  <>
    <Link href={'/profile'}> <DropdownMenuItem >Profile </DropdownMenuItem></Link>
    <DropdownMenuItem onClick={()=>signOut({callbackUrl:'/'})}>Logout</DropdownMenuItem>
    </>: <>
    <Link href={'/login'}> <DropdownMenuItem>Login </DropdownMenuItem></Link>
   <Link href={'/register'}> <DropdownMenuItem>Register </DropdownMenuItem></Link>
    </>}
  
   
   
    
   
  </DropdownMenuContent>
</DropdownMenu>
{session.status=='authenticated'&& <div className='flex gap-2'>
  <Link href={'/cart'}>
<div className='relative'>
  <ShoppingCartIcon />
  <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums absolute -top-3 -end-3">
          {isLoading? <Loader className='animate-spin'/> : cartData?.numOfCartItems}
        </Badge>
</div>
</Link>
<Link href={'/wish-list'}>
<div className='relative'>
  <HeartIcon/>
  <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums absolute -top-3 -end-3">
          {isLoadingWish?<Loader className='animate-spin'/> :wishListData?.count}
        </Badge>
</div>


</Link>

  </div>}

</div>
  </div>
  </div>
 </nav>
  </>
}
