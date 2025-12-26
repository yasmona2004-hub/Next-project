import React from "react";

import { ProductI } from "@/interfaces";
import { Params } from "next/dist/server/request/params";
import AddToWishList from "@/components/addToWishList/page";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import MyStarIcon from "@/components/mystaricon/mystaricon";
import Mycarousal from "@/components/mycarousal/mycarousal";
import AddToCart from "@/components/addToCart/page";

export default async function ProductDetails({ params }: { params: Params }) {
  const { productid } = await params;
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products/" + productid
  );
  const { data: product }: { data: ProductI } = await res.json();
  return (
    <>
      <div className="min-h-screen  items-center flex justify-center  ">
        <Card className="grid md:grid-cols-2 items-center  w-1/2 ">
        <Mycarousal images={product.images} altContent={product.title}/>

          <div>
            <CardHeader>
              <CardDescription>{product.brand.name}</CardDescription>
              <CardTitle>{product.title}</CardTitle>
              <CardDescription className="text-black py-3 text-lg">
                {product.description}
              </CardDescription>

              <CardDescription>{product.category.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex">
                <div className="flex py-2">
                  <MyStarIcon />
                  <MyStarIcon />
                  <MyStarIcon />
                  <MyStarIcon />
                </div>
                <p>({product.ratingsAverage})</p>
              </div>
              <p className=" font-semibold">Price:{product.price} EGP</p>
              <p className=" font-semibold">Quantity:{product.quantity}</p>
            </CardContent>
             <CardFooter className="gap-2 pb-2 py-2">
     <AddToCart productId={product._id}/>
      <AddToWishList productId={product._id} />
  </CardFooter>
          </div>
        </Card>
      </div>

      
    </>
  );
}
