import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const verifyResponse = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyToken', {
            headers: { token }
        })
        
        if (!verifyResponse.ok) {
            return NextResponse.json({ message: "Invalid token" }, { status: 401 })
        }
        
        const verifyData = await verifyResponse.json()
        const userId = verifyData.decoded?.id

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
        
        if (!response.ok) {
            return NextResponse.json({ message: "Failed to fetch orders" }, { status: response.status })
        }
        
        const data = await response.json()
        
        return NextResponse.json(data)
    } catch (error) {
        console.error("Error fetching orders:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

