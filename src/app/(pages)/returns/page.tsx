'use client'
import React from 'react'
import { Mail } from 'lucide-react'
import Link from 'next/link'

export default function ReturnsExchangesCard() {
  return (
    <section className=" py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8">


          <div className=" mb-10">
            <h2 className="text-3xl font-bold mb-2">Returns & Exchanges</h2>
            <p className=" font-semibold text-xl pt-6">Return Policy</p>
            <p className="mt-4 text-gray-700">
              We want you to be completely satisfied with your purchase. If you're not happy with your order, we'll make it right.
            </p>
          </div>


          <div className="mb-6 bg-blue-50 rounded-lg  text-blue-900 p-5">
            <h4 className="font-semibold mb-1">30-Day Return Window</h4>
            <p>You have 30 days from the delivery date to return or exchange your items.</p>
          </div>

          <div className="mb-6">
            <h2 className="font-semibold mb-2">Return Conditions</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Items must be in original condition with all tags attached</li>
              <li>Items must be unworn, unwashed, and unused</li>
              <li>Original packaging should be included when possible</li>
              <li>Some items may be excluded from returns (see product page for details)</li>
            </ul>
          </div>

          <div className="mb-6 ">
            <h2 className="font-semibold mb-2">How to Return</h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-5">
              <li >
                <strong>Contact Us:</strong>
                <p>  Email us at <a href="mailto:returns@shopmart.com" className="text-primary">returns@shopmart.com</a> with your order number</p>
              </li>

              <li>
                <strong>Get Return Label:</strong>
                <p> We'll send you a prepaid return shipping label</p>
              </li>

              <li>
                <strong>Ship Your Return:</strong>
                <p> Package your items and drop off at any authorized location</p>
              </li>

              <li>
                <strong>Receive Refund:</strong>
                <p> We'll process your refund within 5-7 business days</p>
              </li>

            </ol>
          </div>

          <div className=" border-t pt-8">
            <h1 className="font-semibold mb-2">Questions?</h1>
            <p className="text-gray-500 mb-4">
              If you have any questions about returns or exchanges, please don't hesitate to contact us.
            </p>

            <Link href={'/contact-us'}>
              <button className="flex items-center gap-2  bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition">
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
