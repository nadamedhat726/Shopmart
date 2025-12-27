'use client'
import React from 'react'

export default function TermsOfServiceCard() {
  return (
    <section className=" py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8">

          {/* Header */}
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold mb-2">Terms of Service</h2>
            <p className="text-gray-500"><strong>Last updated:</strong> 9/20/2025</p>
          </div>

          {/* Content */}
          <div className="space-y-6 text-gray-700">

            <div>
              <h1 className="font-semibold mb-1 text-black">Acceptance of Terms</h1>
              <p>
                By accessing and using ShopMart, you accept and agree to be bound by the terms and provision of this agreement
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Use License</h1>
              <p>
                Permission is granted to temporarily download one copy of the materials on ShopMart for personal, non-commercial transitory viewing only.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Product Information</h1>
              <p>
                We strive to provide accurate product information, but we do not warrant that product descriptions or other content is accurate, complete, reliable, or error-free.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Pricing and Payment</h1>
              <p>
                All prices are subject to change without notice. Payment is due at the time of purchase.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Returns and Refunds</h1>
              <p>
                Returns are accepted within 30 days of purchase. Items must be in original condition with all tags attached.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Contact Information</h1>
              <p className='pb-5'>
                If you have any questions about these Terms of Service, please contact us at {''}
                <a
                  href=" legal@shopmart.com"
                  className="text-blue-600 hover:underline"
                >
                   legal@shopmart.com
                </a>
                .
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
