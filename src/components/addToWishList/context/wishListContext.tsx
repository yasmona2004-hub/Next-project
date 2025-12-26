'use client'
import React, { createContext, ReactNode,useEffect,useState } from 'react'
import { WishListResponse } from './../../../interfaces/wishList';
import { getUserToken } from '@/app/Helpers/getUserToken';
export const wishListContext= createContext<{
    wishListData:WishListResponse|null,
    setwishListData:(value:WishListResponse|null)=>void,
     isLoadingWish:boolean,
    setisLoadingWish:(value:boolean)=>void,
    getWishList:()=>void
}>({
    wishListData:null,
    setwishListData:()=>{ },
     isLoadingWish:false,
    setisLoadingWish:()=>{ },
    getWishList:()=>{ }

});

export default function WishListContextProvider({children}:{children:ReactNode}) {
    const [wishListData, setwishListData] = useState<WishListResponse|null>(null)
    const [ isLoadingWish, setisLoadingWish] = useState(false)
    async function getWishList() {
            const token =await getUserToken()

        setisLoadingWish(true)
         const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist',
      {
        headers:{
          token: token!
        }
      }
    )
    const data:WishListResponse = await response.json() 
    setwishListData(data)
    // console.log(data);
    setisLoadingWish(false)
    }
    useEffect(()=>{
        async function fetchWishlist() {
        await getWishList()
    }
    fetchWishlist()
    },[])
  return <wishListContext.Provider value={{wishListData,setwishListData, isLoadingWish,setisLoadingWish,getWishList}}>
    {children}
  </wishListContext.Provider>
}
