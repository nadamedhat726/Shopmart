'use client'
import React from 'react'
import { Mail } from 'lucide-react'
import Link from 'next/link'

export default function HelpCenterCard() {
    return (
        <section className=" max-w-4xl mx-auto px-4 my-20 py-4 ">
            <div className="max-w-5xl mx-auto px-6">
                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <div className=" mb-10">
                        <h2 className="text-3xl font-bold mb-2">Help Center</h2>
                    </div>

                    <div className="space-y-2 mb-10 divide-y divide-gray-200">
                        <div className="">
                            <p className=" text-2xl font-semibold pb-4">Frequently Asked Questions</p>
                            <h4 className="font-semibold mb-1 ">How do I place an order?</h4>
                            <p className='text-gray-600 mb-3'>
                                Simply browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or sign in to complete your purchase.
                            </p>
                        </div>

                        <div className="py-4">
                            <h4 className="font-semibold mb-1">What payment methods do you accept?</h4>
                            <p className='text-gray-600'>We accept all major credit cards, PayPal, and other secure payment methods.</p>
                        </div>

                        <div className="py-4">
                            <h4 className="font-semibold mb-1">How long does shipping take?</h4>
                            <p className='text-gray-600 '>Standard shipping takes 3-5 business days. Express shipping options are available for faster delivery.</p>
                        </div>

                        <div className="py-4">
                            <h4 className="font-semibold mb-1">Can I return or exchange items?</h4>
                            <p className='text-gray-600 '>Yes, we offer a 30-day return policy for most items. Items must be in original condition with tags attached.</p>
                        </div>

                        <div className="pt-4">
                            <h4 className="font-semibold ">How do I track my order?</h4>
                            <p className='text-gray-600'>Once your order ships, you'll receive a tracking number via email. You can also track your order in your account.</p>
                        </div>
                    </div>

                    <div className='border-t'>
                        <h3 className=" text-2xl font-semibold py-3">Still Need Help?</h3>
                        <p className='text-gray-600'>
                            If you can't find the answer you're looking for, our customer service team is here to help.
                        </p>

                        <div className="text-center pt-8 flex flex-col md:flex-row  gap-4">
                            <Link href={'/contact-us'}>
                                <button className="cursor-pointer flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition"  >
                                    Contact Us
                                </button>
                            </Link>
                            <button className="cursor-pointer flex items-center gap-2 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition">
                                Email Support
                            </button>

                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}
