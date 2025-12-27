'use client'
import React from 'react'
import { Mail } from 'lucide-react'
import Link from 'next/link'

export default function TrackOrderCard() {
    return (
        <section className="w-full  py-20">
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold mb-2">Track Your Order</h2>
                        <p className="text-gray-500 text-lg">Enter Your Order Information</p>
                    </div>

                    <div className="space-y-6 mb-8">
                        <div>
                            <label className="block font-semibold mb-1">Order Number</label>
                            <input
                                type="text"
                                placeholder="Enter your order number"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <button className="cursor-pointer flex justify-center mx-auto gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition">
                            Track Order
                        </button>
                    </div>

                    <h4 className="font-semibold mb-2 text-xl text-center">Order Status</h4>
                    <div className="py-5 bg-gray-100 text-gray-700 border-t pt-6">
                        <p className=' text-center'>Enter your order number and email above to track your order status.</p>
                    </div>

                    <div className="text-center border-t pt-6">
                        <h4 className="font-semibold mb-2">Need Help?</h4>
                        <p className="text-gray-500 mb-4">
                            If you're having trouble tracking your order, please contact our customer service team.
                        </p>
                        <Link href={'/contact-us'}>
                            <button className="cursor-pointer flex items-center gap-2 mx-auto bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition">
                                <Mail size={18} />
                                Contact Support
                            </button>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    )
}
