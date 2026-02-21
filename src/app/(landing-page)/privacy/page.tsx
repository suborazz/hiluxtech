"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Shield, Lock, FileText, Database, Eye, ArrowUp } from 'lucide-react';

interface SectionItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    content: React.ReactNode;
}

export default function PrivacyPolicyPage() {
    const [activeSection, setActiveSection] = useState("information-collection");
    const [showScrollTop, setShowScrollTop] = useState(false);
    const lastUpdated = "February 21, 2026";

    const sections: SectionItem[] = useMemo(() => [
        {
            id: "information-collection",
            icon: <Database className="w-5 h-5 text-primary" />,
            title: "1. Information We Collect",
            content: (
                <>
                    <p className="mb-4">
                        We collect information that you manually provide to us when you express an interest in obtaining information about us or our products and Services, when you participate in activities on the Website, or otherwise when you contact us.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Personal Information:</strong> Names, phone numbers, email addresses, and contact preferences.</li>
                        <li><strong>Technical Data:</strong> IP address, browser type and version, time zone setting, and operating system.</li>
                        <li><strong>Usage Data:</strong> Information about how you use our website, products, and services.</li>
                    </ul>
                </>
            )
        },
        {
            id: "information-usage",
            icon: <FileText className="w-5 h-5 text-primary" />,
            title: "2. How We Use Your Information",
            content: (
                <>
                    <p className="mb-4">
                        We process your information for purposes based on legitimate business interests, the fulfillment of our contract with you, compliance with our legal obligations, and/or your consent.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>To facilitate account creation and logon process.</li>
                        <li>To send administrative information to you.</li>
                        <li>To fulfill and manage your orders and service requests.</li>
                        <li>To respond to user inquiries and offer support.</li>
                    </ul>
                </>
            )
        },
        {
            id: "information-security",
            icon: <Lock className="w-5 h-5 text-primary" />,
            title: "3. Information Security",
            content: (
                <p className="mb-4">
                    We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
                </p>
            )
        },
        {
            id: "privacy-rights",
            icon: <Eye className="w-5 h-5 text-primary" />,
            title: "4. Your Privacy Rights",
            content: (
                <p className="mb-4">
                    Depending on your location, you may have rights under applicable data protection laws. These may include the right to request access and obtain a copy of your personal information, to request rectification or erasure, and to restrict the processing of your personal information.
                </p>
            )
        }
    ], []);

    useEffect(() => {
        const handleScroll = () => {
            // Show/hide scroll to top button
            if (window.scrollY > 400) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }

            // Update active section in sidebar based on scroll position
            const sectionElements = sections.map((s: SectionItem) => document.getElementById(s.id));
            const scrollPosition = window.scrollY + 200; // Offset for header

            for (let i = sectionElements.length - 1; i >= 0; i--) {
                const element = sectionElements[i];
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [sections]);

    const scrollToSection = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 100, // Offset for navbar
                behavior: 'smooth'
            });
            setActiveSection(id);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <main className="min-h-screen bg-background relative">
            {/* Header Section */}
            <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 border-b border-border bg-card overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
                        <Shield className="w-5 h-5" />
                        <span>Legal Document</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight mb-6">
                        Privacy Policy
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        Your privacy is critically important to us. At Hilux Technology, we have a few fundamental principles about protecting your personal data and ensuring transparent operations.
                    </p>
                    <div className="mt-8 text-sm font-medium text-muted-foreground">
                        Last Updated: {lastUpdated}
                    </div>
                </div>
            </section>

            {/* Content Section with Sticky Sidebar */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">

                        {/* Left Sidebar (Sticky Table of Contents) */}
                        <div className="hidden lg:block lg:w-1/4 shrink-0">
                            <div className="sticky top-32 bg-card border border-border rounded-3xl p-6 shadow-sm">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6">Table of Contents</h3>
                                <nav className="space-y-1">
                                    {sections.map((section: SectionItem) => (
                                        <a
                                            key={section.id}
                                            href={`#${section.id}`}
                                            onClick={(e) => scrollToSection(section.id, e)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeSection === section.id
                                                ? "bg-primary text-primary-foreground shadow-md"
                                                : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                                }`}
                                        >
                                            {section.icon}
                                            {section.title.split('. ')[1]}
                                        </a>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Right Content Area */}
                        <div className="lg:w-3/4 space-y-16">

                            {/* Introduction */}
                            <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground scroll-mt-32">
                                <p>
                                    Thank you for choosing to be part of our community at Hilux Technology. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us.
                                </p>
                                <p>
                                    When you visit our website and use our services, we appreciate that you are trusting us with your personal information. We take your privacy very seriously. In this privacy notice, we seek to explain to you in the clearest way possible what information we collect, how we use it and what rights you have in relation to it.
                                </p>
                            </div>

                            {/* Dynamic Sections */}
                            <div className="space-y-16">
                                {sections.map((section: SectionItem) => (
                                    <div key={section.id} id={section.id} className="scroll-mt-32">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                                {section.icon}
                                            </div>
                                            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                                                {section.title}
                                            </h2>
                                        </div>
                                        <div className="text-lg text-muted-foreground leading-relaxed prose prose-lg dark:prose-invert max-w-none">
                                            {section.content}
                                        </div>
                                        {/* Visual divider except for last item */}
                                        {section.id !== sections[sections.length - 1].id && (
                                            <div className="w-full h-px bg-border mt-16" />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Contact Us block */}
                            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10 text-center mt-12">
                                <h3 className="text-2xl font-bold text-foreground mb-4">Questions about our privacy policy?</h3>
                                <p className="text-muted-foreground mb-6">
                                    If you have questions or comments about this notice, you may email us at our official support email.
                                </p>
                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2"
                                >
                                    Contact Privacy Team
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Floating Back to Top Button */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm shadow-xl flex items-center justify-center transition-all duration-300 z-50 hover:-translate-y-1 hover:bg-primary ${showScrollTop ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'
                    }`}
                aria-label="Back to top"
            >
                <ArrowUp className="w-6 h-6" />
            </button>
        </main>
    );
}
