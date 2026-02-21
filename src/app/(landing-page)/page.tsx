import { Button } from "@/components/ui/button";
import React from "react";
import ContactSection from "@/components/shared/contact-section";

export default function LandingPage() {
  return (
    <main>
      <section className="flex flex-col items-center justify-center min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-screen-2xl mx-auto">
        <div className="flex flex-col items-center justify-center w-full">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-7xl 2xl:text-8xl font-extrabold tracking-tight mb-6 sm:mb-8 text-center text-foreground leading-[1.1]">
            Welcome <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary block mt-2 sm:mt-0">
              Hilux Technology
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl 2xl:text-3xl text-muted-foreground mb-10 sm:mb-12 text-center max-w-xs sm:max-w-2xl lg:max-w-3xl 2xl:max-w-4xl leading-relaxed">
            Building innovative software solutions for the future. Experience premium design and seamless functionality.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg shadow-lg hover:-translate-y-1 transition-all duration-300">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg border-primary/30 text-foreground hover:bg-primary/5 transition-all duration-300">
              View Services
            </Button>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
