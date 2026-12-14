import React from 'react';
import {ArrowRight} from 'lucide-react';
import {CtaLeafDecor} from './Icons';

interface CtaBannerProps {
  onGetStarted: () => void;
}

export function CtaBanner({onGetStarted}: CtaBannerProps) {
  return (
    <section className="pb-16 md:pb-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[24px] overflow-hidden px-6 py-14 sm:py-16 text-center text-white bg-gradient-to-br from-[#47BA49] via-[#36A939] to-[#278D2B] shadow-[0_18px_42px_rgba(40,140,44,0.2)]">
          {/* Botanical leaf silhouettes matching reference banner */}
          <CtaLeafDecor className="pointer-events-none select-none absolute -left-14 -top-12 w-56 h-56 text-[#1E7222]/35 -rotate-45" />
          <CtaLeafDecor className="pointer-events-none select-none absolute -right-10 -bottom-16 w-64 h-64 text-[#1E7222]/40 rotate-12" />

          <div className="relative z-10 max-w-[540px] mx-auto">
            <h2 className="font-display text-[28px] sm:text-[36px] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
              Let&apos;s Build a
              <br />
              Greener World Together
            </h2>
            <p className="mt-3 text-[13px] sm:text-[14px] text-white/88 font-normal">
              Green Future Today, Clean Energy, Real Results
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onGetStarted}
                className="group inline-flex items-center gap-3 bg-white hover:bg-[#F7FAF7] text-[#141A15] text-[13px] font-semibold pl-5 pr-1.5 py-1.5 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2D9230]"
              >
                <span>Get Started</span>
                <span className="w-7 h-7 rounded-full bg-[#36A939] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
