import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const resVerify = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyToken', {
            headers: { token }
        })
        
        if (!resVerify.ok) {
            return NextResponse.json({ message: "Invalid token" }, { status: 401 })
        }
        
        const dataVerify = await resVerify.json()

        let addresses = []
        try {
            const resAddr = await fetch('https://ecommerce.routemisr.com/api/v1/addresses', {
                headers: { token },
                cache: 'no-store'
            })
            
            if (resAddr.ok) {
                const dataAddr = await resAddr.json()
                
                addresses = dataAddr.data || dataAddr || []
                if (!Array.isArray(addresses)) {
                    addresses = []
                }
            }
        } catch (error) {
            console.error("Error fetching addresses:", error)
        }

        return NextResponse.json({
            user: dataVerify.decoded,
            addresses: addresses
        })
    } catch (error) {
        console.error("Error loading profile data:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

