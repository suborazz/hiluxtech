import React from 'react';
import { Target, Lightbulb, Users, Zap, Shield, Rocket, ArrowRight, CheckCircle2, Trophy, Clock, Code2, Briefcase } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
    const stats = [
        { number: "50+", label: "Projects Delivered", icon: <Trophy className="w-5 h-5 text-primary" /> },
        { number: "99%", label: "Client Satisfaction", icon: <CheckCircle2 className="w-5 h-5 text-primary" /> },
        { number: "10+", label: "Expert Engineers", icon: <Code2 className="w-5 h-5 text-primary" /> },
        { number: "5+", label: "Years Experience", icon: <Clock className="w-5 h-5 text-primary" /> },
    ];

    const process = [
        {
            step: "01",
            title: "Discovery & Strategy",
            description: "We dive deep into your business requirements to craft a tailored blueprint.",
        },
        {
            step: "02",
            title: "UI/UX Prototyping",
            description: "Our designers create wireframes and high-fidelity mockups for your approval.",
        },
        {
            step: "03",
            title: "Agile Development",
            description: "Our engineers build your scalable solution in iterative sprints.",
        },
        {
            step: "04",
            title: "Launch & Support",
            description: "We deploy the application and provide ongoing maintenance and scaling.",
        },
    ];

    const values = [
        {
            icon: <Lightbulb className="w-8 h-8 text-primary" />,
            title: "Innovation First",
            description: "We constantly push the boundaries of what's possible, adopting cutting-edge technologies.",
        },
        {
            icon: <Users className="w-8 h-8 text-primary" />,
            title: "Client-Centric",
            description: "Your success is our success. We build long-term partnerships based on trust.",
        },
        {
            icon: <Zap className="w-8 h-8 text-primary" />,
            title: "Agile Execution",
            description: "We deliver rapid, iterative solutions that adapt to your evolving business needs.",
        },
        {
            icon: <Shield className="w-8 h-8 text-primary" />,
            title: "Uncompromising Quality",
            description: "Every line of code and every pixel is crafted with precision and highest standards.",
        },
    ];

    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 -z-10" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl 2xl:text-8xl font-black text-foreground tracking-tight mb-6 sm:mb-8 leading-[1.1]">
                            Empowering the <br className="hidden sm:block" />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                Digital Future
                            </span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-muted-foreground mb-10 sm:mb-12 leading-relaxed">
                            We are a team of passionate engineers, designers, and strategists dedicated to transforming visionary ideas into world-class digital products.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-card border-y border-border relative z-20 -mt-10 mx-4 sm:mx-auto max-w-6xl rounded-3xl shadow-lg ring-1 ring-border">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-y md:divide-y-0 divide-border">
                        {stats.map((stat, i) => (
                            <div key={i} className="flex flex-col items-center justify-center text-center pt-8 md:pt-0 first:pt-0 pb-8 md:pb-0 last:pb-0 px-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                    {stat.icon}
                                </div>
                                <h3 className="text-3xl sm:text-4xl 2xl:text-5xl font-black tracking-tight text-foreground mb-2">
                                    {stat.number}
                                </h3>
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision Grid */}
            <section className="py-20 lg:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                                <Target className="w-5 h-5" />
                                <span>Our Mission</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl 2xl:text-5xl font-bold text-foreground leading-tight">
                                To bridge the gap between complex problems and elegant solutions.
                            </h2>
                            <p className="text-lg 2xl:text-xl text-muted-foreground leading-relaxed">
                                At Hilux Technology, we believe that technology should empower, not complicate. Our mission is to engineer scalable, intuitive, and high-performance software that gives our clients a definitive competitive edge in the modern landscape.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm">
                                <Rocket className="w-5 h-5" />
                                <span>Our Vision</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl 2xl:text-5xl font-bold text-foreground leading-tight">
                                To be the global catalyst for digital transformation.
                            </h2>
                            <p className="text-lg 2xl:text-xl text-muted-foreground leading-relaxed">
                                We envision a future where businesses of all sizes can leverage cutting-edge technology effortlessly. By constantly innovating and challenging the status quo, we aim to shape the backbone of the next-generation internet.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Development Process Timeline */}
            <section className="py-20 lg:py-32 bg-primary/5 border-y border-border">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-bold text-foreground mb-6">
                            How We Work
                        </h2>
                        <p className="text-lg sm:text-xl 2xl:text-2xl text-muted-foreground">
                            A transparent, proven process ensures that we deliver your project on time, on budget, and beyond expectations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative">
                        {/* Desktop connecting line */}
                        <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-border -z-10" />

                        {process.map((item, index) => (
                            <div key={index} className="relative bg-card p-8 rounded-3xl border border-border shadow-sm">
                                <div className="w-20 h-20 rounded-full bg-background border-4 border-card shadow-lg flex items-center justify-center absolute -top-10 left-8 lg:left-1/2 lg:-translate-x-1/2">
                                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary">
                                        {item.step}
                                    </span>
                                </div>
                                <div className="pt-10">
                                    <h3 className="text-xl font-bold text-foreground mb-4">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Capabilities */}
            <section className="py-20 lg:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
                            <Briefcase className="w-5 h-5" />
                            <span>Expertise</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-bold text-foreground mb-6">
                            Our Core Capabilities
                        </h2>
                        <p className="text-lg sm:text-xl 2xl:text-2xl text-muted-foreground">
                            We bring world-class engineering, elegant design, and strategic thinking to every project we undertake.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Engineering & Infrastructure */}
                        <div className="group relative overflow-hidden rounded-3xl bg-muted/10 border border-border shadow-sm hover:shadow-xl transition-all duration-500">
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src="/engineering.png"
                                    alt="Engineering & Infrastructure"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent z-10" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-foreground mb-3">Engineering</h3>
                                <p className="text-muted-foreground line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Scalable, robust backend architectures and high-performance frontend solutions.
                                </p>
                            </div>
                        </div>

                        {/* Product & UX Design */}
                        <div className="group relative overflow-hidden rounded-3xl bg-muted/10 border border-border shadow-sm hover:shadow-xl transition-all duration-500">
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src="/design.png"
                                    alt="Product & UX Design"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent z-10" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-foreground mb-3">UX / UI Design</h3>
                                <p className="text-muted-foreground line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Intuitive, user-centered interfaces with stunning visual language and modern styling.
                                </p>
                            </div>
                        </div>

                        {/* Strategy & Marketing */}
                        <div className="group relative overflow-hidden rounded-3xl bg-muted/10 border border-border shadow-sm hover:shadow-xl transition-all duration-500">
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src="/strategy.png"
                                    alt="Strategy & Marketing"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent z-10" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-foreground mb-3">Digital Strategy</h3>
                                <p className="text-muted-foreground line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Data-driven growth hacking, global positioning, and comprehensive footprint optimization.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 lg:py-32 bg-card border-y border-border">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-bold text-foreground mb-6">
                            Our Core Values
                        </h2>
                        <p className="text-lg sm:text-xl 2xl:text-2xl text-muted-foreground">
                            These principles guide everything we do—from how we write code to how we interact with our partners.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-background border border-border rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl 2xl:text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                                <p className="text-muted-foreground leading-relaxed 2xl:text-lg">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 lg:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl text-center">
                    <div className="bg-primary/5 rounded-[3rem] p-12 lg:p-24 border border-border ring-1 ring-primary/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
                        <div className="relative z-10">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-bold text-foreground mb-8">
                                Ready to start your project?
                            </h2>
                            <p className="text-lg sm:text-xl 2xl:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
                                Let&apos;s collaborate to build something amazing. Our team is ready to bring your vision to life.
                            </p>
                            <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                                <Link href="/#contact">
                                    Let&apos;s Work Together
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
