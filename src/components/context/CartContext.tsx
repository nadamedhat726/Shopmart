"use client";
import { CartResponse } from "@/interfaces/cart";
import { createContext, ReactNode, useEffect, useState, useCallback } from "react";

export const CartContext = createContext<{
    cartData:CartResponse|null,
    setCartData:(value:CartResponse|null)=>void,
    isLoading:boolean,
    setIsLoading:(value:boolean)=>void,
    getCart:()=>void
}>({
    cartData:null,
    setCartData:()=>{ },
    isLoading:false,
    setIsLoading:()=>{ },
    getCart:()=>{ }

});
export default function CartContextProvider({children,}: {children: ReactNode;}) {
    const [cartData, setCartData] = useState<CartResponse|null>(null)
    const [isLoading, setIsLoading] = useState(false)
  
  const getCart = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/get-cart')
      if (!response.ok) {
   
        if (response.status === 401) {
          setCartData(null)
          return
        }
        throw new Error("Failed to fetch cart")
      }
      const data:CartResponse = await response.json()
      setCartData(data)
    } catch (error) {
      console.error("Cart Error:", error)
      setCartData(null)
    } finally {
      setIsLoading(false)
    }
  }, [])
    useEffect(()=>{
      async function fetchCart(){
      await getCart()
      }
    fetchCart()
    
  },[])

  return (
    <>
      <CartContext.Provider value={{cartData,isLoading,setIsLoading,setCartData,getCart}}>{children}</CartContext.Provider>
    </>
  );
}
