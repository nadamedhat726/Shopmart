import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function DELETE() {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
            method: 'DELETE',
            headers: {
                token: token
            }
        })

        const data = await response.json()
        
        if (!response.ok) {
            return NextResponse.json(data, { status: response.status })
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error("Error clearing cart:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

