"use client"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {signIn} from 'next-auth/react'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from '@/components/ui/card'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'

const formSchema = z.object({
  email:z.email('Invalid Email').nonempty('Email is Required'),
  password:z.string('Invalid Password').nonempty('Password is Required')
})
type FormFields =z.infer<typeof formSchema>


export default function Login() {
  const [isLoading, setisLoading] = useState(false)
  const searchParams =useSearchParams()
  console.log(searchParams.get('error'));
  
  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password:''
    },
  })

   async function onSubmit(values: FormFields) {
    setisLoading(true)
   
   
    
    const response = await signIn('credentials',{
      email:values.email,
      password:values.password,
      callbackUrl:'/products',
      redirect:true
    })
    console.log(response)
    setisLoading(false)
  }




  return <>
  <div className="flex flex-col min-h-[75vh] items-center justify-center">
      <h1 className='text-2xl font-bold pb-2'>Login</h1>
      <Card className='p-5 w-sm'>
         <Form {...form}>
          {searchParams.get('error')&& <h2 className='text-red-500 mx-auto'>{searchParams.get('error')}</h2>}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="User@gmail.com" {...field} />
              </FormControl>
             
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
         
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input  {...field} type='password' />
              </FormControl>
             
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className='w-full cursor-pointer'> {isLoading&&<Loader2 className='animate-spin'/>} Submit</Button>
      </form>
    </Form>
    <div className="flex justify-between">
     <Link href={'/register'} className='mx-auto   border-b text-gray-400 border-gray-400'><p>Create Account</p></Link>
        <Link href={'/forgetPassword'} className='mx-auto  text-gray-400 border-b border-gray-400'><p>Forget Your Password? </p></Link>

    </div>
       


      </Card>
     
  </div>
  
  </>
}
