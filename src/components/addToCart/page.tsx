"use client";
import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { LoaderCircle, ShoppingCartIcon } from "lucide-react";
import toast from "react-hot-toast";
import { CartContext } from "./cartContext/cartContext";
import { addToCartAction } from "@/app/(pages)/products/_action/addtocart.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function AddToCart({ productId ,onAddSuccess}: { productId: string ,onAddSuccess?: () => void}) {

  const [isLoading, setisLoading] = useState(false)
  const {setCartData}=useContext(CartContext)
  const session = useSession()
  const router =useRouter()
  async function addProductToCart() {
    if(session.status=='authenticated'){
       setisLoading(true)

   const data=await addToCartAction(productId)
   
    if(data.status=='success'){
      toast.success("Product Added successfully");
      if (onAddSuccess) {
            onAddSuccess();
          }
    }
     setCartData(data)
    // await getCart()
    setisLoading(false)
    } else{
      router.push('/login')
      
    }
   
  }
  return (
    <>
     
        <Button className="grow " onClick={addProductToCart}>
          {isLoading? <LoaderCircle className="animate-spin"/>:<ShoppingCartIcon />} Add To Cart
        </Button>
      
    </>
  );
}
