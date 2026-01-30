"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this to your backend
    console.log("Form submitted:", formData);
    setFormSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-[var(--navy)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to get started? Contact us today for a free estimate or emergency service.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-[var(--navy)] mb-6">
                Get In Touch
              </h2>
              <p className="text-gray-600 mb-8">
                Have a plumbing emergency? Need a quote? We&apos;re here to help.
                Contact us using any of the methods below, or fill out the form and
                we&apos;ll get back to you as soon as possible.
              </p>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6 flex items-start">
                    <div className="w-12 h-12 bg-[var(--navy)] rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-[var(--gold)]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-[var(--navy)]">Phone</h3>
                      <a
                        href="tel:(732) 777-1141"
                        className="text-gray-600 hover:text-[var(--navy)] transition-colors"
                      >
                        (732) 777-1141
                      </a>
                      <p className="text-sm text-[var(--gold)]">24/7 Emergency Service</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start">
                    <div className="w-12 h-12 bg-[var(--navy)] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-[var(--gold)]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-[var(--navy)]">Email</h3>
                      <a
                        href="mailto:test@gmail.com"
                        className="text-gray-600 hover:text-[var(--navy)] transition-colors"
                      >
                        test@gmail.com
                      </a>
                      <p className="text-sm text-gray-500">We respond within 24 hours</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start">
                    <div className="w-12 h-12 bg-[var(--navy)] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-[var(--gold)]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-[var(--navy)]">Address</h3>
                      <p className="text-gray-600">
                        431 S 7th Ave<br />
                        Highland Park, NJ 08904
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start">
                    <div className="w-12 h-12 bg-[var(--navy)] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-[var(--gold)]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-[var(--navy)]">Hours</h3>
                      <p className="text-gray-600">
                        Emergency Service: 24/7<br />
                        Office Hours: Mon-Fri 8am-6pm
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-8">
                  {formSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-serif font-bold text-[var(--navy)] mb-2">
                        Thank You!
                      </h3>
                      <p className="text-gray-600">
                        We&apos;ve received your message and will get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-2xl font-serif font-bold text-[var(--navy)] mb-6">
                        Send Us a Message
                      </h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Your Name *
                          </label>
                          <Input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Smith"
                            className="w-full"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Phone Number
                          </label>
                          <Input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(732) 555-1234"
                            className="w-full"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Message *
                          </label>
                          <Textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your plumbing needs..."
                            className="w-full"
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-[var(--navy)] hover:bg-[var(--navy-light)] text-white font-semibold"
                        >
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.8762454456396!2d-74.42766682394684!3d40.49731737142036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3c6e2c5a6f9f7%3A0x1b8e1c9f8f8e8f8e!2s431%20S%207th%20Ave%2C%20Highland%20Park%2C%20NJ%2008904!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Highland Park Plumbing & Heating Location"
        />
      </section>
    </>
  );
}
