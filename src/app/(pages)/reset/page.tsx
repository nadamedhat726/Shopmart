"use client"
import React from 'react'
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const verifySchema = z.object({
  resetCode: z.string().nonempty("Reset code is required"),
});

const resetSchema = z
  .object({
    email: z.string().email("Invalid email"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type VerifyFields = z.infer<typeof verifySchema>;
type ResetFields = z.infer<typeof resetSchema>;

export default function ResetPassword() {
  const [step, setStep] = useState<1 | 2>(1);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") || "";
    const verifyForm = useForm<VerifyFields>({
    resolver: zodResolver(verifySchema),
    defaultValues: { resetCode: "" },
  });

  const resetForm = useForm<ResetFields>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      email: emailFromQuery,
      newPassword: "",
      confirmPassword: "",
    },
  });
    async function handleVerify(values: VerifyFields) {
    setIsLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetCode: values.resetCode }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Code verified successfully");
      setStep(2);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleReset(values: ResetFields) {
    setIsLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: values.email,
            newPassword: values.newPassword,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Password reset successfully");

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
<div className="flex min-h-[75vh] items-center justify-center">
      <Card className="w-sm p-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          Reset Code
        </h1>

        {step === 1 && (
          <Form {...verifyForm}>
            <form
              onSubmit={verifyForm.handleSubmit(handleVerify)}
              className="space-y-4"
            >
              <FormField
                control={verifyForm.control}
                name="resetCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reset Code</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter reset code" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button className="w-full" disabled={isLoading}>
                {isLoading && (
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                )}
                Verify Code
              </Button>
            </form>
          </Form>
        )}

        {step === 2 && (
          <Form {...resetForm}>
            <form
              onSubmit={resetForm.handleSubmit(handleReset)}
              className="space-y-4" 
            >
              <FormField
                control={resetForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={resetForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={resetForm.control}
                name="confirmPassword"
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

              <Button className="w-full" disabled={isLoading}>
                {isLoading && (
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                )}
                Reset Password
              </Button>
            </form>
          </Form>
        )}
      </Card>
    </div>


    // <div className="flex min-h-[75vh] items-center justify-center">
    //   <Card className="w-sm p-6">
    //     <h1 className="text-2xl font-bold text-center mb-4">
    //       Reset Password
    //     </h1>

    //     {step === 1 && (
    //       <Form {...verifyForm}>
    //         <form
    //           onSubmit={verifyForm.handleSubmit(handleVerify)}
    //           className="space-y-4"
    //         >
    //           <FormField
    //             control={verifyForm.control}
    //             name="resetCode"
    //             render={({ field }) => (
    //               <FormItem>
    //                 <FormLabel>Reset Code</FormLabel>
    //                 <FormControl>
    //                   <Input {...field} placeholder="Enter reset code" />
    //                 </FormControl>
    //                 <FormMessage />
    //               </FormItem>
    //             )}
    //           />

    //           <Button className="w-full" disabled={isLoading}>
    //             {isLoading && (
    //               <Loader2 className="animate-spin mr-2 h-4 w-4" />
    //             )}
    //             Verify Code
    //           </Button>
    //         </form>
    //       </Form>
    //     )}

    //     {step === 2 && (
    //       <Form {...resetForm}>
    //         <form
    //           onSubmit={resetForm.handleSubmit(handleReset)}
    //           className="space-y-4" 
    //         >
    //           <FormField
    //             control={resetForm.control}
    //             name="email"
    //             render={({ field }) => (
    //               <FormItem>
    //                 <FormLabel>Email</FormLabel>
    //                 <FormControl>
    //                   <Input {...field} readOnly />
    //                 </FormControl>
    //               </FormItem>
    //             )}
    //           />

    //           <FormField
    //             control={resetForm.control}
    //             name="newPassword"
    //             render={({ field }) => (
    //               <FormItem>
    //                 <FormLabel>New Password</FormLabel>
    //                 <FormControl>
    //                   <Input type="password" {...field} />
    //                 </FormControl>
    //                 <FormMessage />
    //               </FormItem>
    //             )}
    //           />

    //           <FormField
    //             control={resetForm.control}
    //             name="confirmPassword"
    //             render={({ field }) => (
    //               <FormItem>
    //                 <FormLabel>Confirm Password</FormLabel>
    //                 <FormControl>
    //                   <Input type="password" {...field} />
    //                 </FormControl>
    //                 <FormMessage />
    //               </FormItem>
    //             )}
    //           />

    //           <Button className="w-full" disabled={isLoading}>
    //             {isLoading && (
    //               <Loader2 className="animate-spin mr-2 h-4 w-4" />
    //             )}
    //             Reset Password
    //           </Button>
    //         </form>
    //       </Form>
    //     )}
    //   </Card>
    // </div>
  );
}

