'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { Order } from '@/interfaces/orders'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, Calendar, CreditCard, ShoppingBag, Loader2 } from 'lucide-react'
import Loading from '@/app/loading'

export default function AllOrders() {
    const [orders, setOrders] = useState<Order[]>([])
    const [loading, setLoading] = useState(true)

    async function getOrders() {
        try {
            const response = await fetch('/api/orders') 
            
            if (!response.ok) {
                throw new Error('Failed to fetch orders')
            }
            
            const data: Order[] = await response.json()
            setOrders(data)
        } catch (error) {
            console.error("Error fetching orders:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getOrders()
    }, [])

    if (loading) return <Loading />

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <ShoppingBag className="w-8 h-8 text-primary" />
                    <h1 className="text-4xl font-bold text-foreground">My Orders</h1>
                </div>
                <p className="text-muted-foreground text-lg">View and track all your orders</p>
            </div>
            
            {orders.length === 0 ? (
                <Card className="p-12 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <Package className="w-16 h-16 text-muted-foreground opacity-50" />
                        <div>
                            <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                            <p className="text-muted-foreground mb-6">You haven't placed any orders yet. Start shopping to see your orders here!</p>
                        </div>
                    </div>
                </Card>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <Card key={order._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary/10 rounded-lg">
                                            <Package className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-xl mb-1">Order #{order.id}</CardTitle>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Calendar className="w-4 h-4" />
                                                <span>{formatDate(order.createdAt || new Date().toISOString())}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col sm:items-end gap-2">
                                        <Badge 
                                            variant={order.paymentMethodType === 'card' ? 'default' : 'secondary'}
                                            className="w-fit"
                                        >
                                            <CreditCard className="w-3 h-3 mr-1" />
                                            {order.paymentMethodType.toUpperCase()}
                                        </Badge>
                                        <div className="text-right">
                                            <p className="text-sm text-muted-foreground">Total</p>
                                            <p className="text-2xl font-bold text-primary">{order.totalOrderPrice} EGP</p>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="mb-4">
                                    <h3 className="font-semibold mb-4 text-lg">Order Items ({order.cartItems.length})</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {order.cartItems.map((item) => (
                                        <div 
                                            key={item._id} 
                                            className="flex gap-4 p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors group"
                                        >
                                            <div className="relative w-20 h-20 shrink-0">
                                                <Image 
                                                    src={item.product.imageCover} 
                                                    alt={item.product.title} 
                                                    className="w-full h-full object-cover rounded-lg border bg-white group-hover:scale-105 transition-transform"
                                                    width={80}
                                                    height={80}
                                                />
                                                <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                                    {item.count}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-foreground line-clamp-2 mb-1">
                                                    {item.product.title}
                                                </p>
                                                <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                                                    {item.product.brand.name}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-muted-foreground">Qty: {item.count}</span>
                                                    <span className="text-sm font-bold text-foreground">{item.price} EGP</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
