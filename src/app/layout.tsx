import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/ui/navbar/page";
import { Toaster } from "react-hot-toast";
import CartContextProvider from "@/components/context/CartContext";
import WishlistContextProvider from "@/components/context/WishListContext";
import Footer from "@/components/ui/footer/page";
import MySessionProvider from "@/components/mySessionProvider/MySessionProvider";
import { AddressProvider } from "@/components/context/AddressContext";
import { OrdersProvider } from "@/components/context/OrdersContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShopMart - Your Online Shopping Destination",
  description: "Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
      suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
<AddressProvider>
  <OrdersProvider>
        <MySessionProvider>
          <CartContextProvider>
          <WishlistContextProvider>
          <Navbar />
          <div className="container mx-auto">
            {children}
            <Toaster />
          </div>
          <Footer/>
          </WishlistContextProvider>
        </CartContextProvider>
        </MySessionProvider>
        </OrdersProvider>
        </AddressProvider>
      </body>
    </html>
  );
}
