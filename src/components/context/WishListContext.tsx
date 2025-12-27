'use client'
import { createContext, ReactNode, useEffect, useState } from "react"
import { WishlistResponse } from "@/interfaces/wishlist"

export const WishlistContext = createContext<{
    wishlistData: WishlistResponse | null,
    setWishlistData: (value: WishlistResponse | null) => void,
    isLoadingList: boolean,
    setListIsLoading: (value: boolean) => void,
    getWishlist: () => void
}>({
    wishlistData: null,
    setWishlistData: () => { },
    isLoadingList: false,
    setListIsLoading: () => { },
    getWishlist: () => { }
})

export default function WishlistContextProvider({ children }: { children: ReactNode }) {
    const [wishlistData, setWishlistData] = useState<WishlistResponse | null>(null)
    const [isLoadingList, setListIsLoading] = useState(false)

    async function getWishlist() {
        setListIsLoading(true)
        try {
            const response = await fetch('/api/get-wishlist')
            if (!response.ok) {
               
                if (response.status === 401) {
                    setWishlistData(null)
                    return
                }
                throw new Error("Failed to fetch wishlist")
            }
            const data: WishlistResponse = await response.json()
            setWishlistData(data)
        } catch (error) {
            console.error("Error fetching wishlist:", error)
            setWishlistData(null)
        } finally {
            setListIsLoading(false)
        }
    }

    useEffect(() => {
        getWishlist()
    }, [])

    return (
        <WishlistContext.Provider
        value={{ wishlistData, setWishlistData, isLoadingList, setListIsLoading, getWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
}