"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Wrench,
  Droplets,
  ThermometerSun,
  Search,
  Settings,
  PipetteIcon,
  ShowerHead,
  Plug
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    name: "Pipe Repair",
    description: "Expert repair of burst, leaking, or damaged pipes with minimal disruption to your property.",
    icon: PipetteIcon,
  },
  {
    name: "Toilet Installation",
    description: "Professional toilet installation and replacement services for any bathroom.",
    icon: Wrench,
  },
  {
    name: "Faucet Replacement",
    description: "Upgrade or replace your faucets with precision installation and quality fixtures.",
    icon: ShowerHead,
  },
  {
    name: "Drain Cleaning",
    description: "Clear stubborn clogs and maintain free-flowing drains with our professional service.",
    icon: Droplets,
  },
  {
    name: "Water Heater Repair",
    description: "Keep your hot water running with expert water heater repair and maintenance.",
    icon: ThermometerSun,
  },
  {
    name: "Sewer Line Inspection",
    description: "Advanced camera inspection to identify and diagnose sewer line issues.",
    icon: Search,
  },
  {
    name: "Leak Detection",
    description: "State-of-the-art technology to locate hidden leaks and prevent water damage.",
    icon: Settings,
  },
  {
    name: "Appliance Hookup",
    description: "Professional installation and connection of dishwashers, washing machines, and more.",
    icon: Plug,
  },
];

export function Services() {
  return (
    <section className="py-20 bg-[var(--muted)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[var(--gold)] font-medium mb-2">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--navy)] mb-4">
            Our Professional Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From routine maintenance to emergency repairs, we provide comprehensive plumbing
            solutions for homes and businesses in the Highland Park area.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[var(--navy)]/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-[var(--navy)]" />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[var(--navy)] mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-[var(--navy)] hover:bg-[var(--navy-light)] text-white font-semibold px-8"
          >
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
