import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { servicesData, processSteps, faqsData } from '../data/services';
import InvestmentCalculator from '../components/InvestmentCalculator';
import gsap from 'gsap';

export default function Services({ currency, openConsultation }) {
  const [openFaq, setOpenFaq] = useState(0);
  const containerRef = useRef(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? -1 : idx);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-service-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-service-grid",
            start: "top 80%",
            once: true
          }
        }
      );

      gsap.fromTo(
        ".gsap-process-step",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-process-grid",
            start: "top 80%",
            once: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-24 space-y-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
          Services & Systems
        </span>
        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-5xl font-normal text-[#141413]">
          Turnkey Architecture & Bespoke Joinery
        </h1>
        <p className="text-sm text-[#5A5650] font-light leading-relaxed">
          From spatial replanning and quarry sourcing to custom Italian joinery and final white-glove art placement, our atelier provides uncompromised spatial oversight.
        </p>
      </div>

      {/* 2. Flagship Service Disciplines */}
      <div className="gsap-service-grid grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((srv) => (
          <div
            key={srv.id}
            className="gsap-service-card bg-[#FFFFFF] border border-[#E5DFD3] rounded-4xl p-8 sm:p-10 space-y-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                {/* Size 2: text-2xl */}
                <span className="font-display text-2xl text-[#141413] font-normal">{srv.number}</span>
                <span className="text-sm font-mono text-[#5A5650] bg-[#F4EFEA] px-3.5 py-1 rounded-full font-light">
                  {srv.timeline}
                </span>
              </div>

              <div>
                {/* Size 2: text-2xl */}
                <h2 className="font-display text-2xl font-normal text-[#141413]">{srv.title}</h2>
                <p className="text-sm text-[#5A5650] font-light mt-1">{srv.tagline}</p>
              </div>

              <p className="text-sm text-[#5A5650] leading-relaxed font-light">
                {srv.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-sm uppercase tracking-wider text-[#141413] font-normal">Key Inclusions:</p>
                <div className="space-y-1.5">
                  {srv.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-[#5A5650] font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9E7D53] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5DFD3] flex items-center justify-between">
              <span className="text-sm text-[#5A5650] italic font-light">Ideal: {srv.idealFor}</span>
              <button
                onClick={openConsultation}
                className="btn-pill-dark text-sm font-normal py-2 px-5 cursor-pointer"
              >
                Inquire
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Interactive Investment Calculator */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
            Investment Modeling
          </span>
          {/* Size 3: text-5xl */}
          <h2 className="heading-section text-5xl font-normal text-[#141413]">
            Interactive Cost & Scope Calculator
          </h2>
          <p className="text-sm text-[#5A5650] font-light">
            Model construction, joinery, and furnishing budgets across square footage and property types.
          </p>
        </div>

        <InvestmentCalculator currency={currency} openConsultation={openConsultation} />
      </div>

      {/* 4. Architectural Process */}
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          {/* Size 3: text-5xl */}
          <h2 className="heading-section text-5xl font-normal text-[#141413]">
            How We Execute Your Sanctuary
          </h2>
        </div>

        <div className="gsap-process-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="gsap-process-step bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl p-6 space-y-3 shadow-sm"
            >
              {/* Size 2: text-2xl */}
              <span className="font-display text-2xl text-[#141413] font-normal">{step.step}</span>
              <h3 className="font-display text-sm font-normal text-[#141413]">{step.title}</h3>
              <p className="text-sm text-[#5A5650] leading-relaxed font-light">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. FAQs */}
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          {/* Size 3: text-5xl */}
          <h2 className="heading-section text-5xl font-normal text-[#141413]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqsData.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex justify-between items-center cursor-pointer hover:bg-[#F8F5F0] transition-colors"
                >
                  <span className="font-display text-sm text-[#141413] font-normal pr-4">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#141413] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#8A857D] flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-[#5A5650] font-light leading-relaxed border-t border-[#F2EFE9] pt-4 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
