import { WishlistResponse } from "@/interfaces"
import { NextResponse } from "next/server"
import { getUserToken } from "@/app/Helpers/getUserToken"

export async function GET(){
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
            headers: {
                token: token,
                'content-type': 'application/json'
            },
            cache: 'no-store'
        })

        if (!response.ok) {
            // If external API returns 401, pass it through
            if (response.status === 401) {
                return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
            }
            const errorData = await response.json().catch(() => ({}))
            return NextResponse.json(
                { message: errorData.message || "Failed to fetch wishlist" }, 
                { status: response.status }
            )
        }

        const data: WishlistResponse = await response.json()
        return NextResponse.json(data)
    } catch (error) {
        console.error("Error fetching wishlist:", error)
        return NextResponse.json({ 
            message: "Server Error",
            error: error instanceof Error ? error.message : "Unknown error"
        }, { status: 500 })
    }
}

