import QuotationForm from "@/components/forms/QuotationForm";
import { Clock, CheckCircle, Phone, Mail } from "lucide-react";

export const metadata = {
  title: "Get Free Event Quotation in 20 Minutes | EventVista",
  description:
    "Request a personalized event quotation. Fill the form or send a voice message and get detailed pricing within 20 minutes.",
};

export default function QuotationPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">Get Your Quote</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed mb-8">
            Fill out the form below and receive a detailed, personalized
            quotation within 20 minutes. No commitments, completely free.
          </p>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-0 border-2 border-black">
            {[
              { icon: Clock, text: "20-Min Response" },
              { icon: CheckCircle, text: "100% Free" },
              { icon: CheckCircle, text: "No Obligation" },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 border-black hover:bg-black hover:text-white transition-all duration-500"
                  style={{
                    borderRight: index !== 2 ? "2px solid black" : "none",
                  }}>
                  <Icon className="w-6 h-6 mb-2" />
                  <span className="text-xs uppercase tracking-wider text-center font-semibold">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white border-2 border-black p-8 md:p-16 mb-20">
          <QuotationForm />
        </div>

        {/* Alternative Contact Methods */}
        <div>
          <h2 className="text-3xl font-bold mb-12 text-center uppercase tracking-tight font-display">
            Or Contact Us Directly
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black">
            {[
              {
                icon: Phone,
                title: "Call Us",
                info: "+91 12345 67890",
                link: "tel:+911234567890",
              },
              {
                icon: Mail,
                title: "Email Us",
                info: "hello@eventvista.com",
                link: "mailto:hello@eventvista.com",
              },
              {
                icon: Phone,
                title: "WhatsApp",
                info: "Quick Voice Messages",
                link: "https://wa.me/911234567890",
              },
            ].map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.link}
                  className="p-10 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group block"
                  style={{
                    borderRight: index !== 2 ? "2px solid black" : "none",
                  }}>
                  <Icon className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2 uppercase tracking-wide">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-300 font-light">
                    {method.info}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
