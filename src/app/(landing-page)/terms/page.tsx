"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Scale, BookOpen, AlertTriangle, FileCheck, CircleSlash, Code, Briefcase, CreditCard, ArrowUp } from 'lucide-react';

interface SectionItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    content: React.ReactNode;
}

export default function TermsOfServicePage() {
    const [activeSection, setActiveSection] = useState("agreement-to-terms");
    const [showScrollTop, setShowScrollTop] = useState(false);
    const lastUpdated = "February 21, 2026";

    const sections: SectionItem[] = useMemo(() => [
        {
            id: "agreement-to-terms",
            icon: <BookOpen className="w-5 h-5 text-primary" />,
            title: "1. Agreement to Terms",
            content: (
                <>
                    <p className="mb-4">
                        These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (&quot;you&quot;) and Hilux Technology (&quot;we,&quot; &quot;us&quot; or &quot;our&quot;), concerning your access to and use of our website and services.
                    </p>
                    <p>
                        You agree that by accessing the site and engaging our services, you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the site and you must discontinue use immediately.
                    </p>
                </>
            )
        },
        {
            id: "agency-services",
            icon: <Briefcase className="w-5 h-5 text-primary" />,
            title: "2. Agency Services & Deliverables",
            content: (
                <>
                    <p className="mb-4">
                        Hilux Technology provides custom software engineering, UI/UX design, and comprehensive digital marketing services. All deliverables are subject to the specific scope of work outlined in the client&apos;s individual Statement of Work (SOW) or Master Service Agreement (MSA).
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Revisions:</strong> UI/UX design phases include up to two (2) rounds of major revisions unless otherwise specified in the SOW.</li>
                        <li><strong>Source Code:</strong> Full ownership and rights to custom source code are transferred to the client only upon receipt of full and final payment.</li>
                        <li><strong>Timelines:</strong> Estimated delivery dates are contingent upon the client providing required assets, feedback, and approvals in a timely manner.</li>
                    </ul>
                </>
            )
        },
        {
            id: "payment-terms",
            icon: <CreditCard className="w-5 h-5 text-primary" />,
            title: "3. Payment Schedules & Fees",
            content: (
                <>
                    <p className="mb-4">
                        To ensure the highest quality of dedicated resource allocation, all engineering and design projects require an upfront deposit (typically 30-50%) prior to the commencement of any work.
                    </p>
                    <p className="mb-4">
                        Subsequent payments are tied to clear project milestones (e.g., prototype approval, beta launch, final deployment). Invoices are strictly due within 15 days of receipt. Late payments may result in an immediate pause of development services and a late fee of 1.5% per month.
                    </p>
                </>
            )
        },
        {
            id: "intellectual-property",
            icon: <Code className="w-5 h-5 text-primary" />,
            title: "4. Intellectual Property Rights",
            content: (
                <>
                    <p className="mb-4">
                        Pre-existing code, proprietary frameworks, and standard libraries utilized by Hilux Technology to accelerate development remain our exclusive property. Clients receive a perpetual, royalty-free license to use these pre-existing components as integrated into their final product.
                    </p>
                    <p>
                        All custom business logic, unique branding assets, and specific application code created entirely for the client become the client&apos;s exclusive intellectual property upon final payment.
                    </p>
                </>
            )
        },
        {
            id: "warranties",
            icon: <AlertTriangle className="w-5 h-5 text-primary" />,
            title: "5. Warranties & Liability",
            content: (
                <>
                    <p className="mb-4">
                        We proudly offer a 30-day bug-fix warranty on all custom software deployments. If critical errors in our code are discovered within 30 days of the project launch, we will patch them at no additional cost.
                    </p>
                    <p>
                        Except for this explicit warranty, all services are provided &quot;AS IS&quot;. Hilux Technology shall not be liable for any indirect, consequential, or incidental damages, including but not limited to lost profits or data loss, arising from the use of the delivered software.
                    </p>
                </>
            )
        },
        {
            id: "prohibited-activities",
            icon: <CircleSlash className="w-5 h-5 text-primary" />,
            title: "6. Prohibited Activities",
            content: (
                <>
                    <p className="mb-4">
                        As a user of our public Site, you agree not to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Systematically retrieve data to create a database without written permission from us.</li>
                        <li>Circumvent, disable, or otherwise interfere with security-related features of the Site.</li>
                        <li>Use the Site as part of any effort to compete with us or reverse-engineer our public-facing tools.</li>
                    </ul>
                </>
            )
        },
        {
            id: "governing-law",
            icon: <FileCheck className="w-5 h-5 text-primary" />,
            title: "7. Governing Law",
            content: (
                <p className="mb-4">
                    These terms shall be governed by and defined following the laws of India. Hilux Technology and yourself irrevocably consent that the courts of Bihar, India shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms or our professional services.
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
                        <Scale className="w-5 h-5" />
                        <span>Legal Document</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight mb-6">
                        Terms of Service
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        Please read these terms carefully before engaging our digital agency services. By partnering with Hilux Technology, you agree to be bound by these professional standards.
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
                                            {section.title.split('. ')[1]} {/* Just show the section name, not the number */}
                                        </a>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Right Content Area */}
                        <div className="lg:w-3/4 space-y-16">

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
                                <h3 className="text-2xl font-bold text-foreground mb-4">Questions about project specific terms?</h3>
                                <p className="text-muted-foreground mb-6">
                                    If you require a custom Master Service Agreement (MSA) or have specific procurement questions, reach out to our team.
                                </p>
                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2"
                                >
                                    Contact Legal Team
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
