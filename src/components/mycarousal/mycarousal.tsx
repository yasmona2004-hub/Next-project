'use client'
import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay"
export default function Mycarousal({images,altContent}:{images:string[],altContent:string}) {
  return <>
    <Carousel opts={{loop:true}} plugins={[Autoplay({delay:1000})]}>
            <CarouselContent>
              {images.map((img,index) => (
                <CarouselItem key={index}>
                  <Image src={img} alt={altContent} width={300} height={300} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
  </>
}
