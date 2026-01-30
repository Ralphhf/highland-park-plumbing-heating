import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--navy)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">
              Highland Park Plumbing & Heating
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Trusted experts for all your plumbing needs. Licensed, insured, and committed to exceptional service.
            </p>
            <div className="mt-4 flex items-center text-[var(--gold)]">
              <span className="text-2xl font-bold">12</span>
              <span className="ml-2 text-sm text-gray-300">Years of Excellence</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Pipe Repair</li>
              <li>Toilet Installation</li>
              <li>Faucet Replacement</li>
              <li>Drain Cleaning</li>
              <li>Water Heater Repair</li>
              <li>Leak Detection</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-[var(--gold)] mr-3 mt-0.5 flex-shrink-0" />
                <a href="tel:(732) 777-1141" className="text-gray-300 hover:text-white transition-colors">
                  (732) 777-1141
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-[var(--gold)] mr-3 mt-0.5 flex-shrink-0" />
                <a href="mailto:test@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  test@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-[var(--gold)] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  431 S 7th Ave<br />
                  Highland Park, NJ 08904
                </span>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-[var(--gold)] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  24/7 Emergency Service
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--navy-light)]">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Highland Park Plumbing & Heating. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Licensed & Insured Plumbing Professionals
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
