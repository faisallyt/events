"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Users, MessageSquare, Send } from "lucide-react";
import { EVENT_CATEGORIES } from "@/lib/constants/events";

const quotationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
  eventType: z.string().min(1, "Please select an event type"),
  eventDate: z.string().min(1, "Please select a date"),
  guestCount: z.number().min(10, "Minimum 10 guests required"),
  venue: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
});

type QuotationFormData = z.infer<typeof quotationSchema>;

export default function QuotationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuotationFormData>({
    resolver: zodResolver(quotationSchema),
  });

  const onSubmit = async (data: QuotationFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quotation", {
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
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {submitSuccess && (
        <div className="mb-8 p-6 border-2 border-black bg-white animate-slide-down">
          <p className="font-bold text-lg mb-2">✓ Request Received!</p>
          <p className="text-gray-600 font-light">
            We&apos;ll send your personalized quotation within 20 minutes. Check
            your email and phone.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Personal Information */}
        <div>
          <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight font-display">
            Personal Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                Full Name *
              </label>
              <input
                {...register("name")}
                type="text"
                className="input-field"
                placeholder="Enter your full name"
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
                placeholder="10-digit mobile number"
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6">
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
        </div>

        <div className="h-px bg-gray-300" />

        {/* Event Details */}
        <div>
          <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight font-display">
            Event Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                Event Type *
              </label>
              <select {...register("eventType")} className="input-field">
                <option value="">Select event type</option>
                {EVENT_CATEGORIES.map((category) => (
                  <optgroup key={category.id} label={category.name}>
                    {category.subcategories?.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.eventType && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.eventType.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                Event Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <input
                  {...register("eventDate")}
                  type="date"
                  className="input-field pl-12"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              {errors.eventDate && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.eventDate.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                Expected Guests *
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <input
                  {...register("guestCount", { valueAsNumber: true })}
                  type="number"
                  className="input-field pl-12"
                  placeholder="Number of guests"
                  min="10"
                />
              </div>
              {errors.guestCount && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.guestCount.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                Budget Range
              </label>
              <select {...register("budget")} className="input-field">
                <option value="">Select budget range</option>
                <option value="under-1L">Under ₹1 Lakh</option>
                <option value="1L-3L">₹1-3 Lakhs</option>
                <option value="3L-5L">₹3-5 Lakhs</option>
                <option value="5L-10L">₹5-10 Lakhs</option>
                <option value="10L+">₹10+ Lakhs</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
              Venue Preference
            </label>
            <input
              {...register("venue")}
              type="text"
              className="input-field"
              placeholder="Your venue or let us suggest"
            />
          </div>
        </div>

        <div className="h-px bg-gray-300" />

        {/* Message */}
        <div>
          <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight font-display">
            Additional Information
          </h3>
          <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
            Tell Us About Your Vision
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5 pointer-events-none" />
            <textarea
              {...register("message")}
              rows={5}
              className="input-field pl-12 resize-none"
              placeholder="Share your ideas, theme preferences, special requirements, or any specific details..."
            />
          </div>
        </div>

        {/* WhatsApp Option */}
        <div className="border-2 border-black p-8 bg-gray-50">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">💬</div>
            <div className="flex-1">
              <h4 className="font-bold text-lg mb-2 uppercase tracking-wide">
                Prefer Voice Message?
              </h4>
              <p className="text-gray-600 mb-4 font-light">
                Send us a voice note on WhatsApp describing your event at{" "}
                <strong className="text-black">+91 12345 67890</strong>
              </p>
              <a
                href="https://wa.me/911234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-black text-white hover:bg-gray-800 font-semibold uppercase text-sm tracking-wider transition-all">
                <Send className="w-4 h-4" />
                <span>Open WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2">
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Get Free Quote in 20 Minutes</span>
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-600 font-light">
          By submitting, you agree to receive communication from EventVista
        </p>
      </form>
    </div>
  );
}
