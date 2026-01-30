import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import {
  Wrench,
  Droplets,
  ThermometerSun,
  Search,
  Settings,
  PipetteIcon,
  ShowerHead,
  Plug,
  CheckCircle
} from "lucide-react";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Services | Highland Park Plumbing & Heating",
  description: "Professional plumbing services including pipe repair, drain cleaning, water heater repair, leak detection, and more. Serving Highland Park, NJ.",
};

const services = [
  {
    name: "Pipe Repair",
    description: "Expert repair of burst, leaking, or damaged pipes with minimal disruption to your property. We use advanced techniques to diagnose and fix pipe issues quickly.",
    icon: PipetteIcon,
    features: ["Emergency repairs", "Pipe relining", "Pipe replacement", "Frozen pipe thawing"],
  },
  {
    name: "Toilet Installation",
    description: "Professional toilet installation and replacement services for any bathroom. We handle everything from basic installations to high-efficiency upgrades.",
    icon: Wrench,
    features: ["New installations", "Toilet replacement", "Repair services", "Low-flow options"],
  },
  {
    name: "Faucet Replacement",
    description: "Upgrade or replace your faucets with precision installation and quality fixtures. We work with all major brands and styles.",
    icon: ShowerHead,
    features: ["Kitchen faucets", "Bathroom faucets", "Shower fixtures", "Outdoor faucets"],
  },
  {
    name: "Drain Cleaning",
    description: "Clear stubborn clogs and maintain free-flowing drains with our professional service. We use state-of-the-art equipment for thorough cleaning.",
    icon: Droplets,
    features: ["Clog removal", "Hydro jetting", "Preventive maintenance", "Video inspection"],
  },
  {
    name: "Water Heater Repair",
    description: "Keep your hot water running with expert water heater repair and maintenance. We service all types including tankless water heaters.",
    icon: ThermometerSun,
    features: ["Repairs & maintenance", "Tank replacement", "Tankless installation", "Efficiency upgrades"],
  },
  {
    name: "Sewer Line Inspection",
    description: "Advanced camera inspection to identify and diagnose sewer line issues before they become major problems.",
    icon: Search,
    features: ["Video inspection", "Problem diagnosis", "Line locating", "Detailed reports"],
  },
  {
    name: "Leak Detection",
    description: "State-of-the-art technology to locate hidden leaks and prevent water damage. We find leaks others miss.",
    icon: Settings,
    features: ["Electronic detection", "Thermal imaging", "Pressure testing", "Non-invasive methods"],
  },
  {
    name: "Appliance Hookup",
    description: "Professional installation and connection of dishwashers, washing machines, refrigerators, and other water-using appliances.",
    icon: Plug,
    features: ["Dishwasher hookup", "Washing machine", "Ice maker lines", "Gas appliances"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--navy)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive plumbing solutions for residential and commercial properties in Highland Park.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.name} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Icon Section */}
                    <div className="bg-[var(--navy)] p-8 flex items-center justify-center md:w-1/3">
                      <service.icon className="h-16 w-16 text-[var(--gold)]" />
                    </div>

                    {/* Content Section */}
                    <div className="p-6 md:w-2/3">
                      <h3 className="text-xl font-serif font-bold text-[var(--navy)] mb-3">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-[var(--gold)] mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--navy)] mb-4">
              Why Choose Highland Park Plumbing & Heating?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-[var(--gold)] mb-2">24/7</div>
              <p className="font-semibold text-[var(--navy)]">Emergency Service</p>
              <p className="text-gray-600 text-sm mt-2">
                We&apos;re available around the clock for plumbing emergencies
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[var(--gold)] mb-2">12+</div>
              <p className="font-semibold text-[var(--navy)]">Years Experience</p>
              <p className="text-gray-600 text-sm mt-2">
                Over a decade of trusted service in Highland Park
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[var(--gold)] mb-2">100%</div>
              <p className="font-semibold text-[var(--navy)]">Satisfaction Guarantee</p>
              <p className="text-gray-600 text-sm mt-2">
                We stand behind every job we complete
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
