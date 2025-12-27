import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function POST(
    request: Request,
    { params }: { params: Promise<{ cartId: string }> }
) {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const returnUrl = searchParams.get('url') || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
        
        const body = await request.json()
        const { shippingAdress } = body

        const { cartId } = await params
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${returnUrl}`, {
            method: 'POST',
            body: JSON.stringify({ shippingAdress }),
            headers: {
                token: token,
                'content-type': 'application/json'
            }
        })

        const data = await response.json()
        
        if (!response.ok) {
            return NextResponse.json(data, { status: response.status })
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error("Error creating checkout session:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

