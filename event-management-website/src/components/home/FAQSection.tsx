"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const faqs = [
  {
    question: "How quickly can I get a quotation?",
    answer:
      "We provide detailed quotations within 20 minutes! Simply fill out our form or send us a voice message describing your event, and our team will prepare a personalized quote with pricing breakdown.",
  },
  {
    question: "Do you handle events outside Delhi NCR?",
    answer:
      "While we primarily serve Delhi NCR (Delhi, Noida, Gurgaon, Ghaziabad, Faridabad), we can arrange events in nearby cities. Contact us with your location for availability.",
  },
  {
    question: "Can I customize every aspect of my event?",
    answer:
      "Absolutely! From themes and decor to food menus and entertainment - everything is 100% customizable. You can mix and match options or create something entirely unique.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation policies vary based on the event date and advance booking. Generally, cancellations made 30+ days before the event receive 80% refund, 15-30 days receive 50%, and less than 15 days are non-refundable. Detailed terms are provided in your contract.",
  },
  {
    question: "Do you provide venues or only event management?",
    answer:
      "We offer both! We have partnerships with 50+ premium venues across Delhi NCR, or we can plan your event at your chosen venue. Venue booking assistance is included in our services.",
  },
  {
    question: "What payment options do you accept?",
    answer:
      "We accept bank transfers, UPI, credit/debit cards, and cheques. Payment is typically divided into 3 installments: 30% advance, 50% one week before the event, and 20% on the event day.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "For best availability, we recommend booking 2-3 months in advance for small events and 4-6 months for weddings. However, we can accommodate last-minute bookings based on availability.",
  },
  {
    question: "Are all vendors verified and insured?",
    answer:
      "Yes! All our partner vendors (decorators, caterers, photographers, etc.) are personally verified, have proper licenses, and carry liability insurance for your peace of mind.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. Can&apos;t find what
            you&apos;re looking for? Contact us directly!
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors">
                <h3 className="font-semibold text-lg text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-300",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  openIndex === index ? "max-h-96" : "max-h-0"
                )}>
                <p className="px-6 pb-6 text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a href="/contact" className="btn-primary">
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
