import React from 'react'
import { ProductI } from '@/interfaces';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import MyStarIcon from '@/components/mystaricon/mystaricon';

import Footer from '@/components/footer/page';
import AddToCart from '@/components/addToCart/page';
import AddToWishList from '@/components/addToWishList/page';
export default async function Products() {
   const response= await    fetch('https://ecommerce.routemisr.com/api/v1/products')
  const {data:Products}:{data:ProductI[]} =await response.json()
  
  
  return <>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 py-5 px-5">
 {Products.map((product)=><div key={product.id} >
    <Card>
 <Link href={'/products/'+product._id}>
 
 <Image className='w-full object-contain h-[300]' src={product.imageCover} alt={product.title} width={200} height={200} />

  <CardHeader>
    <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle>{product.title.split(' ',2).join(' ')}</CardTitle>
    <CardDescription >{product.category.name}</CardDescription>
  </CardHeader>
  <CardContent>
    <div className='flex'>
    <MyStarIcon/>
    <MyStarIcon/>
    <MyStarIcon/>
    <MyStarIcon/>
      <p>({product.ratingsAverage})</p>
    </div>
    <p className=' font-semibold'>Price:{product.price} EGP</p>
  </CardContent>
 </Link>
  <CardFooter className="gap-2 pb-2 py-2">
     <AddToCart productId={product._id}/>
      <AddToWishList productId={product._id} />
  </CardFooter>

</Card>
</div>)}

</div>
<Footer/>

  </>
}
