import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function PUT(request: Request) {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const body = await request.json()
        const { currentPassword, password, rePassword } = body

        const res = await fetch("https://ecommerce.routemisr.com/api/v1/users/changeMyPassword", {
            method: "PUT",
            headers: { 
                "token": token,
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({
                currentPassword,
                password,
                rePassword
            }),
        })

        const data = await res.json()
        
        if (!res.ok) {
            return NextResponse.json(data, { status: res.status })
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error("Error changing password:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

