import { CartResponse } from "@/interfaces/cart";
import { NextResponse } from "next/server";
import { getUserToken } from "@/app/Helpers/getUserToken";
export async function GET(){
        const token =await getUserToken()
  
     const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/cart",
          {
            headers: {
              token:token! 
            },
          }
        );
        const data:CartResponse = await response.json();
        return NextResponse.json(data)
}