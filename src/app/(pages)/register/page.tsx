"use client"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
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
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import Link from 'next/link'

const signupSchema = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.email("Invalid email").nonempty("Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rePassword: z.string().nonempty("Confirm your password"),
  phone: z.string()
    .regex(/^[0-9]{10,15}$/, "Invalid phone number")
    .nonempty("Phone number is required")
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"]
});
type SignupFields = z.infer<typeof signupSchema>;
export default function Register() {
  const form = useForm<SignupFields>({
  resolver: zodResolver(signupSchema),
  defaultValues: {
    name: "",
    email: "",
    password: "",
    rePassword: "",
     phone: ""
  },
});
const [IsLoading, setIsLoading] = useState(false)
async function onSubmit(values: SignupFields) {
  console.log(values);
  
  setIsLoading(true);
  try {
      const payload = {
      ...values, 
      rePassword: values.rePassword,
    };
   
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Something went wrong');


    window.location.href = '/login';
  } catch (error:any ) {
    toast.error(error.message);
  } finally {
    setIsLoading(false);
  }
}
return <>
   <div className="flex flex-col min-h-[75vh] items-center justify-center">
        <h1 className='text-2xl font-bold pb-2'>Register</h1>
        <Card className='p-5 w-sm'>
  <Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
    <FormField
      control={form.control}
      name="name"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Name</FormLabel>
          <FormControl>
            <Input {...field} placeholder="Your Name" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
      control={form.control}
      name="email"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input {...field} placeholder="user@example.com" />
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
            <Input type="password" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
      control={form.control}
      name="rePassword"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Confirm Password</FormLabel>
          <FormControl>
            <Input type="password" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
  control={form.control}
  name="phone"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Phone Number</FormLabel>
      <FormControl>
        <Input {...field} placeholder="01012345678" />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

    <Button type="submit" className="w-full" disabled={IsLoading}>
      {IsLoading && <Loader2 className="animate-spin mr-2" />} 
      Register</Button>
  </form>
  </Form>
    </Card>
 <p className="pt-3 text-gray-500">If you already have an account,<span className='text-blue-800 underline'><Link href={'/login'}>sign in</Link></span> Now</p>
  </div>
  
  </>
}