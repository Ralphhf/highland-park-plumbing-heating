"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { motion } from "framer-motion";
import { CTA } from "@/components/sections/CTA";

const portfolioImages = [
  {
    id: 1,
    src: "/images/portfolio-1.jpg",
    alt: "Professional pipe installation",
    caption: "Commercial pipe installation",
  },
  {
    id: 2,
    src: "/images/portfolio-2.jpg",
    alt: "Plumbing system maintenance",
    caption: "Plumbing system maintenance",
  },
  {
    id: 3,
    src: "/images/portfolio-3.jpg",
    alt: "Faucet installation",
    caption: "Modern faucet installation",
  },
  {
    id: 4,
    src: "/images/portfolio-4.jpg",
    alt: "Pipe repair work",
    caption: "Precision pipe repair",
  },
  {
    id: 5,
    src: "/images/portfolio-5.jpg",
    alt: "Faucet selection",
    caption: "Quality fixture installation",
  },
  {
    id: 6,
    src: "/images/portfolio-6.jpg",
    alt: "Vintage style faucets",
    caption: "Classic fixture upgrades",
  },
  {
    id: 7,
    src: "/images/portfolio-7.jpg",
    alt: "Kitchen sink installation",
    caption: "Kitchen plumbing solutions",
  },
  {
    id: 8,
    src: "/images/portfolio-8.jpg",
    alt: "Water heater installation",
    caption: "Water heater installation",
  },
];

export default function PortfolioPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--navy)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Our Work
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Browse examples of our professional plumbing work throughout Highland Park.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(index)}
              >
                <div className="relative h-64 overflow-hidden rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-200">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[var(--navy)]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end">
                    <p className="text-white font-medium p-4">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full">
            <Image
              src={portfolioImages[selectedImage].src}
              alt={portfolioImages[selectedImage].alt}
              fill
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-8 text-white text-lg">
            {portfolioImages[selectedImage].caption}
          </p>

          {/* Navigation */}
          <button
            className="absolute left-4 text-white text-4xl hover:text-gray-300 p-2"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev === 0 ? portfolioImages.length - 1 : (prev ?? 0) - 1
              );
            }}
          >
            &#8249;
          </button>
          <button
            className="absolute right-4 text-white text-4xl hover:text-gray-300 p-2"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev === portfolioImages.length - 1 ? 0 : (prev ?? 0) + 1
              );
            }}
          >
            &#8250;
          </button>
        </div>
      )}

      {/* Description */}
      <section className="py-16 bg-[var(--muted)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-[var(--navy)] mb-4">
              Quality Craftsmanship You Can Trust
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Every project we undertake is completed with the highest standards of workmanship.
              From simple repairs to complex installations, we take pride in delivering results
              that exceed our customers&apos; expectations. Our portfolio showcases just a small
              selection of the thousands of successful projects we&apos;ve completed throughout
              Highland Park.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
