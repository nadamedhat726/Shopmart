'use client'
import React from 'react'

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import toast from "react-hot-toast";
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
const forgotSchema = z.object({
  email: z.string().email("Invalid email").nonempty("Email is required"),
});

type ForgotFields = z.infer<typeof forgotSchema>;
export default function ForgetPassword() {
    const router = useRouter();
     const [isLoading, setIsLoading] = useState(false);
  const form = useForm<ForgotFields>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotFields) {
    setIsLoading(true);
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email }),
      });
      const data = await res.json();
      console.log(data);
      
      if (!res.ok) throw new Error(data.message || JSON.stringify(data));

      toast.success(data.message); 
        router.push(`/reset?email=${values.email}`);

    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }
  return <>
   <div className="flex flex-col min-h-[75vh] my-5 items-center justify-center ">
        <h1 className='text-2xl font-bold pb-2'>Make A New Password</h1>
        <Card className='p-5 w-sm'>
  <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} placeholder="your@email.com" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button  className='w-full' type="submit" disabled={isLoading}>
          {isLoading?<Loader2/>:'Send Reset Code'}
          </Button>
      </form>
    </Form>
    </Card>

  </div>
  </>
}