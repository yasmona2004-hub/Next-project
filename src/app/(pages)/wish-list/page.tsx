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
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/wishlist/${productId}`,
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

  return (
  <>
    {isLoadingWish || typeof wishListData?.data[0] === 'string' ? (
      <Loading />
    ) : (
      <div className="container mx-auto py-6 px-4"> 
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Your Wishlist</h1>
        <p className="text-muted-foreground mt-1 text-sm">{wishListData?.count} Items In Your Wishlist</p>
        
      
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
  {wishListData?.data.map((product) => (
    <div key={product._id} className="flex items-center gap-3 rounded-xl border p-3 shadow-sm bg-card md:p-4 md:gap-4 overflow-hidden">
      
      <div className="relative h-20 w-20 flex-shrink-0 md:h-28 md:w-28">
        <Image 
          src={product.imageCover} 
          alt={product.title} 
          fill 
          className="rounded-lg object-cover" 
        />
      </div>

      <div className="flex-1 min-w-0"> 
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm md:text-lg line-clamp-1 md:line-clamp-2 leading-tight truncate md:whitespace-normal">
              {product.title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5 truncate">
              {product.brand?.name} • {product.category?.name}
            </p>
          </div>
          
          <button 
            onClick={() => removeListItem(product._id)} 
            className="text-destructive flex-shrink-0"
            aria-label="remove"
          >
            {removingId === product._id ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <TrashIcon className="h-4 w-4 md:h-5 md:w-5" />
            )}
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-bold text-xs md:text-base whitespace-nowrap">
              {product.price} EGP
            </div>
            <div className='hidden sm:flex items-center gap-0.5 mt-1'>
              <MyStarIcon /> 
              <span className="text-[10px] md:text-xs text-muted-foreground">({product.ratingsAverage})</span>
            </div>
          </div>
          
          <div className="scale-75 origin-right md:scale-100 flex-shrink-0">
            <AddToCart productId={product._id} onAddSuccess={() => removeListItem(product._id)} />
          </div>
        </div>
      </div>
    </div>
  ))}
</div>
      </div>
    )}
  </>
);
}
