"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Cookie, Info, ShieldCheck, Settings, Trash2, ArrowUp } from 'lucide-react';

interface SectionItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    content: React.ReactNode;
}

export default function CookiePolicyPage() {
    const [activeSection, setActiveSection] = useState("what-are-cookies");
    const [showScrollTop, setShowScrollTop] = useState(false);
    const lastUpdated = "February 21, 2026";

    const sections: SectionItem[] = useMemo(() => [
        {
            id: "what-are-cookies",
            icon: <Cookie className="w-5 h-5 text-primary" />,
            title: "1. What Are Cookies?",
            content: (
                <>
                    <p className="mb-4">
                        Cookies are small text files that are temporarily placed on your computer, tablet, or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting and behavioral information.
                    </p>
                    <p>
                        Cookies set by the website owner (in this case, Hilux Technology) are called &quot;first-party cookies&quot;. Cookies set by parties other than the website owner are called &quot;third-party cookies&quot;. Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., like advertising, interactive content, and analytics).
                    </p>
                </>
            )
        },
        {
            id: "why-we-use-cookies",
            icon: <Info className="w-5 h-5 text-primary" />,
            title: "2. Why We Use Cookies",
            content: (
                <>
                    <p className="mb-4">
                        We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as &quot;essential&quot; or &quot;strictly necessary&quot; cookies.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Essential Cookies:</strong> Crucial for the basic functions of the website, such as secure login and session management.</li>
                        <li><strong>Performance & Analytics Cookies:</strong> Help us understand how visitors interact with our website by collecting and reporting information anonymously (e.g., Google Analytics).</li>
                        <li><strong>Functionality Cookies:</strong> Allow the website to remember choices you make (such as your language or the region you are in) and provide enhanced, more personal features.</li>
                        <li><strong>Marketing & Advertising Cookies:</strong> Used to track visitors across websites to display ads that are relevant and engaging for the individual user.</li>
                    </ul>
                </>
            )
        },
        {
            id: "third-party-cookies",
            icon: <ShieldCheck className="w-5 h-5 text-primary" />,
            title: "3. Third-Party Cookies",
            content: (
                <>
                    <p className="mb-4">
                        In some special cases, we also use cookies provided by trusted third parties. The following section details which third party cookies you might encounter through this site:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>We utilize Google Analytics, which is one of the most widespread and trusted analytics solutions on the web, to help us understand how you use the site and ways that we can improve your experience.</li>
                        <li>From time to time, we test new features and make subtle changes to the way that the site is delivered. When we are still testing new features, cookies may be used to ensure that you receive a consistent experience.</li>
                    </ul>
                </>
            )
        },
        {
            id: "how-to-control",
            icon: <Settings className="w-5 h-5 text-primary" />,
            title: "4. How Can I Control Cookies?",
            content: (
                <>
                    <p className="mb-4">
                        You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in our Cookie Consent Manager. The Cookie Consent Manager allows you to select which categories of cookies you accept or reject. Essential cookies cannot be rejected as they are strictly necessary to provide you with services.
                    </p>
                    <p>
                        In addition, you can also set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though your access to some functionality and areas of our website may be restricted.
                    </p>
                </>
            )
        },
        {
            id: "deleting-cookies",
            icon: <Trash2 className="w-5 h-5 text-primary" />,
            title: "5. Deleting Cookies",
            content: (
                <>
                    <p className="mb-4">
                        If you wish to delete cookies or instruct your web browser to delete or refuse cookies, please visit the help pages of your web browser:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                        <li>For the Chrome web browser, please visit Google&apos;s official support page.</li>
                        <li>For the Internet Explorer web browser, please visit Microsoft&apos;s official support page.</li>
                        <li>For Firefox, visit Mozilla&apos;s official support page.</li>
                        <li>For Safari, visit Apple&apos;s official support page.</li>
                    </ul>
                    <p>
                        Please note that if you delete cookies or refuse to accept them, you might not be able to use all of the features we offer, you may not be able to store your preferences, and some of our pages might not display properly.
                    </p>
                </>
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
                        <Cookie className="w-5 h-5" />
                        <span>Legal Document</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight mb-6">
                        Cookie Policy
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        This Cookie Policy explains what cookies are, how we use them on the Hilux Technology platform, and your rights to control our use of them.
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
                                <h3 className="text-2xl font-bold text-foreground mb-4">Still have questions?</h3>
                                <p className="text-muted-foreground mb-6">
                                    If you have further questions or concerns about our use of cookies, please contact us.
                                </p>
                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2"
                                >
                                    Contact Support Team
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
