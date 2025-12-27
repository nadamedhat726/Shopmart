'use client'
import React, { useRef, useState } from 'react'
import { Button } from '../ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { DialogClose } from '@radix-ui/react-dialog'
import { Label } from '../ui/label' 
import { Input } from '../ui/input'
import { Loader } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CheckOut({ cartId }: { cartId: string }) {
    const [isLoadingOrder, setIsLoadingOrder] = useState(false)
    const [isFormValid, setIsFormValid] = useState(false); 

    const detailsInput = useRef<HTMLInputElement | null>(null)
    const cityInput = useRef<HTMLInputElement | null>(null)
    const phoneInput = useRef<HTMLInputElement | null>(null)

    
    const validateInputs = () => {
        const details = detailsInput.current?.value;
        const city = cityInput.current?.value;
        const phone = phoneInput.current?.value;

        
        if (!details || !city || !phone) {
            toast.error("Please fill in all shipping details.");
            return false;
        }
        return true;
    }
    
    async function CheckOutSession() {
        if (!validateInputs()) return; 

        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value
        }
    
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
        try {
            const response = await fetch(`/api/checkout/${cartId}?url=${baseUrl}`, {
                method: 'POST',
                body: JSON.stringify({ shippingAddress }),
                headers: {
                    'content-type': 'application/json'
                }
            })
            
            if (!response.ok) {
                throw new Error('Failed to create checkout session')
            }
            
            const data = await response.json()
            if (data.status === 'success' && data.session?.url) {
                window.location.href = data.session.url
            }
        } catch (error) {
            toast.error('Failed to create checkout session')
        }
    }

    async function addAddress() {
        
        if (!validateInputs()) return;

        const shippingAddress = {
            name: "Home",
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value,
        };
        
        try {
            const response = await fetch('/api/addresses', {
                method: 'POST',
                body: JSON.stringify(shippingAddress),
                headers: {
                    'content-type':'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to add address')
            }
            
            return await response.json();
        } catch (error) {
            toast.error('Failed to add address')
            return { status: 'error' }
        }
    }

    async function createCashOrder() {
      
        if (!validateInputs()) return;

        setIsLoadingOrder(true)
        try {
            const addressData = await addAddress();
            
            if (addressData.status === 'success') {
                const shippingAddress = {
                    details: detailsInput.current?.value,
                    city: cityInput.current?.value,
                    phone: phoneInput.current?.value,
                };
               
                const response = await fetch(`/api/orders/${cartId}`, {
                    method: 'POST',
                    body: JSON.stringify({ shippingAddress }),
                    headers: {
                        'content-type': 'application/json'
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to create order')
                }

                const data = await response.json();
                if (data.status === 'success') {
                    toast.success("Order Created Successfully!");
                    window.location.href = '/allorders';
                }
            }
        } catch (error) {
            toast.error('Failed to create order')
        } finally {
            setIsLoadingOrder(false)
        }
    }
    
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className='w-full text-lg mt-4'>Proceed to Checkout</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle >Add Shipping Address</DialogTitle>
                    <DialogDescription>
                        Make sure that you entered the correct address
                    </DialogDescription>
                </DialogHeader>
               
                <form onSubmit={(e)=>e.preventDefault()} className="grid gap-4">
                    <div className="grid gap-3">
                        <Label htmlFor="city">City</Label>
                        <Input ref={cityInput} id="city" placeholder="Enter your city" required />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="details">Details</Label>
                        <Input ref={detailsInput} id="details" placeholder="Street, Building..." required />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="phone">Phone</Label>
                        <Input ref={phoneInput} id="phone" placeholder="Your phone number" required />
                    </div>
                </form>
                
                <DialogFooter className="gap-2">
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    
                    <Button onClick={CheckOutSession}>Visa</Button>
                    <Button onClick={createCashOrder} disabled={isLoadingOrder}>
                        {isLoadingOrder ? <Loader className='animate-spin' /> : 'Cash'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}








