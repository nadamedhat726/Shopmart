import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ productId: string }> }
) {
    try {
        const { productId } = await params
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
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
        console.error("Error removing cart item:", error)
        return NextResponse.json({ 
            message: "Server Error",
            error: error instanceof Error ? error.message : "Unknown error"
        }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ productId: string }> }
) {
    try {
        const { productId } = await params
        const token = await getUserToken()
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const body = await request.json()
        const { count } = body

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
            method: 'PUT',
            body: JSON.stringify({ count }),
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
        console.error("Error updating cart item:", error)
        return NextResponse.json({ 
            message: "Server Error",
            error: error instanceof Error ? error.message : "Unknown error"
        }, { status: 500 })
    }
}

