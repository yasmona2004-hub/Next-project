'use client'
import { HeartIcon, Loader2 } from 'lucide-react'
import { useState,useContext } from 'react'
import toast from 'react-hot-toast'
import { wishListContext } from './context/wishListContext'
import { getUserToken } from '@/app/Helpers/getUserToken'
import { AddToWishlistAction } from '@/app/(pages)/products/_action/addTowishlist.action'
export default function AddToWishList({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false)
  const {getWishList,wishListData}= useContext(wishListContext)
  
  
          async function AddProductToWishList(){
            const token =await getUserToken()

    setIsLoading(true)

        
     const data=await AddToWishlistAction(productId)
    if(data.status=='success')
     {toast.success(' Added Successfully To Your Whishlist')
     
     }
    setIsLoading(false)
    await getWishList()
    console.log(data);
    
  }
  return <>
    {isLoading?<Loader2 className='animate-spin'/>: <HeartIcon  onClick={()=>AddProductToWishList()} />}


    
   
  </>
}
