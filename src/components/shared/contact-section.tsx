import React from "react";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-card relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/5 rounded-bl-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-secondary/5 rounded-tr-[100px] pointer-events-none" />

            {/* Main Container - Responsive up to 4K */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                        <MessageSquare className="w-4 h-4" />
                        <span>Get In Touch</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-6">
                        Let&apos;s build something <span className="text-primary">extraordinary</span> together.
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Have a project in mind or need assistance with your digital transformation?
                        Fill out the form below and our team will get back to you within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
                    {/* Contact Information Form */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-background rounded-3xl p-8 sm:p-10 shadow-sm border border-border h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-foreground mb-8">Contact Information</h3>

                            <div className="space-y-8">
                                <div className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Our Office</h4>
                                        <p className="text-foreground font-medium leading-relaxed">
                                            Boring Road<br />
                                            Patna, Bihar<br />
                                            India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Call Us</h4>
                                        <p className="text-foreground font-medium hover:text-primary transition-colors cursor-pointer">
                                            +91 83405 9390
                                        </p>
                                        <p className="text-muted-foreground text-sm mt-1">Mon-Sat, 10am to 6pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Email Us</h4>
                                        <p className="text-foreground font-medium hover:text-primary transition-colors cursor-pointer break-all">
                                            contact@hiluxtechnology.com
                                        </p>
                                        <p className="text-muted-foreground text-sm mt-1">Support & Partnerships</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        <form className="bg-background rounded-3xl p-8 sm:p-10 shadow-sm border border-border">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                                <div className="space-y-3">
                                    <label htmlFor="firstName" className="text-sm font-bold text-foreground">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        placeholder="John"
                                        className="w-full bg-card border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="lastName" className="text-sm font-bold text-foreground">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        placeholder="Doe"
                                        className="w-full bg-card border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                                <div className="space-y-3">
                                    <label htmlFor="email" className="text-sm font-bold text-foreground">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-card border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="phone" className="text-sm font-bold text-foreground">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full bg-card border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3 mb-8">
                                <label htmlFor="message" className="text-sm font-bold text-foreground">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Tell us about your project or inquiry..."
                                    className="w-full bg-card border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y"
                                ></textarea>
                            </div>

                            <Button type="button" size="lg" className="w-full sm:w-auto rounded-xl px-10 py-6 text-lg shadow-lg hover:-translate-y-1 transition-all duration-300">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
