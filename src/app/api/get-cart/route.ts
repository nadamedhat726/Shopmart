import { getUserToken } from "@/app/Helpers/getUserToken"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const token = await getUserToken();
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 }); 
        }

        const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
            headers: { token },
            cache: 'no-store'
        });

        if (!response.ok) {
            
            if (response.status === 401) {
                return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
            }
            const errorData = await response.json().catch(() => ({}))
            console.error("Error from external server:", errorData.message);
            return NextResponse.json(
                errorData.message ? errorData : { message: "Failed to fetch cart" }, 
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error("Internal Server Error in API route:", error);
        return NextResponse.json({ 
            message: "Server Error",
            error: error instanceof Error ? error.message : "Unknown error"
        }, { status: 500 });
    }
}








