"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Shield, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Professional plumbing services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[var(--navy)]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-[var(--gold)] font-medium text-lg mb-4">
            Trusted Plumbing Experts Since 2014
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
            Expert Plumbers, Always On Call For Your Home
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Highland Park Plumbing & Heating provides reliable, professional plumbing services
            for residential and commercial properties. Available 24/7 for emergencies.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              asChild
              size="lg"
              className="bg-[var(--gold)] hover:bg-[var(--gold-dark)] text-[var(--navy)] font-semibold text-lg px-8 py-6"
            >
              <a href="tel:(732) 777-1141">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: (732) 777-1141
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--navy)] font-semibold text-lg px-8 py-6"
            >
              <Link href="/contact">Request a Quote</Link>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center text-white">
              <Shield className="h-6 w-6 text-[var(--gold)] mr-3" />
              <span className="text-sm">Licensed & Insured</span>
            </div>
            <div className="flex items-center text-white">
              <Clock className="h-6 w-6 text-[var(--gold)] mr-3" />
              <span className="text-sm">24/7 Emergency Service</span>
            </div>
            <div className="flex items-center text-white">
              <span className="text-2xl font-bold text-[var(--gold)] mr-3">12</span>
              <span className="text-sm">Years of Experience</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
