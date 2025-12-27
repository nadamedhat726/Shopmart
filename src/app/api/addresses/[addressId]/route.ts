import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ addressId: string }> }
) {
    try {
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { addressId } = await params
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${addressId}`, {
            method: 'DELETE',
            headers: { token }
        })
        
        const resData = await res.json()
        
        if (!res.ok) {
            return NextResponse.json(resData, { status: res.status })
        }

        return NextResponse.json(resData)
    } catch (error) {
        console.error("Error deleting address:", error)
        return NextResponse.json({ message: "Server Error" }, { status: 500 })
    }
}

