import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return <>
  
  <footer className="border-t border-gray-200 shadow mt-6">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="col-span-1">
              <h2 className="font-bold text-lg ps-3 ">
                <span className="bg-black text-white py-1 px-3 font-bold rounded-lg">
                  S
                </span>{" "}
                ShopMart
              </h2>
              <p className="text-sm text-gray-600 p-3 pb-4 leading-7">
                Your one-stop destination for the latest technology, fashion,
                and lifestyle products. Quality guaranteed with fast shipping
                and excellent customer service.
              </p>
              <div className="flex p-3 gap-2 text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
                <span className="text-sm text-gray-600 ">123 Shop Street, Octoper City, DC 12345</span>
              </div>
              <div className="flex gap-2 p-3 text-sm text-gray-600 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-sm "
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
                <span >(+20) 01093333333</span>

              </div>
              <div className="flex gap-2 p-3 text-sm text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <span>support@shopmart.com</span>
                
              </div>
            </div>

            <div>
                <h2 className="font-bold text-lg ps-3">SHOP</h2>
                
                <ul className="p-3 text-gray-600" >
                    <Link href={'/categories'}>
                    <li  className="pt-2 hover:text-primary/100">
                    Electronics
                    </li>
                    
                    <li  className="pt-2 hover:text-primary/100">
                    Fashion
                    </li>
                    
                    <li  className="pt-2 hover:text-primary/100">
                    Home & Garden
                    </li>
                    
                    <li  className="pt-2 hover:text-primary/100">
                    Sports
                    </li>
                    
                    <li  className="pt-2 hover:text-primary/100">
                    Deals
                    </li>
                    </Link>
                </ul>
                
            </div>
            <div>
                <h2 className="font-bold text-lg ps-3">Customer Service</h2>
                <ul className="p-3 text-gray-600 ">
                  <Link href={'/contact-us'}>  <li  className="pt-2 hover:text-primary/100">
                    Contact Us
                    </li></Link>

                    <Link href={'/help-center'}> <li  className="pt-2 hover:text-primary/100">
                        Help Center
                    </li></Link>

                    <Link href={'/track-order'}> <li  className="pt-2 hover:text-primary/100">
                         Track Your Order
                    </li></Link>

                    <Link href={'/returns'}> <li  className="pt-2 hover:text-primary/100">
                         Returns And Exchanges
                    </li></Link>

                      <li  className="pt-2 hover:text-primary/100">
                        Size Guide
                    </li>
                </ul>
            </div>
             <div>
                <h2 className="font-bold text-lg ps-3">ABOUT</h2>
                <ul className="p-3 text-gray-600">

                  <Link href={'/about-shopmart'}>
                  <li  className="pt-2 hover:text-primary/100">About shopmart</li >
                  </Link> 

                      <li  className="pt-2 hover:text-primary/100">
                       Careers
                    </li>
                      <li  className="pt-2 hover:text-primary/100">
                       Press

                    </li>
                      <li  className="pt-2 hover:text-primary/100">
                        Investor Relations
                    </li>
                      <li  className="pt-2 hover:text-primary/100">
                       Sustainability
                    </li>
                </ul>
            </div>

            <div>
                <h2 className="font-bold text-lg ps-3">POLICIES</h2>
                <ul className="p-3 text-gray-600">
                  
                  <Link href={'/privacy-policy'}>
                    <li className="pt-2 hover:text-primary/100">
                    Privacy Policy
                    </li>
                  </Link>

                  <Link href={'/terms-of-service'}>
                    <li className="pt-2 hover:text-primary/100">
                    Terms of Service
                    </li>
                  </Link>

                      <li  className="pt-2 hover:text-primary/100">
                       Cookie Policy

                    </li>
                      <li  className="pt-2 hover:text-primary/100"> 
                        Shipping Policy
                    </li>
                      <li  className="pt-2 hover:text-primary/100">
                      Refund Policy
                    </li>
                </ul>
            </div>
          </div>
        </div>
      </footer>
  
  </>
  
}




