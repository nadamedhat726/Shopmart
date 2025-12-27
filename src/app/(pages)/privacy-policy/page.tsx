'use client'
import React from 'react'

export default function PrivacyPolicyCard() {
  return (
    <section className=" py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold mb-2">Privacy Policy</h2>
            <p className="text-gray-500"><strong>Last updated:</strong> 9/20/2025</p>
          </div>

          <div className="space-y-6 text-gray-700">

            <div>
              <h1 className="font-semibold mb-1 text-black">Information We Collect</h1>
              <p>
                We collect information you provide directly to us, such as when you create an account,
                make a purchase, or contact us for support.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">How We Use Your Information</h1>
              <p>
                We use the information we collect to provide, maintain, and improve our services,
                process transactions, and communicate with you.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Information Sharing</h1>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties
                without your consent, except as described in this policy.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Data Security</h1>
              <p>
                We implement appropriate security measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </div>

            <div>
              <h1 className="font-semibold mb-1 text-black">Contact Us</h1>
              <p className='pb-5'>
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a
                  href="mailto:privacy@shopmart.com"
                  className="text-blue-600 hover:underline"
                >
                  privacy@shopmart.com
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
