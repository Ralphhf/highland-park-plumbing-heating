import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 bg-[var(--navy)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Need a Plumber? We&apos;re Here to Help
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Available 24/7 for emergencies. Contact us today for fast, reliable plumbing
            services from trusted professionals.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[var(--gold)] hover:bg-[var(--gold-dark)] text-[var(--navy)] font-semibold text-lg px-8 py-6"
            >
              <a href="tel:(732) 777-1141">
                <Phone className="mr-2 h-5 w-5" />
                (732) 777-1141
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--navy)] font-semibold text-lg px-8 py-6"
            >
              <Link href="/contact">
                Request a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-300">
            <div className="flex items-center">
              <span className="text-3xl font-bold text-[var(--gold)] mr-2">12+</span>
              <span>Years Experience</span>
            </div>
            <div className="flex items-center">
              <span className="text-3xl font-bold text-[var(--gold)] mr-2">24/7</span>
              <span>Emergency Service</span>
            </div>
            <div className="flex items-center">
              <span className="text-3xl font-bold text-[var(--gold)] mr-2">100%</span>
              <span>Satisfaction Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
