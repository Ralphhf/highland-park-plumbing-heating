"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    author: "Emily Johnson",
    role: "Property Manager",
    content: "Highland Park Plumbing & Heating is my go-to for all of our apartment buildings. They are licensed, insured, and provide fast, reliable emergency service 24/7. Their technicians are always professional and get the job done right the first time.",
    rating: 5,
  },
  {
    author: "Michael Rodriguez",
    role: "Business Owner",
    content: "I own a small restaurant and have used Highland Park Plumbing & Heating for years. Their drain cleaning and leak detection services are exceptional. They always arrive on time and their work is top-notch. I highly recommend them to any business owner.",
    rating: 5,
  },
  {
    author: "Sarah Thompson",
    role: "Homeowner",
    content: "I had a major pipe leak that flooded my basement. Highland Park Plumbing sent a technician right away who quickly located and repaired the leak. They even helped with the water cleanup. Great service and fair pricing - I'm a customer for life!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[var(--gold)] font-medium mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--navy)] mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our valued customers have to say
            about their experience with Highland Park Plumbing & Heating.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-[var(--muted)] border-0">
                <CardContent className="p-8">
                  <Quote className="h-10 w-10 text-[var(--gold)] mb-4" />

                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-[var(--gold)] fill-[var(--gold)]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-700 leading-relaxed mb-6">
                    &quot;{testimonial.content}&quot;
                  </p>

                  {/* Author */}
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-[var(--navy)]">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
