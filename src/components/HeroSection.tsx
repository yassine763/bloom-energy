import React, {useState} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {SafeImage} from './Icons';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HERO_SLIDES = [
  {
    captionTop: 'Break Free From High',
    captionBottom: 'Electricity Bills',
    statLabel: 'Happy Customers',
    statValue: '$43.62k',
  },
  {
    captionTop: 'Clean Wind Power For',
    captionBottom: 'Local Communities',
    statLabel: 'Annual CO2 Offset',
    statValue: '128.4t',
  },
  {
    captionTop: 'Smart Grid Storage &',
    captionBottom: 'Zero Downtime',
    statLabel: 'Avg. Bill Reduction',
    statValue: '74.5%',
  },
];

export function HeroSection({onGetStarted}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const activeSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="home" className="pt-1 pb-10 md:pb-14">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[24px] overflow-hidden h-[540px] sm:h-[600px] lg:h-[calc(100vh-102px)] lg:min-h-[600px] lg:max-h-[760px] shadow-[0_18px_50px_rgba(16,32,18,0.08)]">
          {/* Full-bleed generated wind turbine landscape */}
          <SafeImage
            src="/src/assets/images/hero_wind_turbines_1797162739044.jpg"
            alt="Modern wind turbines across lush green rolling hills under a clear blue sky"
            fallbackLabel="Green Future Today — Clean Wind Energy"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700"
          />

          {/* Measured atmospheric scrim for crisp WCAG AA legibility while preserving vibrant sky and hills */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A3548]/42 via-[#1A3548]/16 to-[#0B2212]/42"
          />

          {/* Subtle radial top-center scrim behind white headline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[340px] bg-gradient-to-b from-[#2A4A60]/40 via-[#2A4A60]/18 to-transparent"
          />

          {/* Centered Hero Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-9 lg:p-11">
            <div className="pt-6 sm:pt-10 lg:pt-12 text-center max-w-[780px] mx-auto">
              <h1 className="font-display text-white font-semibold text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.13] tracking-[-0.02em] text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.18)]">
                Green Future Today
                <br />
                Powering a Sustainable Tomorrow
              </h1>
              <p className="mt-4 text-white/90 text-[13px] sm:text-[14.5px] leading-[1.6] max-w-[510px] mx-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.2)]">
                Climate change isn&apos;t coming—it&apos;s already here. Transitioning to
                sustainable energy isn&apos;t just a choice; it&apos;s a necessity. We
                believe in:
              </p>

              <div className="mt-6 lg:mt-7">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="group inline-flex items-center gap-3 bg-white hover:bg-[#F7FAF7] text-[#141A15] text-[13.5px] font-semibold pl-5 pr-1.5 py-1.5 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.14)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2C5B33]"
                >
                  <span>Get Started</span>
                  <span className="w-7 h-7 rounded-full bg-[#36A939] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Overlay Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              {/* Bottom-left interactive carousel highlight */}
              <div className="text-white">
                <p className="font-display font-medium text-[15px] sm:text-[16px] leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)] min-h-[44px] transition-opacity duration-200">
                  {activeSlide.captionTop}
                  <br />
                  {activeSlide.captionBottom}
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                    className="w-8 h-8 rounded-full border border-white/55 bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/25 transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 stroke-[2.1]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next highlight"
                    className="w-8 h-8 rounded-full bg-white text-[#141A15] flex items-center justify-center hover:bg-[#F3F7F2] shadow-sm transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                  </button>
                </div>
              </div>

              {/* Bottom-right glassmorphic Happy Customers card */}
              <div className="self-start sm:self-end bg-white/15 backdrop-blur-md border border-white/25 rounded-[18px] px-5 py-3.5 text-white shadow-[0_8px_30px_rgba(0,0,0,0.16)] min-w-[230px]">
                <div className="text-[12.5px] font-medium text-white/95 tracking-tight">
                  {activeSlide.statLabel}
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <div className="flex items-center -space-x-2 shrink-0">
                    <SafeImage
                      src="/src/assets/images/customer_avatar_one_1797162739993.jpg"
                      alt="Bloom Energy homeowner customer"
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white/80"
                    />
                    <SafeImage
                      src="/src/assets/images/customer_avatar_two_1797162740612.jpg"
                      alt="Bloom Energy commercial partner"
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white/80"
                    />
                    <SafeImage
                      src="/src/assets/images/solutions_engineer_laptop_1797162739195.jpg"
                      alt="Bloom Energy solar specialist"
                      className="w-7 h-7 rounded-full object-cover object-top ring-2 ring-white/80"
                    />
                    <span className="w-7 h-7 rounded-full bg-[#36A939] text-white text-[10px] font-semibold flex items-center justify-center ring-2 ring-white/80 tabular-nums">
                      +4k
                    </span>
                  </div>
                  <span className="font-display text-[22px] font-semibold tracking-tight tabular-nums leading-none">
                    {activeSlide.statValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
