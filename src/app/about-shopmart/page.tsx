'use client'
import React from 'react'

export default function AboutShopMartCard() {
    return (
        <section className=" py-20">
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-white rounded-2xl shadow-lg p-8">

                    
                    <div className=" mb-10">
                        <h2 className="text-4xl font-bold mb-2">About ShopMart</h2>
                        <p className="text-gray-700 text-lg pt-5">
                            ShopMart is your one-stop destination for the latest technology, fashion, and lifestyle products. We are committed to providing quality products with fast shipping and excellent customer service.
                        </p>
                    </div>

                    
                    <div className="mb-6">
                        <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
                        <p className="text-gray-700">
                            To make shopping for quality products easy, convenient, and enjoyable for everyone. We believe that everyone deserves access to the latest and best products at competitive prices.
                        </p>
                    </div>

                    
                    <div className="mb-6 ">
                        <h3 className="text-2xl font-semibold mb-4">Our Values</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-3">
                            <li><strong>Quality:</strong> We only sell products that meet our high standards</li>
                            <li><strong>Customer Service:</strong> Your satisfaction is our priority</li>
                            <li><strong>Innovation:</strong> We stay ahead of trends to bring you the latest products</li>
                            <li><strong>Trust:</strong> We build lasting relationships with our customers</li>
                        </ul>
                    </div>

                   
                    <div className="mb-6">
                        <h3 className="text-2xl font-semibold mb-4">Why Choose ShopMart?</h3>
                        <div className="grid md:grid-cols-2 gap-6 text-gray-700">
                            <div>
                                <h4 className="font-semibold text-black mb-1">Fast Shipping</h4>
                                <p>Quick and reliable delivery to your doorstep</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1 text-black">Quality Guarantee</h4>
                                <p>All products are carefully selected and tested</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1 text-black">24/7 Support</h4>
                                <p>Our customer service team is always here to help</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1 text-black">Easy Returns</h4>
                                <p>Hassle-free return policy for your peace of mind</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
