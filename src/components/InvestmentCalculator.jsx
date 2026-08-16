import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Calculator, CheckCircle2, ArrowRight, ShieldCheck, Building2, Home, Landmark, Store } from 'lucide-react';

export default function InvestmentCalculator({ openConsultation }) {
  const [propertyType, setPropertyType] = useState('penthouse');
  const [sqFt, setSqFt] = useState(6500);
  const [scopeTier, setScopeTier] = useState('turnkey');
  const [selectedFeatures, setSelectedFeatures] = useState([
    'monolithic-stone',
    'smart-lighting',
    'bespoke-joinery'
  ]);

  const calcRef = useRef(null);
  const [dockVisible, setDockVisible] = useState(false);

  useEffect(() => {
    const el = calcRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setDockVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const propertyTypes = [
    { id: 'penthouse', label: 'Luxury Penthouse (Camellias / Magnolias)', basePerSqFt: 380, icon: Building2 },
    { id: 'villa', label: 'Farmhouse Estate (Chhatarpur / Westend)', basePerSqFt: 440, icon: Home },
    { id: 'heritage', label: 'Lutyens\' / Jor Bagh Bungalow', basePerSqFt: 510, icon: Landmark },
    { id: 'commercial', label: 'Boutique Commercial / Corporate Salon', basePerSqFt: 350, icon: Store },
  ];

  const scopeTiers = [
    {
      id: 'furnishing',
      title: 'Bespoke Italian FF&E & Styling',
      multiplier: 0.75,
      timelineMonths: '4 – 7 Months',
      desc: 'Custom Poliform/Minotti curation, Italian marbles, Belgian textiles, and art advisory.'
    },
    {
      id: 'turnkey',
      title: 'Full Turnkey Architecture & Millwork',
      multiplier: 1.0,
      timelineMonths: '9 – 16 Months',
      desc: 'Complete spatial replanning, architectural drawings, custom joinery, bathrooms, and white-glove execution.'
    },
    {
      id: 'heritage',
      title: 'Haute Estate Restoration',
      multiplier: 1.35,
      timelineMonths: '14 – 22 Months',
      desc: 'Full conservation, heritage preservation, concealed MEP, structural glass pavilions, and bespoke modernization.'
    }
  ];

  const luxuryFeatures = [
    { id: 'monolithic-stone', name: 'Monolithic Roman Travertine / Marble Joinery', cost: 140000 },
    { id: 'smart-lighting', name: 'Museum-Grade Architectural Lighting (CRI 98+)', cost: 85000 },
    { id: 'bespoke-joinery', name: 'Full-Height Smoked French Oak Boiserie & Doors', cost: 165000 },
    { id: 'wine-vault', name: 'Climate-Controlled Glass Wine & Cigar Gallery', cost: 95000 },
    { id: 'primary-spa', name: 'Primary Suite Sanctuary with Solid Stone Soaking Tub', cost: 120000 },
  ];

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculations = useMemo(() => {
    const selectedProp = propertyTypes.find((p) => p.id === propertyType) || propertyTypes[0];
    const selectedScope = scopeTiers.find((s) => s.id === scopeTier) || scopeTiers[1];

    const baseConstruction = sqFt * selectedProp.basePerSqFt * selectedScope.multiplier;
    const featuresTotal = selectedFeatures.reduce((acc, featId) => {
      const feat = luxuryFeatures.find((f) => f.id === featId);
      return acc + (feat ? feat.cost : 0);
    }, 0);

    const totalEstimateLowUSD = (baseConstruction + featuresTotal) * 0.92;
    const totalEstimateHighUSD = (baseConstruction + featuresTotal) * 1.15;
    const designFeeLowUSD = totalEstimateLowUSD * 0.14;
    const designFeeHighUSD = totalEstimateHighUSD * 0.16;

    const formatMoney = (usdVal) => {
      const inrCrores = (usdVal * 85.0) / 10000000;
      return `₹${inrCrores.toFixed(2)} Cr`;
    };

    return {
      totalLow: formatMoney(totalEstimateLowUSD),
      totalHigh: formatMoney(totalEstimateHighUSD),
      designLow: formatMoney(designFeeLowUSD),
      designHigh: formatMoney(designFeeHighUSD),
      timeline: selectedScope.timelineMonths,
      propName: selectedProp.label,
      scopeName: selectedScope.title
    };
  }, [propertyType, sqFt, scopeTier, selectedFeatures]);

  return (
    <div ref={calcRef} className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-4xl p-6 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* LEFT COLUMN: Controls */}
        <div className="w-full lg:w-7/12 space-y-8">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-flex items-center space-x-1.5">
              <Calculator className="w-3.5 h-3.5" />
              <span>Proprietary Spatial Investment Model</span>
            </span>
            {/* Size 2: text-2xl */}
            <h3 className="heading-section text-2xl text-[#141413] mt-2 font-normal">
              Calculate Your Residence Scope & Investment
            </h3>
            <p className="text-sm text-[#5A5650] mt-2 font-light">
              Adjust parameters below for a real-time architectural estimation tailored to your residence across Delhi NCR and international locations.
            </p>
          </div>

          {/* 1. Property Type */}
          <div className="space-y-3">
            <label className="text-sm uppercase font-normal text-[#141413] block">
              1. Select Property Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {propertyTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setPropertyType(type.id)}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    propertyType === type.id
                      ? 'border-[#141413] bg-[#F8F5F0] ring-1 ring-[#141413]'
                      : 'border-[#E5DFD3] hover:border-[#141413]/50 bg-white'
                  }`}
                >
                  <span className={`mb-1 block ${propertyType === type.id ? 'text-[#9E7D53]' : 'text-[#5A5650]'}`}>
                    <type.icon className="w-6 h-6" />
                  </span>
                  <p className="text-sm font-normal text-[#141413]">{type.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Square Footage Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm uppercase font-normal text-[#141413]">
                2. Approximate Floor Area
              </label>
              <span className="font-display text-2xl font-normal text-[#141413] bg-[#F4EFEA] px-3.5 py-1 rounded-xl border border-[#E5DFD3]">
                {sqFt.toLocaleString()} sq. ft. <span className="text-sm text-[#5A5650] font-light">({Math.round(sqFt * 0.0929)} m²)</span>
              </span>
            </div>
            <input
              type="range"
              min="2000"
              max="16000"
              step="250"
              value={sqFt}
              onChange={(e) => setSqFt(Number(e.target.value))}
              className="range-lux w-full"
            />
            <div className="flex justify-between text-sm uppercase font-light text-[#5A5650]">
              <span>2,000 sq ft</span>
              <span>8,000 sq ft</span>
              <span>16,000+ sq ft</span>
            </div>
          </div>

          {/* 3. Scope Tier */}
          <div className="space-y-3">
            <label className="text-sm uppercase font-normal text-[#141413] block">
              3. Architectural Engagement Level
            </label>
            <div className="space-y-2.5">
              {scopeTiers.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setScopeTier(tier.id)}
                  className={`w-full p-4 rounded-2xl text-left border transition-all cursor-pointer flex items-start justify-between ${
                    scopeTier === tier.id
                      ? 'border-[#141413] bg-[#F8F5F0] ring-1 ring-[#141413]'
                      : 'border-[#E5DFD3] hover:border-[#141413]/50 bg-white'
                  }`}
                >
                  <div className="pr-4">
                    <p className="text-sm font-normal text-[#141413]">{tier.title}</p>
                    <p className="text-sm text-[#5A5650] font-light mt-0.5 leading-relaxed">{tier.desc}</p>
                  </div>
                  <span className="text-sm font-mono text-[#141413] whitespace-nowrap bg-white px-2.5 py-1 rounded-lg border border-[#E5DFD3] font-normal">
                    {tier.timelineMonths}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Luxury Custom Add-ons */}
          <div className="space-y-3">
            <label className="text-sm uppercase font-normal text-[#141413] block">
              4. Bespoke Architectural Features (Optional)
            </label>
            <div className="space-y-2">
              {luxuryFeatures.map((feat) => {
                const active = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    onClick={() => toggleFeature(feat.id)}
                    className={`w-full p-3.5 rounded-xl text-left border text-sm flex items-center justify-between transition-all cursor-pointer ${
                      active
                        ? 'border-[#141413] bg-[#FAF8F5] text-[#141413] font-normal'
                        : 'border-[#EAE5DB] text-[#5A5650] font-light hover:border-[#141413]/40'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          active ? 'bg-[#141413] border-[#141413] text-[#FAF8F5]' : 'border-[#8A857D]'
                        }`}
                      >
                        {active && <CheckCircle2 className="w-3 h-3 text-[#FAF8F5]" />}
                      </div>
                      <span>{feat.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Results Card */}
        <div className="w-full lg:w-5/12 bg-[#0F0F0E] text-[#FAF8F5] p-8 sm:p-10 rounded-3xl border border-[#2E2D2A] relative flex flex-col justify-between shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#242321]">
              <span className="text-sm uppercase font-normal text-[#C5A880]">
                Estimated Investment Range
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#242321] text-[#FAF8F5] text-sm font-mono font-light">
                INR
              </span>
            </div>

            <div>
              <p className="text-sm text-[#A09A90] font-light mb-1">
                Estimated Total Turnkey Scope
              </p>
              {/* Size 2: text-2xl */}
              <div className="font-display text-2xl text-[#FAF8F5] font-normal tracking-tight flex items-baseline space-x-2">
                <span>{calculations.totalLow}</span>
                <span className="text-sm text-[#8A857D] font-light">–</span>
                <span className="text-[#C5A880]">{calculations.totalHigh}</span>
              </div>
              <p className="text-sm text-[#A09A90] font-light mt-1.5 leading-relaxed">
                Includes architectural drawings, Italian quarry slabs, custom millwork, Poliform systems, and turnkey styling.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 bg-[#1C1C1A] border border-[#2E2D2A] rounded-2xl">
                <p className="text-sm uppercase tracking-wider text-[#A09A90] font-light">
                  Design & PM Fee
                </p>
                <p className="text-sm font-normal text-[#FAF8F5] mt-1">
                  {calculations.designLow} – {calculations.designHigh}
                </p>
              </div>

              <div className="p-4 bg-[#1C1C1A] border border-[#2E2D2A] rounded-2xl">
                <p className="text-sm uppercase tracking-wider text-[#A09A90] font-light">
                  Estimated Timeline
                </p>
                <p className="text-sm font-normal text-[#FAF8F5] mt-1">
                  {calculations.timeline}
                </p>
              </div>
            </div>

            <div className="pt-2 space-y-2 text-sm text-[#A09A90] font-light">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>Direct oversight by Founding Principals</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>Direct Italian quarry sourcing & dry-lay inspection</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                <span>Turnkey delivery ready for immediate living</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button
              onClick={openConsultation}
              className="w-full py-3.5 bg-[#FAF8F5] hover:bg-[#C5A880] text-[#0F0F0E] transition-colors rounded-2xl text-sm uppercase tracking-wider font-normal flex items-center justify-center space-x-2 cursor-pointer shadow-xl"
            >
              <span>Schedule VIP Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Results Dock */}
      <div
        className={`fixed inset-x-0 z-40 lg:hidden transition-transform duration-300 ease-out ${
          dockVisible ? 'translate-y-0' : 'translate-y-[150%]'
        }`}
        style={{ bottom: 'calc(4.25rem + env(safe-area-inset-bottom))' }}
      >
        <div className="mx-3 bg-[#0F0F0E] text-[#FAF8F5] rounded-2xl border border-[#2E2D2A] shadow-[0_10px_30px_rgba(0,0,0,0.35)] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-[#A09A90] font-light">
              Est. Turnkey Scope
            </p>
            <p className="text-sm font-normal text-[#FAF8F5] truncate">
              {calculations.totalLow} – {calculations.totalHigh}
            </p>
          </div>
          <button
            onClick={openConsultation}
            className="shrink-0 bg-[#FAF8F5] text-[#0F0F0E] rounded-full px-4 py-2 text-sm font-normal flex items-center space-x-1.5 cursor-pointer select-none tap-press"
          >
            <span>Inquire</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
