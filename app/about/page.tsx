import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Award, Clock, Users } from "lucide-react";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About Us | Highland Park Plumbing & Heating",
  description: "Learn about Highland Park Plumbing & Heating - 12 years of trusted plumbing service in Highland Park, NJ. Licensed, insured, and committed to excellence.",
};

const values = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed and insured plumbing professionals you can trust with your home.",
  },
  {
    icon: Award,
    title: "Quality Workmanship",
    description: "We pride ourselves on getting the job done right the first time, every time.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Plumbing emergencies don't wait, and neither do we. Available around the clock.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our top priority. We treat every customer like family.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--navy)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              About Us
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trusted plumbing experts serving the Highland Park community for over 12 years.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/hero.jpg"
                alt="Highland Park Plumbing & Heating team"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <p className="text-[var(--gold)] font-medium mb-2">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--navy)] mb-6">
                Trusted Experts for All Your Plumbing Needs
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-4">
                  At Highland Park Plumbing & Heating, we are a team of licensed and insured
                  plumbing professionals committed to providing exceptional service to homeowners
                  in the Highland Park area. With years of combined experience, we have the
                  expertise to handle any plumbing challenge, from routine maintenance to
                  emergency repairs.
                </p>
                <p className="mb-4">
                  Whether you&apos;re dealing with a leaky faucet, a clogged drain, or a malfunctioning
                  water heater, our skilled technicians have the tools and know-how to get the job
                  done right the first time. We pride ourselves on our prompt response times and
                  our unwavering dedication to customer satisfaction.
                </p>
                <p>
                  Available 24/7 for emergency service, we understand the importance of addressing
                  plumbing issues quickly and efficiently to minimize disruption to your daily life.
                  At Highland Park Plumbing & Heating, your satisfaction is our top priority.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-[var(--gold)]">12+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-[var(--gold)]">1000+</p>
                  <p className="text-sm text-gray-600">Jobs Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-[var(--gold)]">100%</p>
                  <p className="text-sm text-gray-600">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[var(--gold)] font-medium mb-2">Our Values</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--navy)] mb-4">
              Why Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re not just plumbers - we&apos;re your neighbors, committed to keeping
              Highland Park homes running smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-[var(--navy)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-[var(--gold)]" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-[var(--navy)] mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
