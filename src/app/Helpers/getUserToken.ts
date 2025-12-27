'use server'
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserToken(){
    try {
        const cookieStore = await cookies()
        const sessionToken = cookieStore.get('next-auth.session-token')?.value || 
                            cookieStore.get('__Secure-next-auth.session-token')?.value
        
        if (!sessionToken) {
            return null
        }

        const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
        if (!secret) {
            console.error("NEXTAUTH_SECRET or AUTH_SECRET is not set")
            return null
        }

        const accessToken = await decode({
            token: sessionToken,
            secret: secret
        })

        if (!accessToken || typeof accessToken !== 'object' || !('token' in accessToken)) {
            return null
        }

        return accessToken.token as string
    } catch (error) {
        console.error("Error getting user token:", error)
        return null
    }
}