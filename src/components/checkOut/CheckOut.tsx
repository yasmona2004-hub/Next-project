'use client'
import React, { useRef } from 'react'
import { Button } from '../ui/button'
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
   DialogFooter,DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getUserToken } from '@/app/Helpers/getUserToken'
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
export default function CheckOut({cartId}:{cartId:string}) {
    const [isLoadingOrder, setIsLoadingOrder] = useState(false)
    const detailsInput=useRef<HTMLInputElement|null> (null)
    const cityInput=useRef<HTMLInputElement|null> (null)
    const phoneInput=useRef<HTMLInputElement|null> (null)
    

    async function checkOutSession() {
  const details = detailsInput.current?.value;
  const city = cityInput.current?.value;
  const phone = phoneInput.current?.value;

  if (!details || !city || !phone) {
    return toast.error("Please fill in all shipping details first!");
  }

  const shippingAddress = { details, city, phone };
  const token = await getUserToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/orders/checkout-session/${cartId}?url=${process.env.NEXT_URL}`,
    {
      method: 'POST',
      body: JSON.stringify({ shippingAddress }),
      headers: {
        token: token!,
        'content-type': 'application/json'
      }
    }
  );

  const data = await response.json();

  if (data.status == 'success') {
    window.location.href = data.session.url;
  }
}













      async function addAddress() {
         const token = await getUserToken()
          const shippingAddress = {
        name: "Home",
        details: detailsInput.current?.value,
        city: cityInput.current?.value,
        phone: phoneInput.current?.value,
    };
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/addresses`, {
        method: 'POST',
        body: JSON.stringify(shippingAddress),
        headers: {
            token:token!, 
            'content-type': 'application/json'
        }
    });
    return await response.json();


}





async function createCashOrder() {
    const details = detailsInput.current?.value;
    const city = cityInput.current?.value;
    const phone = phoneInput.current?.value;

    if (!details || !city || !phone) {
        return toast.error("All fields are required!");
    }

    setIsLoadingOrder(true);
    
    const addressData = await addAddress();
    const token = await getUserToken();

    if (addressData?.status === 'success') {
        const shippingAddress = { details, city, phone };

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${cartId}`, {
            method: 'POST',
            body: JSON.stringify({ shippingAddress }),
            headers: {
                token: token!,
                'content-type': 'application/json'
            }
        });

        const data = await response.json();
        if (data.status === 'success') {
            toast.success("Order Created Successfully!");
            window.location.href = '/allorders';
        }
    }
    
    setIsLoadingOrder(false);
}








  return <>
 
   <Dialog>
      <form>
        <DialogTrigger asChild>
           <Button className="w-full text-sm mt-4">Proceed to Checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Address</DialogTitle>
            <DialogDescription>
              Add a shipping address for your deliveries.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label>City</Label>
              <Input ref={cityInput} id="city"  />
            </div>
            <div className="grid gap-3">
              <Label>Details</Label>
              <Input ref={detailsInput} id="details" />
            </div>
             <div className="grid gap-3">
              <Label>Phone Number</Label>
              <Input ref={phoneInput} id="phone" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={()=>checkOutSession()}>Visa</Button>
            <Button type="button" onClick={() => createCashOrder()} >
                        {isLoadingOrder?<Loader2 className='animate-spin'/>:'Cash'}</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  </>
}
