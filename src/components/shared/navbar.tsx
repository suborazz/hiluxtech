"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight, ChevronDown, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    type MegaMenuCard = { title: string; description: string; href: string };
    type NavLink = { name: string; href: string; megaMenuCards?: MegaMenuCard[] };

    const navLinks: NavLink[] = [
        { name: 'Home', href: '/' },

        {
            name: 'Services',
            href: '#services',
            megaMenuCards: [
                {
                    title: 'Website Development',
                    description: 'Build scalable, responsive, and high-performance websites tailored to your business needs.',
                    href: '#web-development'
                },
                {
                    title: 'App Development',
                    description: 'Create intuitive and engaging mobile applications for iOS and Android platforms.',
                    href: '#app-development'
                },
                {
                    title: 'Graphic Design',
                    description: 'Creative graphics, branding, and professional video editing services.',
                    href: '#graphic-design'
                },
                {
                    title: 'Digital Marketing',
                    description: 'Drive targeted traffic and grow your brand with data-driven marketing strategies.',
                    href: '#digital-marketing'
                },
                {
                    title: 'SEO / Content Writing',
                    description: 'Improve search engine rankings and increase your organic discoverability effectively.',
                    href: '#seo'
                },
                {
                    title: 'CRM & Software Solutions',
                    description: 'Streamline your business operations with custom CRM systems and internal software.',
                    href: '#crm'
                }
            ]
        },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-b border-border py-2 sm:py-3 shadow-sm"
                    : "bg-transparent py-4 sm:py-5"
            )}
        >
            {/* Added 2xl container logic to support 4K naturally */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                <div className="flex items-center justify-between">
                    {/* Logo - optimized for 320px with shrink-0 and max-width logic to prevent wrapping */}
                    <Link href="/" className="flex items-center gap-3 sm:gap-4 group shrink-0">
                        <div className="relative w-12 h-12 sm:w-16 sm:h-16 shrink-0 transform transition-transform group-hover:scale-110 duration-300">
                            <Image
                                src="/logo.png"
                                alt="Hilux Technology"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <span className="text-lg sm:text-2xl font-black tracking-tighter text-foreground truncate max-w-[160px] sm:max-w-none">
                            Hilux <span className="text-primary">Technology</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation - Changed md to lg to prevent overlapping on tablets (768px) */}
                    <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
                        {navLinks.map((link) => (
                            link.megaMenuCards ? (
                                <div key={link.name} className="relative group">
                                    <button className="text-sm xl:text-base font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 py-6 focus:outline-none">
                                        {link.name}
                                        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                                    </button>
                                    <div className="absolute top-[80%] left-1/2 -translate-x-1/2 pt-4 opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 z-50">
                                        <div className="bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-8 w-[950px] relative before:absolute before:-top-3 before:left-1/2 before:-translate-x-1/2 before:border-[10px] before:border-transparent before:border-b-border after:absolute after:-top-[11px] after:left-1/2 after:-translate-x-1/2 after:border-[10px] after:border-transparent after:border-b-background">
                                            <div className="grid grid-cols-3 gap-x-10 gap-y-10 relative">
                                                {/* Vertical dividers for the 3 columns */}
                                                <div className="absolute left-[33%] top-0 bottom-0 w-px bg-border/60 hidden md:block"></div>
                                                <div className="absolute left-[66%] top-0 bottom-0 w-px bg-border/60 hidden md:block"></div>

                                                {link.megaMenuCards.map((card) => (
                                                    <Link href={card.href} key={card.title} className="group/card flex flex-col hover:bg-muted/40 p-5 -mx-5 -my-4 rounded-2xl transition-all duration-200">
                                                        <div className="flex items-start justify-between mb-4">
                                                            <h4 className="text-lg font-bold text-foreground">
                                                                {card.title}<span className="text-primary">.</span>
                                                            </h4>
                                                            <div className="w-9 h-9 shrink-0 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover/card:border-primary group-hover/card:text-primary transition-colors">
                                                                <ArrowUpRight className="w-4 h-4" />
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground leading-relaxed pr-2">
                                                            {card.description}
                                                        </p>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm xl:text-base font-medium text-muted-foreground hover:text-primary transition-colors relative group py-6"
                                >
                                    {link.name}
                                    <span className="absolute bottom-4 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                                </Link>
                            )
                        ))}
                    </div>

                    {/* Action Buttons - Also pushed to lg breakpoint for iPad compatibility */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <Button asChild className="rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all px-6 xl:px-8 xl:text-base">
                            <Link href="/#contact">
                                Get Started
                                <ArrowRight className="ml-1 w-4 h-4 xl:w-5 xl:h-5" />
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle - appears until lg width */}
                    <button
                        className="lg:hidden p-2 text-foreground hover:bg-accent rounded-lg transition-colors focus:ring-2 focus:ring-primary w-10 h-10 flex items-center justify-center"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation - pushed breakpoint to lg */}
            <div
                className={cn(
                    "fixed inset-0 top-[60px] sm:top-[72px] bg-background/95 backdrop-blur-lg z-40 lg:hidden transition-all duration-300 flex flex-col p-6 space-y-6 overflow-y-auto",
                    isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
                )}
            >
                {navLinks.map((link) => (
                    <div key={link.name}>
                        {link.megaMenuCards ? (
                            <div className="flex flex-col space-y-2">
                                <button
                                    className="text-2xl font-semibold text-foreground hover:text-primary transition-colors py-2 flex items-center justify-between w-full text-left"
                                    onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                                >
                                    {link.name}
                                    <ChevronDown className={cn("w-6 h-6 transition-transform duration-300", activeDropdown === link.name && "rotate-180")} />
                                </button>
                                <div
                                    className={cn(
                                        "overflow-hidden transition-all duration-300 ease-in-out px-2",
                                        activeDropdown === link.name ? "max-h-[1400px] opacity-100 mt-4 mb-2" : "max-h-0 opacity-0"
                                    )}
                                >
                                    <div className="flex flex-col space-y-4">
                                        {link.megaMenuCards.map((card) => (
                                            <Link
                                                key={card.title}
                                                href={card.href}
                                                onClick={() => setIsOpen(false)}
                                                className="group flex flex-col space-y-2 p-4 rounded-xl border border-border/50 bg-muted/10 hover:bg-muted/40 transition-colors"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <h4 className="text-base font-bold text-foreground">
                                                        {card.title}<span className="text-primary">.</span>
                                                    </h4>
                                                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                                </div>
                                                <p className="text-xs text-muted-foreground leading-relaxed">
                                                    {card.description}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link
                                href={link.href}
                                className="text-2xl font-semibold text-foreground hover:text-primary transition-colors block py-2"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        )}
                    </div>
                ))}
                <div className="pt-6 border-t border-border mt-auto pb-8">
                    <Button asChild size="lg" className="w-full rounded-2xl shadow-xl shadow-primary/20 text-lg py-7">
                        <Link href="/#contact" onClick={() => setIsOpen(false)}>
                            Let&apos;s Talk
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;



