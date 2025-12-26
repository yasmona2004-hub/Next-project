import React from 'react'
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactUI() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:flex-row">
        
        <div className="w-full p-8 md:w-1/2 md:p-12">
          <h1 className="mb-8 text-4xl font-bold text-gray-900">Contact Us</h1>
          
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-800">Get in Touch</h2>
            <p className="mt-3 text-gray-500 leading-relaxed">
              We would love to hear from you. Send us a message and we will respond as soon as possible.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Email</p>
                <p className="text-sm text-gray-500">support@shopmart.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Phone</p>
                <p className="text-sm text-gray-500">(+20) 01093333333</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Address</p>
                <p className="text-sm text-gray-500">123 Shop Street, October City, DC 12345</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full  p-8 md:w-1/2 md:p-12">
          <h2 className="mb-8 text-xl font-bold text-gray-800">Send us a Message</h2>
          
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Name</label>
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full rounded-lg border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Email</label>
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full rounded-lg border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Message</label>
              <textarea 
                placeholder="How can we help?" 
                rows={4}
                className="w-full rounded-lg border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              ></textarea>
            </div>
          
            <button className="w-full rounded-lg bg-primary py-4 font-bold text-white transition hover:bg-primary/90 active:scale-[0.98]">
              Send Message
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}