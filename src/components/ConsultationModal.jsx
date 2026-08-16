import React, { useState } from 'react';
import { X, CheckCircle, Shield, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import useLockBody from '../hooks/useLockBody';

export default function ConsultationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'New Delhi (Lutyens / Chhatarpur)',
    propertyType: 'Luxury Penthouse (Camellias / Magnolias)',
    sqFt: '6,000 - 10,000 sq. ft.',
    budgetRange: '₹10 Cr - ₹25 Cr (USD $1.2M - $3M)',
    preferredPrincipal: 'Éléonore Vance & Mateo Rossi (Founding Principals)',
    date: '2026-08-28',
    timeSlot: '15:00 (IST New Delhi)',
    notes: '',
  });

  const [bookingCode, setBookingCode] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLockBody(isOpen);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = 'ELYSEE-DELHI-' + Math.floor(10000 + Math.random() * 90000);
    setBookingCode(randomCode);
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#141413', '#FAF8F5', '#C5A880']
      });
    } catch (err) {
      console.error(err);
    }
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in">
      <div
        className="bg-[#FAF8F5] border border-[#E5DFD3] rounded-t-[32px] sm:rounded-4xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[92dvh] overflow-y-auto"
        style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1.5rem)' }}
      >
        {/* Drag Handle Bar on Mobile */}
        <div className="w-12 h-1 bg-[#D6D0C4] rounded-full mx-auto mb-4 sm:hidden" />

        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2 rounded-full bg-[#F4EFEA] text-[#141413] hover:bg-[#EAE3D9] transition-colors cursor-pointer select-none"
          aria-label="Close consultation modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="mb-6 sm:mb-8">
              <span className="px-3 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-xs sm:text-sm font-light tracking-wide inline-flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#141413]" />
                <span>New Delhi Flagship Advisory</span>
              </span>
              {/* Size 2: text-2xl */}
              <h2 className="heading-section text-xl sm:text-2xl text-[#141413] mt-2 font-normal">
                Schedule a Confidential Consultation
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5650] mt-1 font-light">
                Direct consultation with our Founding Principals at The Dhan Mill, New Delhi or on-site at your residence.
              </p>

              {/* Step indicator */}
              <div className="flex items-center space-x-2 mt-4">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 flex items-center">
                    <div
                      className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                        step >= s ? 'bg-[#141413]' : 'bg-[#E5DFD3]'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* FORM BODY */}
            <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); setStep(step + 1); }}>
              {/* STEP 1: Client & Location Details */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-xs sm:text-sm uppercase font-normal text-[#141413]">
                    Step 1 of 3: Patron Details & Residence
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Vikram Singhania"
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="patron@singhania-group.com"
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Private Telephone / Mobile *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98100 12345"
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Property City / Enclave *
                      </label>
                      <input
                        type="text"
                        name="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. The Camellias Gurgaon, Lutyens' Delhi"
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="btn-pill-dark text-sm font-normal py-3 px-8 cursor-pointer select-none active:scale-95"
                    >
                      <span>Proceed to Scope</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Scope & Investment */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-xs sm:text-sm uppercase font-normal text-[#141413]">
                    Step 2 of 3: Architectural Scope & Budget
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Property Type
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      >
                        <option value="Luxury Penthouse (Camellias / Magnolias)">Luxury Penthouse (Camellias / Magnolias)</option>
                        <option value="Lutyens' / Heritage Bungalow">Lutyens' / Heritage Bungalow</option>
                        <option value="Farmhouse Sanctuary (Chhatarpur)">Farmhouse Sanctuary (Chhatarpur / Westend)</option>
                        <option value="Boutique Commercial / Corporate Lounge">Boutique Commercial / Corporate Lounge</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Approximate Floor Area
                      </label>
                      <select
                        name="sqFt"
                        value={formData.sqFt}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      >
                        <option value="3,000 - 6,000 sq. ft.">3,000 – 6,000 sq. ft. (Luxury Apartment)</option>
                        <option value="6,000 - 10,000 sq. ft.">6,000 – 10,000 sq. ft. (Duplex Penthouse)</option>
                        <option value="10,000 - 20,000+ sq. ft.">10,000 – 20,000+ sq. ft. (Bungalow / Farmhouse)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                      Anticipated Total Project Budget
                    </label>
                    <select
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                    >
                      <option value="₹5 Cr - ₹10 Cr">₹5.0 Crore – ₹10.0 Crore</option>
                      <option value="₹10 Cr - ₹25 Cr">₹10.0 Crore – ₹25.0 Crore</option>
                      <option value="₹25 Cr+">₹25.0 Crore+ (Bespoke Master Estate)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                      Key Architectural Aspirations / Specific Notes
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="e.g. Sourcing Italian marble slabs, Poliform joinery..."
                      className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-2.5 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-sm font-light text-[#5A5650] hover:text-[#141413] cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="btn-pill-dark text-sm font-normal py-3 px-8 cursor-pointer select-none active:scale-95"
                    >
                      <span>Select Appointment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Consultation Schedule */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-xs sm:text-sm uppercase font-normal text-[#141413]">
                    Step 3 of 3: Principal & Appointment Time
                  </p>

                  <div>
                    <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                      Lead Principal Architect
                    </label>
                    <select
                      name="preferredPrincipal"
                      value={formData.preferredPrincipal}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                    >
                      <option value="Éléonore Vance & Mateo Rossi (Founding Principals)">Éléonore Vance & Mateo Rossi (Founding Principals — New Delhi / Milan)</option>
                      <option value="Raghav Mehra (Head of Architecture)">Raghav Mehra (Head of Architecture — Delhi NCR)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-normal text-[#141413] block mb-1">
                        Time Slot (IST) *
                      </label>
                      <select
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E5DFD3] rounded-2xl px-4 py-3 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
                      >
                        <option value="11:30 (IST New Delhi Studio)">11:30 AM (IST The Dhan Mill Studio)</option>
                        <option value="15:00 (IST New Delhi Studio)">3:00 PM (IST The Dhan Mill Studio)</option>
                        <option value="17:30 (IST On-Site at Residence)">5:30 PM (IST On-Site at Residence)</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-3.5 bg-[#F4EFEA] rounded-2xl border border-[#E5DFD3] flex items-center space-x-2 text-xs sm:text-sm text-[#5A5650] font-light">
                    <Shield className="w-4 h-4 text-[#141413] flex-shrink-0" />
                    <span>All patron blueprints are protected under strict NDA.</span>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-sm font-light text-[#5A5650] hover:text-[#141413] cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="btn-pill-dark text-sm font-normal py-3.5 px-8 cursor-pointer shadow-lg select-none active:scale-95"
                    >
                      <span>Confirm VIP Consultation</span>
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          /* SUCCESS CONFIRMATION */
          <div className="text-center py-6 space-y-6 animate-fade-in">
            <div className="w-16 h-16 bg-[#141413] text-[#FAF8F5] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-xs sm:text-sm font-light tracking-wide inline-block">
                Consultation Reserved
              </span>
              {/* Size 2: text-2xl */}
              <h2 className="heading-section text-2xl text-[#141413] mt-2 font-normal">
                Dialogue Scheduled
              </h2>
              <p className="text-sm text-[#5A5650] mt-2 max-w-md mx-auto leading-relaxed font-light">
                Thank you, <strong className="text-[#141413] font-normal">{formData.name || 'Patron'}</strong>. Your private advisory session with <strong className="text-[#141413] font-normal">{formData.preferredPrincipal}</strong> has been confirmed.
              </p>
            </div>

            {/* Booking Details */}
            <div className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl p-6 text-left max-w-md mx-auto space-y-3 shadow-md">
              <div className="flex justify-between items-center pb-3 border-b border-[#E5DFD3]">
                <span className="text-xs sm:text-sm text-[#5A5650] font-normal">Reference Code</span>
                <span className="font-mono text-xs sm:text-sm font-normal text-[#141413] bg-[#F4EFEA] px-2.5 py-1 rounded-lg">
                  {bookingCode}
                </span>
              </div>
              <div className="text-xs sm:text-sm space-y-1.5 text-[#5A5650] font-light">
                <p><strong className="text-[#141413] font-normal">Property:</strong> {formData.propertyType} ({formData.location})</p>
                <p><strong className="text-[#141413] font-normal">Proposed Slot:</strong> {formData.date} at {formData.timeSlot}</p>
                <p><strong className="text-[#141413] font-normal">Desk Line:</strong> +91 (011) 4988 5500</p>
              </div>
            </div>

            <button
              onClick={resetAndClose}
              className="btn-pill-dark text-sm font-normal py-3 px-8 cursor-pointer select-none active:scale-95"
            >
              Return to Showcase
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
