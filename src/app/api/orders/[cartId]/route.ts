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

        const body = await request.json()
        const { shippingAddress } = body

        const { cartId } = await params
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
            method: 'POST',
            body: JSON.stringify({ shippingAddress }),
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
        console.error("Error creating order:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

