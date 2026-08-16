import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact({ openConsultation }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#141413', '#FAF8F5', '#C5A880']
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 space-y-16 sm:space-y-24 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-xs sm:text-sm font-light tracking-wide inline-block">
          Direct Concierge
        </span>
        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-4xl sm:text-5xl font-normal text-[#141413]">
          Initiate a Conversation.
        </h1>
        <p className="text-sm text-[#5A5650] font-light leading-relaxed">
          We welcome confidential inquiries from private homeowners, family offices, architectural patrons, and selective commercial developers across Delhi NCR and internationally.
        </p>
      </div>

      {/* 2. Main Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Inquiry Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl sm:rounded-4xl p-6 sm:p-12 shadow-xl space-y-6 sm:space-y-8">
          {/* Size 2: text-2xl */}
          <h2 className="heading-section text-xl sm:text-2xl font-normal text-[#141413]">
            Submit a Project Brief
          </h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Julian Vance"
                    className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="patron@domain.com"
                    className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98100 12345"
                    className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                    Residence Location
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. The Camellias Gurgaon, Lutyens' Delhi"
                    className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                  Project Notes or Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Overview of your residence, target timeline, scope..."
                  className="w-full bg-[#FAF8F5] border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                <button
                  type="submit"
                  className="btn-pill-dark text-sm font-normal py-3 px-8 cursor-pointer shadow-md justify-center select-none active:scale-95"
                >
                  <span>Submit Inquiry</span>
                </button>

                <button
                  type="button"
                  onClick={openConsultation}
                  className="text-xs sm:text-sm font-normal text-[#141413] underline cursor-pointer hover:text-[#9E7D53] text-center"
                >
                  Or Schedule Direct VIP Appointment →
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-10 space-y-4 animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-[#141413] text-[#FAF8F5] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              {/* Size 2: text-2xl */}
              <h3 className="font-display text-2xl font-normal text-[#141413]">Inquiry Received</h3>
              <p className="text-sm text-[#5A5650] max-w-md mx-auto leading-relaxed font-light">
                Thank you, {formData.name || 'Patron'}. Our Managing Director has received your transmission and will review it promptly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 bg-[#F4EFEA] text-[#141413] rounded-full text-sm font-normal cursor-pointer select-none active:scale-95"
              >
                Send Another Note
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Global Ateliers */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0F0F0E] text-[#FAF8F5] rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-[#2E2D2A] space-y-6 shadow-xl">
            <span className="text-xs sm:text-sm uppercase tracking-wider text-[#C5A880] font-light">
              Flagship Atelier
            </span>
            {/* Size 2: text-2xl */}
            <h3 className="font-display text-xl sm:text-2xl font-normal text-[#FAF8F5]">
              The Dhan Mill • New Delhi
            </h3>
            <p className="text-sm text-[#A09A90] font-light leading-relaxed">
              Located at The Dhan Mill, Chhatarpur, our flagship studio houses our material library of over 1,200 Italian quarry specimens and bespoke joinery mockups.
            </p>

            <div className="pt-4 border-t border-[#242321] space-y-2 text-xs sm:text-sm text-[#FAF8F5] font-light">
              <p className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>The Dhan Mill, 100 Feet Road, Chhatarpur, New Delhi 110074</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>+91 (011) 4988 5500</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>delhi@atelier-elysee.com</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl p-6 space-y-2 shadow-sm">
              <h4 className="font-display text-sm font-normal text-[#141413]">Mumbai Studio</h4>
              <p className="text-xs sm:text-sm text-[#5A5650] leading-relaxed font-light">
                Altamount Road, Cumballa Hill<br />
                Mumbai 400026<br />
                <span className="text-[#141413] font-normal">+91 (022) 6740 9200</span>
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl p-6 space-y-2 shadow-sm">
              <h4 className="font-display text-sm font-normal text-[#141413]">Dubai Studio</h4>
              <p className="text-xs sm:text-sm text-[#5A5650] leading-relaxed font-light">
                Gate Village 04, DIFC<br />
                Dubai, UAE<br />
                <span className="text-[#141413] font-normal">+971 4 362 7000</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
