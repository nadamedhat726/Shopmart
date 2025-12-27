'use client'
import React, { useEffect, useState } from 'react'
import { Address, UserInfo } from '@/interfaces'
import Loading from '@/app/loading'
import { PhoneCallIcon, Trash2, User, Mail, MapPin, Plus, Edit, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { Badge } from '@/components/ui/badge'

export default function Profile() {
    const [user, setUser] = useState<UserInfo | null>(null)
    const [addresses, setAddresses] = useState<Address[]>([])
    const [loading, setLoading] = useState(true)

    async function loadData() {
        try {
            setLoading(true)
            const response = await fetch('/api/profile')
            
            if (!response.ok) {
                throw new Error('Failed to load profile')
            }
            
            const data = await response.json()
            setUser(data.user)
           
            const addressesList = Array.isArray(data.addresses) ? data.addresses : []
            setAddresses(addressesList)

        } catch (error) {
            console.error("Error loading profile data:", error)
            toast.error('Failed to load profile data')
        } finally {
            setLoading(false)
        }
    }

    async function deleteAddress(addressId: string) {
        if (!confirm('Are you sure you want to delete this address?')) {
            return
        }

        try {
            const res = await fetch(`/api/addresses/${addressId}`, {
                method: 'DELETE'
            })
            
            if (!res.ok) {
                throw new Error('Failed to delete address')
            }
            
            const resData = await res.json()
            if (resData.status === "success") {
                toast.success('Address deleted successfully')
                loadData()
            }
        } catch (error) {
            console.error("Error deleting address:", error)
            toast.error('Failed to delete address')
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    if (loading) return <Loading />

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2 text-foreground">My Profile</h1>
                <p className="text-muted-foreground text-lg">Manage your account information and addresses</p>
            </div>

            <Card className="mb-8 shadow-lg">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/60 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-lg ring-4 ring-primary/20">
                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div>
                                <CardTitle className="text-2xl mb-2">{user?.name || "User Name"}</CardTitle>
                                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                                    <Mail className="w-4 h-4" />
                                    <span>{user?.email}</span>
                                </div>
                                <Badge variant="secondary" className="w-fit">
                                    <User className="w-3 h-3 mr-1" />
                                    Verified Account
                                </Badge>
                            </div>
                        </div>
                        <div className='flex flex-wrap gap-2'>
                            <Link href={'/allorders'}>
                                <Button variant="outline" className="gap-2">
                                    <Package className="w-4 h-4" />
                                    My Orders
                                </Button>
                            </Link>
                            <Link href={'/changepass'}>
                                <Button variant="outline" className="gap-2">
                                    <Edit className="w-4 h-4" />
                                    Change Password
                                </Button>
                            </Link>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">Shipping Addresses</h2>
                    <p className="text-muted-foreground">Manage your delivery addresses</p>
                </div>
                <Link href={'/Addresses'}>
                    <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Address
                    </Button>
                </Link>
            </div>

            {addresses.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                    {addresses.map((addr) => (
                        <Card 
                            key={addr._id} 
                            className="hover:shadow-lg transition-all border-l-4 border-l-primary relative group"
                        >
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{addr.name}</CardTitle>
                                            <CardDescription className="flex items-center gap-1 mt-1">
                                                <span>{addr.city}</span>
                                            </CardDescription>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => deleteAddress(addr._id)}
                                        className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                        title="Delete Address"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Details</p>
                                        <p className="text-sm text-foreground">{addr.details}</p>
                                    </div>
                                    <div className="flex items-center gap-2 pt-2 border-t">
                                        <PhoneCallIcon className='text-primary w-4 h-4' />
                                        <span className="text-sm font-medium text-foreground">{addr.phone}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="p-12">
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <div className="p-4 bg-muted rounded-full">
                                <MapPin className="w-12 h-12 text-muted-foreground" />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No addresses yet</h3>
                        <p className="text-muted-foreground mb-6">Add your first shipping address to get started</p>
                        <Link href={'/Addresses'}>
                            <Button className="gap-2">
                                <Plus className="w-4 h-4" />
                                Add Your First Address
                            </Button>
                        </Link>
                    </div>
                </Card>
            )}
        </div>
    )
}
