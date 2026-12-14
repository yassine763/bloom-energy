import React from 'react';
import {ArrowRight, Globe, Lightbulb, RefreshCw} from 'lucide-react';
import {SafeImage} from './Icons';

interface MovementSectionProps {
  onLearnMore: () => void;
}

const HIGHLIGHTS = [
  {
    id: 'renewable',
    title: '100% Renewable',
    description:
      'Achieving a Sustainable Future Through Complete Transition to Clean Energy Sources.',
    icon: <RefreshCw className="w-5 h-5 stroke-[2]" />,
  },
  {
    id: 'bills',
    title: 'Lower Energy Bills',
    description:
      'Reducing Household and Business Costs by Increasing Energy Efficiency and Utilizing Renewable Resources.',
    icon: <Lightbulb className="w-5 h-5 stroke-[2]" />,
  },
  {
    id: 'impact',
    title: 'Real Climate Impact',
    description:
      'Driving Tangible Change by Mitigating Climate Change Effects and Enhancing Environmental Resilience.',
    icon: <Globe className="w-5 h-5 stroke-[2]" />,
  },
];

export function MovementSection({onLearnMore}: MovementSectionProps) {
  return (
    <section id="movement" className="py-16 md:py-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[510px] mx-auto">
          <h2 className="font-display text-[28px] sm:text-[33px] font-semibold tracking-[-0.02em] text-[#141A15]">
            Join the Movement
          </h2>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#646D66]">
            Climate change isn&apos;t coming—it&apos;s already here. Transitioning to
            sustainable energy isn&apos;t just a choice; it&apos;s a necessity. We believe
            in:
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: 3 Stacked White Hairline Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-[#E8EDE7] hover:border-[#36A939]/35 rounded-[18px] p-4 sm:p-5 flex items-start gap-4 transition-all duration-200 hover:shadow-[0_6px_20px_rgba(20,30,20,0.04)]"
              >
                <div className="w-11 h-11 rounded-[12px] bg-[#E9F5E9] text-[#36A939] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#36A939] group-hover:text-white">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display text-[15.5px] font-semibold text-[#141A15] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#646D66]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Lifestyle Photo + Copy + Learn More CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="rounded-[20px] overflow-hidden h-[230px] sm:h-[255px] bg-[#E8EFE7] shadow-[0_12px_34px_rgba(20,30,20,0.06)]">
              <SafeImage
                src="/src/assets/images/movement_family_turbines_1797162739718.jpg"
                alt="Mother and child standing in green meadow looking toward wind turbines"
                fallbackLabel="Clean Energy For Future Generations"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="mt-5 pt-1">
              <p className="text-[13.5px] leading-[1.65] text-[#535C55]">
                We are dedicated to transforming the way individuals and businesses
                approach energy consumption. With a strong commitment to sustainability
                and innovation
              </p>

              <button
                type="button"
                onClick={onLearnMore}
                className="group mt-4 inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-[#141A15] hover:text-[#36A939] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] rounded-md py-1"
              >
                <span>Learn More</span>
                <span className="w-5 h-5 rounded-full bg-[#36A939] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
