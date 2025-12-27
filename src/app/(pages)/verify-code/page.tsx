"use client"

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
import { Card } from "@/components/ui/card"
import { Loader } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

const formSchema = z.object({
  code: z.string().length(6, "Code must be 6 digits"),
})

type FormFields = z.infer<typeof formSchema>

export default function VerifyCode() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const email = useSearchParams().get("email")

  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: { code: "" },
  })

  async function onSubmit(values: FormFields) {
    setLoading(true)

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code: values.code }),
    })

    setLoading(false)

    if (res.ok) {
      router.push(`/reset?email=${email}&code=${values.code}`)
    }
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-[75vh]">
      <h1 className="my-3 text-2xl">Verify Code</h1>

      <Card className="w-sm p-5">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reset Code</FormLabel>
                  <FormControl>
                    <Input maxLength={6} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="w-full">
              {loading && <Loader className="animate-spin mr-2" />}
              Verify
            </Button>
          </form>
        </Form>
      </Card>
    </div>
  )
}
