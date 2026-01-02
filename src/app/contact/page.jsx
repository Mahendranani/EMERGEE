'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useState } from 'react'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission here
        console.log('Form submitted:', formData)
        alert('Thank you for contacting us! We will get back to you soon.')
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        })
    }

    return (
        <main>
            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-[#12A2FB] to-[#0E8BD9] px-4 py-24 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-orbitron text-white mb-6 tracking-tight">
                            Get In Touch
                        </h1>
                        <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto">
                            Have questions about Emerge? Want to become a sponsor or partner?
                            We'd love to hear from you!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div className="space-y-8">
                            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                                <h2 className="text-2xl font-bold font-orbitron text-white mb-6">
                                    Contact Information
                                </h2>

                                <div className="space-y-6">
                                    {/* Email */}
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-white/20 rounded-full p-3">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold mb-1">Email</h3>
                                            <a href="mailto:contact@emerge.com" className="text-white/80 hover:text-white transition-colors">
                                                contact@emerge.com
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-white/20 rounded-full p-3">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold mb-1">Phone</h3>
                                            <a href="tel:+911234567890" className="text-white/80 hover:text-white transition-colors">
                                                +91 123 456 7890
                                            </a>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-white/20 rounded-full p-3">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold mb-1">Location</h3>
                                            <p className="text-white/80">
                                                Startup Festival Venue<br />
                                                City, State, India
                                            </p>
                                        </div>
                                    </div>

                                    {/* Social Media */}
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-white/20 rounded-full p-3">
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold mb-1">Follow Us</h3>
                                            <div className="flex space-x-4 mt-2">
                                                <a href="#" className="text-white/80 hover:text-white transition-colors">Twitter</a>
                                                <a href="#" className="text-white/80 hover:text-white transition-colors">LinkedIn</a>
                                                <a href="#" className="text-white/80 hover:text-white transition-colors">Instagram</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                                <h2 className="text-2xl font-bold font-orbitron text-white mb-4">
                                    Quick Inquiries
                                </h2>
                                <ul className="space-y-3 text-white/80">
                                    <li>• Sponsorship Opportunities</li>
                                    <li>• Partnership Proposals</li>
                                    <li>• Media & Press Inquiries</li>
                                    <li>• Vendor Applications</li>
                                    <li>• General Questions</li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h2 className="text-2xl font-bold font-orbitron text-[#12A2FB] mb-6">
                                Send Us a Message
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#12A2FB] focus:ring-2 focus:ring-[#12A2FB]/20 outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#12A2FB] focus:ring-2 focus:ring-[#12A2FB]/20 outline-none transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#12A2FB] focus:ring-2 focus:ring-[#12A2FB]/20 outline-none transition-all"
                                        placeholder="+91 123 456 7890"
                                    />
                                </div>

                                {/* Subject */}
                                <div>
                                    <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#12A2FB] focus:ring-2 focus:ring-[#12A2FB]/20 outline-none transition-all"
                                        placeholder="What is this regarding?"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#12A2FB] focus:ring-2 focus:ring-[#12A2FB]/20 outline-none transition-all resize-none"
                                        placeholder="Tell us more about your inquiry..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-[#12A2FB] text-white font-semibold py-4 rounded-lg hover:bg-[#0E8BD9] transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
