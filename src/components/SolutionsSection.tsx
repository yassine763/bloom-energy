import React, {useState} from 'react';
import {BatteryCharging, Presentation, Sun, Wind} from 'lucide-react';
import {SafeImage} from './Icons';

interface SolutionsSectionProps {
  onSelectQuote: (solutionTitle: string) => void;
}

const SOLUTIONS = [
  {
    id: 'solar',
    title: 'Solar Energy Solutions',
    description: 'Affordable residential and commercial solar panels.',
    spec: 'Up to 22.8% monocrystalline module efficiency with 25-year performance warranty.',
    icon: <Sun className="w-[18px] h-[18px] stroke-[2]" />,
  },
  {
    id: 'wind',
    title: 'Wind Power Systems',
    description: 'Community-scale wind turbines with smart grid integration.',
    spec: 'Low-acoustic aerodynamic blades engineered for consistent regional wind capture.',
    icon: <Wind className="w-[18px] h-[18px] stroke-[2]" />,
  },
  {
    id: 'storage',
    title: 'Energy Storage & Efficiency',
    description:
      'Battery storage, smart energy monitoring, and sustainable home upgrades.',
    spec: 'Modular LFP storage banks with sub-20ms automatic outage backup switching.',
    icon: <BatteryCharging className="w-[18px] h-[18px] stroke-[2]" />,
  },
  {
    id: 'consulting',
    title: 'Consulting & Education',
    description: 'Workshops, audits, and strategy sessions for businesses and schools.',
    spec: 'Comprehensive ASHRAE-aligned energy audits and zero-carbon transition roadmaps.',
    icon: <Presentation className="w-[18px] h-[18px] stroke-[2]" />,
  },
];

export function SolutionsSection({onSelectQuote}: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState<string>('solar');

  return (
    <section id="solutions" className="py-12 md:py-16 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Portrait Image + +160 MW Floating Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden h-[400px] sm:h-[445px] bg-[#E8EFE7] shadow-[0_14px_38px_rgba(20,30,20,0.06)]">
              <SafeImage
                src="/src/assets/images/solutions_engineer_laptop_1797162739195.jpg"
                alt="Bloom Energy engineer holding laptop beside wind turbine"
                fallbackLabel="+160 MW Clean Energy Capacity"
                className="w-full h-full object-cover object-top"
              />

              {/* Crisp floating white stat badge */}
              <div className="absolute bottom-4 left-4 bg-white rounded-[16px] px-4 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.1)] max-w-[235px]">
                <div className="font-display text-[22px] font-bold text-[#141A15] tracking-tight tabular-nums leading-none">
                  +160 MW
                </div>
                <div className="mt-1.5 text-[11.5px] font-medium text-[#646D66] leading-snug">
                  The Power Of Our Solar Panels
                </div>
              </div>
            </div>
          </div>

          {/* Right Heading + 2x2 Solutions Grid */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[28px] sm:text-[33px] font-semibold tracking-[-0.02em] text-[#141A15]">
              Our Solutions
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#646D66] max-w-[490px]">
              Climate change isn&apos;t coming—it&apos;s already here. Transitioning to
              sustainable energy isn&apos;t just a choice; it&apos;s a necessity. We believe
              in:
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {SOLUTIONS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(item.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className={`group rounded-[16px] p-3 -m-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] ${
                      isActive ? 'bg-[#F6FAF5]' : 'hover:bg-[#FAFDF9]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-[11px] flex items-center justify-center transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#36A939] text-white'
                          : 'bg-[#E9F5E9] text-[#36A939] group-hover:bg-[#36A939] group-hover:text-white'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <h3 className="mt-3 font-display text-[15.5px] font-semibold text-[#141A15] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.55] text-[#646D66]">
                      {item.description}
                    </p>
                    {isActive && (
                      <div className="mt-2.5 pt-2 border-t border-[#E1ECE0] flex items-center justify-between gap-2">
                        <span className="text-[11.5px] text-[#4C5C4E] leading-snug">
                          {item.spec}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectQuote(item.title);
                          }}
                          className="text-[11.5px] font-semibold text-[#36A939] hover:text-[#257D28] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Request quote →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
