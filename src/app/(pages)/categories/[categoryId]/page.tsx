
import React from 'react'
import { CategoryI, ProductI } from '@/interfaces';
import { Params } from 'next/dist/server/request/params';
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
import MyStarIcon from '@/components/mystaricon/mystaricon';
import AddToCart from '@/components/addToCart/page';
import AddToWishList from '@/components/addToWishList/page';

export default async function CategoryId({params}:{params:Params}) {
    const {categoryId}=await params
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories/'+categoryId)
    const {data:category}:{data:CategoryI}=await response.json()
    const productsOfCategory =await fetch(`https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`)
    const {data:products}:{data:ProductI[]}=await productsOfCategory.json()
    console.log(category,products);
    
    return <>
        <div className='min-h-screen  px-3'>
     <h1 className=' mb-0 text-4xl py-4 ps-4'> {category.name}</h1>
     <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-2 mt-0 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-5 px-3">
 {products.map((product)=><div key={product._id} >
  
    <Card className='p-2  overflow-hidden'>
 <Link href={'/products/'+product._id}>
 <Image className='w-full object-cover h-[300px] ' src={product.imageCover} alt='' width={200} height={200} />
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
  </div>
    </>
}
