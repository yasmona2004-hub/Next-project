'use client'
import Loading from '@/app/loading'
import { wishListContext } from '@/components/addToWishList/context/wishListContext'
import React, { useContext,useState,useEffect } from 'react'
import Image from 'next/image'
import MyStarIcon from '@/components/mystaricon/mystaricon';
import { WishListResponse } from '@/interfaces'
import toast from "react-hot-toast";
import { Loader2, TrashIcon } from 'lucide-react'
import AddToCart from '@/components/addToCart/page'
import { getUserToken } from '@/app/Helpers/getUserToken'


export default function WishList() {
  
  const {wishListData,isLoadingWish,getWishList,setwishListData}=useContext(wishListContext)
  useEffect(() => {
  if (!wishListData || typeof wishListData?.data[0] === 'string') {
    getWishList()
  }
}, [wishListData, getWishList])
        // if(typeof wishListData?.data[0]=='string' || wishListData==null){getWishList()}
          const [removingId, setremovingId] = useState<null|string>(null)
         
        async function removeListItem(productId:string){
        const token =await getUserToken()
          setremovingId(productId)
          const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist/'+productId,
            {
              method:'Delete',
              headers:{
                token:token! }
            })
            const data:WishListResponse = await response.json()
            if(data.status=='success'){
              toast.success('Product Deleted Successfully')
              setwishListData(data)

            }
            setremovingId(null)
        }

  return <>
        {isLoadingWish||typeof wishListData?.data[0]=='string'?<Loading/>:
        <div className="container mx-auto py-6 px-6 ">
        <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
        <p className="text-muted-foreground mt-1">{wishListData?.count} Items In Your Wishlist</p>
        <div className="mt-6">
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
              {wishListData?.data.map((product)=> <div key={product._id} className="flex  gap-4  rounded-xl border p-4 shadow-sm bg-card">
               
                <Image src={product.imageCover} 
                                alt={product.title} className="  rounded-lg object-cover md:w-28 md:h-28 " width={300} height={300}
                                />
               
               
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                          {product.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {product.brand?.name} .{ product.category?.name} 
                        </p>
                      </div>
                      <div className="text-right">
                      <button onClick={()=>removeListItem(product._id)} className="text-sm mx-auto cursor-pointer flex text-destructive hover:underline items-center"aria-label="remove">
                        {removingId==product._id && <Loader2 className="animate-spin"/>}
                        <TrashIcon/></button>
                      
                      </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                        <div className="flex flex-col gap-2">
                        <div className="font-semibold">
                        { product.price} EGP
                        </div>
                          <div className='flex'>
                            <MyStarIcon/>
                            <MyStarIcon/>
                            <MyStarIcon/>
                            <MyStarIcon/>
                              <p>({product.ratingsAverage})</p>
                            </div>
                        </div>
                       
                            
                             
                             <div>
                              <AddToCart productId={product._id} onAddSuccess={() => removeListItem(product._id)}/>
                                </div>
                 
                           
                        
                        

                 
                </div>

                </div>
              </div> )}
                 
              
            </div>


            
             </div>

             </div>}
  
        
  </>
}
