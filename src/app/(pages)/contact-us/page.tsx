'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function ContactUs() {
    return <>
        <section className=" max-w-4xl mx-auto px-4 shadow-lg my-20 py-4 ">

            <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl p-8">

                <div className=" mb-12 ">
                    <h2 className="text-4xl font-bold mb-3">Contact Us</h2>
                    <p className="text-lg pt-4 font-semibold">
                        Get in Touch
                    </p>
                    <p className="mt-2 text-gray-500">
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>

                    <div className="space-y-6 py-8">
                        <div className="flex items-start gap-4">
                            <Mail className="text-primary mt-1" />
                            <div>
                                <h4 className="font-semibold">Email</h4>
                                <p className="text-gray-600">support@shopmart.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Phone className="text-primary mt-1" />
                            <div>
                                <h4 className="font-semibold">Phone</h4>
                                <p className="text-gray-600">(+20) 01093333333</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <MapPin className="text-primary mt-1" />
                            <div>
                                <h4 className="font-semibold">Address</h4>
                                <p className="text-gray-600">
                                    123 Shop Street, October City, DC 12345
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="space-y-5 mt-17">
                    <h3 className="text-xl font-semibold">Send us a Message</h3>

                    <div>
                        <Input placeholder="Name" />
                    </div>

                    <div>
                        <Input type="email" placeholder="Email" />
                    </div>

                    <div>
                        <Textarea className='h-25' placeholder="Message" rows={4} />
                    </div>

                    <Button className="cursor-pointer w-full text-lg">Send Message</Button>
                </form>
            </div>
        </section>
    </>
}
