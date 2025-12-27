"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import React, { useState } from 'react'
import { Card } from "@/components/ui/card"
import {signIn} from 'next-auth/react'
import { useSearchParams } from "next/navigation"
import { Loader } from "lucide-react"
import Link from "next/link"


const formSchema = z.object({
  email:z.email('invalid email').nonempty('email is required'),
  password:z.string().nonempty('password is required').min(6,'min lenght is 6 chars')
})

type FormFields = z.infer<typeof formSchema>

export default function Login() {
const [isloading, setIsLoading] = useState(false)
let searchParams = useSearchParams()
console.log(searchParams.get('error'));

  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password:""
    },
  })

async function onSubmit(values:FormFields) {
  setIsLoading(true)
  const response =await signIn("credentials",{
    email:values.email,
    password:values.password,
    callbackUrl:'/',
    redirect:true
  })
    console.log(response)

    setIsLoading(false)
  }
  
  return <>
  <div className='flex flex-col justify-center items-center min-h-[75vh'>
<h1 className='my-3 text-2xl'>Login Now </h1>
  
  <Card className="w-sm p-5">
<Form {...form}>
  {searchParams.get('error') && <h2 className="text-red-500">{searchParams.get('error')}</h2>}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="nada@example.com" {...field} />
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
              <FormLabel>password</FormLabel>
              <FormControl>
                <Input  {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full cursor-pointer">{isloading && <Loader className="animate-spin"/>}Submit</Button>
      </form>
    </Form>


  </Card>
     <p className="pt-3 text-gray-500"> don't have an account ?<span className='text-blue-800 underline'><Link href={'/register'}> sign up</Link></span></p>
     <p><span className='text-blue-800 underline'><Link href={'/forgotpass'}>forgot password?</Link></span></p>
  </div>
  </>

}
