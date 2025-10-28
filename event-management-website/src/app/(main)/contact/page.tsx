"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        reset();
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">Get In Touch</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Have questions? Want to discuss your event? We&apos;re here to help.
            Reach out and let&apos;s start planning something extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-2 border-black mb-20">
          {/* Contact Info */}
          <div className="lg:col-span-1 bg-black text-white p-12">
            <h2 className="text-2xl font-bold mb-10 uppercase tracking-tight font-display">
              Contact Information
            </h2>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2 uppercase tracking-wide text-sm">
                    Address
                  </h3>
                  <p className="text-gray-300 font-light">
                    123 Event Plaza
                    <br />
                    Connaught Place
                    <br />
                    New Delhi - 110001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2 uppercase tracking-wide text-sm">
                    Phone
                  </h3>
                  <a
                    href="tel:+911234567890"
                    className="text-gray-300 hover:text-white transition-colors font-light">
                    +91 12345 67890
                  </a>
                  <p className="text-sm text-gray-400 mt-1">Mon-Sat, 9AM-8PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2 uppercase tracking-wide text-sm">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@eventvista.com"
                    className="text-gray-300 hover:text-white transition-colors font-light">
                    hello@eventvista.com
                  </a>
                  <p className="text-sm text-gray-400 mt-1">24/7 Support</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2 uppercase tracking-wide text-sm">
                    Business Hours
                  </h3>
                  <p className="text-gray-300 font-light">
                    Monday - Saturday
                    <br />
                    9:00 AM - 8:00 PM
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Sunday by appointment
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-12 border-t border-gray-700">
              <h3 className="font-semibold mb-6 uppercase tracking-wide text-sm">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                {["Fb", "Ig", "Tw", "Li"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 border border-gray-700 hover:border-white flex items-center justify-center text-xs font-medium hover:bg-white hover:text-black transition-all duration-300">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 p-12 lg:p-16">
            <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight font-display">
              Send Us a Message
            </h2>

            {submitSuccess && (
              <div className="mb-8 p-4 border-2 border-black bg-gray-50">
                <p className="font-semibold">✓ Message sent successfully!</p>
                <p className="text-sm text-gray-600 mt-1">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    className="input-field"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    className="input-field"
                    placeholder="10-digit number"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  {...register("email")}
                  type="email"
                  className="input-field"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                  Subject *
                </label>
                <input
                  {...register("subject")}
                  type="text"
                  className="input-field"
                  placeholder="What's this regarding?"
                />
                {errors.subject && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                  Message *
                </label>
                <textarea
                  {...register("message")}
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Tell us about your event or inquiry..."
                />
                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="border-2 border-black h-96 bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 font-light">
              Map Integration Coming Soon
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Connaught Place, New Delhi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
