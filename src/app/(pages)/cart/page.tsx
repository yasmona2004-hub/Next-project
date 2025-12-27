
'use client'
import React, { useContext,useState,useEffect } from "react";
import CheckOut from "@/components/checkOut/CheckOut";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {  Loader2,  ShoppingCartIcon, Trash2 } from "lucide-react";
import { CartContext } from "@/components/addToCart/cartContext/cartContext";
import { CartResponse } from "@/interfaces/cart";
import toast from "react-hot-toast";
import Link from "next/link";
import Loading from "@/app/loading";
import { getUserToken } from "@/app/Helpers/getUserToken";
export default function Cart() {
        const{cartData,isLoading,getCart,setCartData} =useContext(CartContext)
        const [removingId, setremovingId] = useState<null|string>(null)
        const [isUpdating, setisUpdating] = useState<null|string>(null)
        const [isClearing, setisClearing] = useState<boolean>(false)
  

useEffect(() => {
 
  const needsFetch = cartData === null || 
    (cartData?.data?.products?.[0]?.product && typeof cartData.data.products[0].product === 'string')
  
  if (needsFetch) {
    getCart()
  }
}, [cartData, getCart])

        async function removeCartItem(productId:string){
          const token =await getUserToken()
          setremovingId(productId)
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/`+productId,
            {
              method:'Delete',
              headers:{
                token:token!
              }
            })
            const data:CartResponse = await response.json()
            if(data.status=='success'){
              toast.success('Product Deleted Successfully')
              setCartData(data)
            }
            setremovingId(null)
        }

         async function updateCartItem(productId:string ,count:number){
          const token =await getUserToken()

          setisUpdating(productId)
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/`+productId,
            {
              method:'PUT',
              body:JSON.stringify({count}) ,
              headers:{
                token: token!
                 ,'content-type':'application/json'
              }
            })
            const data:CartResponse = await response.json()
            if(data.status=='success'){
              toast.success('Product Quantity Updated Successfully')
              setCartData(data)
            }
            setisUpdating(null)
        }

           async function clearCart(){
          const token =await getUserToken()

          setisClearing(true)
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/`,
            {
              method:'DELETE',
              headers:{
                token: token!
                ,'content-type':'application/json'
              }
            })
            const data:CartResponse = await response.json()
            console.log(data);
            if(data.message=='success'){
              toast.success('Product Quantity Updated Successfully')
              setCartData(null)
            }
            setisClearing(false)
        }

        






if (isLoading && !cartData) return <Loading />;
// isLoading||  typeof cartData?.data.products[0]?.product=='string'? <Loading/>:



  return (
    <>
     {isLoading||typeof cartData?.data.products[0]?.product=='string'?<Loading/> : cartData?.numOfCartItems ! > 0?
    
        <div className="container mx-auto py-6 px-6">
        <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
        <p className="text-muted-foreground mt-1">{cartData?.numOfCartItems} Items In Your Cart</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-start mt-6">
          {/* items details */}
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data.products.map((item)=>     <div key={item._id} className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card">
                <Image src={item.product.imageCover} 
                alt={item.product.title} className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28 " width={300} height={300}
                />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                          {item.product.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.product.brand.name } <span> . </span>
                          {item.product.category.name }
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          {item.price}EGP
                        </div>
                      </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button aria-label="decrease" disabled={item.count==1} onClick={()=>updateCartItem(item.product.id,item.count-1)} className="size-8 rounded-lg border hover:bg-accent">
                      -
                    </button>
                    <span className="w-6 text-center font-medium"> {isUpdating==item.product.id?<Loader2 className="animate-spin"/>:item.count}  </span>
                    <button aria-label="increase" onClick={()=>updateCartItem(item.product.id,item.count+1)} className="size-8 rounded-lg boreder hover:bg-accent border">
                      +
                    </button>
                  </div>
                  
                  <button  onClick={()=>removeCartItem(item.product._id)} className="text-sm cursor-pointer flex text-destructive hover:underline items-center"
                      aria-label="remove">
                        {removingId==item.product.id && <Loader2 className="animate-spin"/>}
                        Remove</button>
                </div>

                </div>
              </div>  )}
              
            </div>


            {/* order summary */}
            <div className="lg:col-span-1 sticky top-18">
              <div className="rounded-xl border p-5 shadow-sm">
                <h2 className="text-lg font-semibold ">Order Summary </h2>
                <div className="mt-4 space-y-2">

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Subtotal: {cartData?.numOfCartItems} items
                    </span>
                    <span className="font-semibold" > {cartData?.data.totalCartPrice} EGP </span>
                  </div>

                  <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                  </div>
                  <div className="my-4 border-t">
                    <div className="flex items-center justify-between pt-3">
                      <span className="text-base font-semibold ">Total</span>
                      <span className="text-base font-bold">{cartData?.data.totalCartPrice} EGP</span>
                    </div>
                    {cartData?.cartId && <CheckOut cartId={cartData.cartId} />}
                    <Button className="w-full text-sm mt-2"><Link href={'/products'}>Continue Shopping</Link></Button>
                  </div>
                  <Button variant={'outline'} onClick={()=>clearCart()} className="mt-2 ms-auto text-destructive hover:text-destructive flex"> <Trash2/> Clear Cart </Button>
                </div>
              </div>


            </div>
             </div>
             </div> : 
    <div className="min-h-screen container flex justify-center items-center ">
           <div className="flex flex-col ">
                 <div className="content  w-2xl flex justify-center pb-5">
              <h1 className="text-4xl">Empty Shopping Cart</h1> <ShoppingCartIcon/>
              </div>
              
              <Button className=" text-lg mt-2 py-6 px-12 mx-auto"> <Link href={'/products'}> Go Shopping  </Link>  </Button>

           </div>
           
              

    </div> }
   
    </>
  );
}