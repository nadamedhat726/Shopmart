import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const body = await request.json()
        const { productId } = body

        const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
            method: 'POST',
            headers: {
                token: token,
                'content-type': 'application/json'
            },
            body: JSON.stringify({ productId })
        })

        const data = await response.json()
        
        if (!response.ok) {
            return NextResponse.json(data, { status: response.status })
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error("Error adding to wishlist:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

