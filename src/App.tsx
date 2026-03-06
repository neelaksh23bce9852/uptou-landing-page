import React, { useState } from "react";
import { Toaster, toast } from "sonner";

// Use fallback to prevent "undefined" type issues in fetch
const API_URL = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || "";

export default function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    address: "",
    service: "",
    priceRange: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateVijayawadaAddress = (address: string): boolean => {
    const vijayawadaKeywords = [
      'vijayawada',
      'bezawada',
      'krishna district',
      'andhra pradesh',
      'ap',
      'guntur road',
      'bandar road',
      'mg road',
      'eluru road',
      'benz circle',
      'one town',
      'labbipet',
      'governorpet',
      'patamata',
      'suryaraopet',
      'gandhinagar',
      'ajit singh nagar',
      'auto nagar',
      'kankipadu',
      'nunna',
      'ibrahimpatnam',
      'gannavaram',
      'mylavaram',
      'machilipatnam road',
      'hanuman junction',
      'kanuru',
      'poranki',
      'tadepalli',
      'mangalagiri'
    ];

    const normalizedAddress = address.toLowerCase().trim();
    return vijayawadaKeywords.some(keyword =>
      normalizedAddress.includes(keyword.toLowerCase())
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Configuration check
    if (!API_URL) {
      toast.error("Submission failed: Webhook URL is not configured.");
      console.error("VITE_GOOGLE_SHEET_WEBHOOK_URL is missing in .env.local");
      return;
    }

    // Validation logic (unchanged)
    if (!formData.fullName.trim()) {
      toast.error("Please enter your full name");
      return;
    }
    if (!formData.mobileNumber.trim()) {
      toast.error("Please enter your mobile number");
      return;
    }
    if (!formData.address.trim()) {
      toast.error("Please enter your complete address");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Vijayawada address validation (unchanged)
    if (!validateVijayawadaAddress(formData.address)) {
      toast.error("Sorry, our services are currently available only in Vijayawada. Please enter a Vijayawada address.");
      return;
    }

    if (!formData.service) {
      toast.error("Please select a service");
      return;
    }
    if (!formData.priceRange) {
      toast.error("Please select a price range");
      return;
    }

    setIsSubmitting(true);
    try {
      // Direct POST call to Google Sheets Web App endpoint
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors", // Required for Google Apps Script Web App endpoints
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.mobileNumber,
          email: formData.email,
          address: formData.address,
          service: formData.service,
          priceRange: formData.priceRange,
        }),
      });

      setIsSubmitted(true);
      toast.success("Service request submitted successfully!");

      // Reset form fields
      setFormData({
        fullName: "",
        mobileNumber: "",
        email: "",
        address: "",
        service: "",
        priceRange: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-sky-600">Uptou</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 bg-sky-50 px-3 py-1 rounded-full">
                📍 Serving Vijayawada
              </span>
              <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                Book a Service
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-sky-50 to-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted Local Services in Vijayawada
          </h2>
          <p className="text-xl text-gray-600 mb-2">
            Verified workers • Transparent pricing • Fast service
          </p>
          <p className="text-lg text-sky-600 font-semibold mb-8">
            🏠 Currently serving all areas in Vijayawada
          </p>
          <button
            onClick={() => document.getElementById('service-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            Book a Service
          </button>
        </div>
      </section>

      {/* Service Area Notice */}
      <section className="bg-sky-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-6 border-l-4 border-sky-500">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-gray-900">Service Area</h3>
                <p className="text-gray-600 mt-1">
                  We currently provide services only in <strong>Vijayawada and surrounding areas</strong> including Labbipet, Governorpet, Patamata, Suryaraopet, Gandhinagar, Auto Nagar, Tadepalli, Mangalagiri, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Request Form */}
      <section id="service-form" className="bg-sky-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Request a Service in Vijayawada
            </h3>

            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Thank you!</h4>
                <p className="text-gray-600">Our team will contact you shortly.</p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: "",
                      mobileNumber: "",
                      email: "",
                      address: "",
                      service: "",
                      priceRange: "",
                    });
                  }}
                  className="mt-4 text-sky-500 hover:text-sky-600 font-semibold"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@mail.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Complete Address in Vijayawada *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="House No, Street, Area, Landmark, Vijayawada"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors resize-none"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Please include "Vijayawada" or specific area name (e.g., Labbipet, Patamata, Gandhinagar)
                  </p>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Select Service *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                    required
                  >
                    <option value="">Choose a service</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="Appliance Repair">Appliance Repair</option>
                    <option value="Carpenter">Carpenter</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range *
                  </label>
                  <select
                    id="priceRange"
                    name="priceRange"
                    value={formData.priceRange}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                    required
                  >
                    <option value="">Select price range</option>
                    <option value="₹100–₹300">₹100–₹300</option>
                    <option value="₹300–₹600">₹300–₹600</option>
                    <option value="₹600–₹1,000">₹600–₹1,000</option>
                    <option value="₹1,000+">₹1,000+</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sky-500 hover:bg-sky-600 disabled:bg-sky-300 text-white py-4 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit Service Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Trust and Safety Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Uptou in Vijayawada?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Local Verified Workers</h4>
              <p className="text-gray-600">All our service providers are from Vijayawada and background-checked</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Secure Payments</h4>
              <p className="text-gray-600">Safe and secure payment options with full protection</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Transparent Pricing</h4>
              <p className="text-gray-600">No hidden charges, clear pricing before work begins</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Work Completion Proof</h4>
              <p className="text-gray-600">Photo and video confirmation of completed work</p>
            </div>
          </div>
        </div>
      </section>

      {/* How Uptou Works */}
      <section className="py-16 px-4 bg-sky-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How Uptou Works in Vijayawada
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Submit Request</h4>
              <p className="text-gray-600">Submit your service request with Vijayawada address</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Verification</h4>
              <p className="text-gray-600">Job details are verified by our local team</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Local Worker Assigned</h4>
              <p className="text-gray-600">Skilled local worker is assigned to your job</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Work Completed</h4>
              <p className="text-gray-600">Work completed with confirmation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sky-500 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg">Uptou – Making local services simple and trustworthy in Vijayawada</p>
          <div className="mt-4 text-sky-100">
            <p>&copy; 2024 Uptou. All rights reserved. | Serving Vijayawada, Andhra Pradesh</p>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
