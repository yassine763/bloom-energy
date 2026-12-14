import React, {useState} from 'react';
import {SafeImage} from './Icons';

interface ProcessStep {
  num: string;
  title: string;
  description: string;
  duration: string;
}

const LEFT_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Start Your Solar Journey',
    description:
      'We kick off with a personalized consultation to understand your energy needs and goals.',
    duration: 'Day 1–2 · Discovery',
  },
  {
    num: '03',
    title: 'Custom System Design',
    description:
      'We develop a tailored solar solution, providing you with a comprehensive proposal that outlines technical.',
    duration: 'Week 1–2 · Engineering',
  },
];

const RIGHT_STEPS: ProcessStep[] = [
  {
    num: '02',
    title: 'Site Evaluation',
    description:
      'Our team conducts a detailed assessment of your property to determine its solar potential and ideal system.',
    duration: 'Day 3–5 · Audit',
  },
  {
    num: '04',
    title: 'Quick & Easy Installation',
    description:
      'Once approved, our experienced team ensures a seamless installation process, getting your solar system up.',
    duration: 'Week 3–4 · Activation',
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section id="process" className="py-16 md:py-20 bg-[#F7F9F6]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <h2 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#141A15] text-center max-w-[380px] mx-auto text-balance">
          Our Proven Process for Success
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Steps: 01 and 03 (Right-aligned on desktop toward center oval) */}
          <div className="lg:col-span-4 space-y-10 order-2 lg:order-1">
            {LEFT_STEPS.map((step) => {
              const isSelected = activeStep === step.num;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(step.num)}
                  className={`w-full text-left lg:text-right rounded-[18px] p-4 -m-4 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] ${
                    isSelected ? 'bg-white/85 shadow-[0_6px_22px_rgba(20,30,20,0.05)]' : 'hover:bg-white/50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-[#36A939] text-white text-[12px] font-semibold flex items-center justify-center tabular-nums lg:ml-auto shadow-[0_4px_10px_rgba(54,169,57,0.22)]">
                    {step.num}
                  </div>
                  <h3 className="mt-3.5 font-display text-[17px] font-semibold text-[#141A15] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#646D66]">
                    {step.description}
                  </p>
                  {isSelected && (
                    <div className="mt-2 text-[11.5px] font-medium text-[#2E8E31]">
                      {step.duration}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Center Vertical Oval Image */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
            <div className="relative w-[275px] sm:w-[305px] h-[390px] sm:h-[430px] rounded-full overflow-hidden border-[5px] border-white shadow-[0_18px_46px_rgba(18,32,20,0.1)] bg-[#E7EFE6]">
              <SafeImage
                src="/src/assets/images/process_two_engineers_1797162739029.jpg"
                alt="Two renewable energy engineers inspecting a wind turbine site"
                fallbackLabel="Site Evaluation & Engineering"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Steps: 02 and 04 (Left-aligned on desktop) */}
          <div className="lg:col-span-4 space-y-10 order-3">
            {RIGHT_STEPS.map((step) => {
              const isSelected = activeStep === step.num;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(step.num)}
                  className={`w-full text-left rounded-[18px] p-4 -m-4 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] ${
                    isSelected ? 'bg-white/85 shadow-[0_6px_22px_rgba(20,30,20,0.05)]' : 'hover:bg-white/50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-[#36A939] text-white text-[12px] font-semibold flex items-center justify-center tabular-nums shadow-[0_4px_10px_rgba(54,169,57,0.22)]">
                    {step.num}
                  </div>
                  <h3 className="mt-3.5 font-display text-[17px] font-semibold text-[#141A15] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#646D66]">
                    {step.description}
                  </p>
                  {isSelected && (
                    <div className="mt-2 text-[11.5px] font-medium text-[#2E8E31]">
                      {step.duration}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
