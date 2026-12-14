import React, {useState} from 'react';
import {Globe2, Leaf, Users} from 'lucide-react';

interface PillarItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  detail: string;
  inverted?: boolean;
  icon: React.ReactNode;
}

const PILLARS: PillarItem[] = [
  {
    id: 'carbon',
    title: 'Reducing Carbon\nEmissions',
    description: 'Preserving Biodiversity for Future Generations Through Conservation.',
    metric: '420,000+ Tons CO2 Prevented',
    detail:
      'Every residential and commercial array displaces fossil-fuel grid power immediately upon commissioning.',
    icon: <Leaf className="w-5 h-5 stroke-[2]" />,
  },
  {
    id: 'ecosystems',
    title: 'Protecting Natural\nEcosystems',
    description: 'Transitioning to Renewable Energy Solutions to Achieve a Sustainable.',
    metric: '98.6% Low-Impact Siting',
    detail:
      'Our installations prioritize dual-use rooftops, brownfield sites, and pollinator-friendly ground mounts.',
    inverted: true,
    icon: <Globe2 className="w-5 h-5 stroke-[2]" />,
  },
  {
    id: 'communities',
    title: 'Empowering\nCommunities',
    description: 'Fostering Local Sustainability Initiatives for Grassroots Engagement.',
    metric: '64 Local Microgrids Built',
    detail:
      'We partner with neighborhoods, schools, and local municipalities to deliver shared clean energy savings.',
    icon: <Users className="w-5 h-5 stroke-[2]" />,
  },
];

export function SustainabilitySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="sustainability" className="py-14 md:py-16 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[520px] mx-auto">
          <h2 className="font-display text-[28px] sm:text-[33px] font-semibold tracking-[-0.02em] text-[#141A15] text-balance">
            Why Sustainability Matters
          </h2>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#646D66]">
            Climate change isn&apos;t coming—it&apos;s already here. Transitioning to
            sustainable energy isn&apos;t just a choice; it&apos;s a necessity. We believe
            in:
          </p>
        </div>

        {/* Asymmetric 3-column bento layout matching reference screenshot */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((pillar) => {
            const isSelected = selectedId === pillar.id;
            const iconBadge = (
              <div className="w-11 h-11 rounded-full bg-[#36A939] text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(54,169,57,0.22)] transition-transform duration-200 group-hover:scale-105">
                {pillar.icon}
              </div>
            );

            const copyBlock = (
              <div>
                <h3 className="font-display text-[19px] sm:text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#141A15] whitespace-pre-line">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#646D66]">
                  {pillar.description}
                </p>
                {isSelected && (
                  <div className="mt-3 pt-3 border-t border-[#DCE6DA] text-[12px] text-[#285E2B] space-y-1">
                    <div className="font-semibold tabular-nums">{pillar.metric}</div>
                    <p className="text-[#516053] leading-relaxed">{pillar.detail}</p>
                  </div>
                )}
              </div>
            );

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() =>
                  setSelectedId((prev) => (prev === pillar.id ? null : pillar.id))
                }
                aria-expanded={isSelected}
                className={`group text-left rounded-[20px] p-7 min-h-[270px] flex flex-col justify-between gap-10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] ${
                  pillar.inverted
                    ? 'bg-[#EFF5EE] hover:bg-[#E7F0E5]'
                    : 'bg-[#F7FAF6] hover:bg-[#EFF5EE]'
                } ${isSelected ? 'ring-1 ring-[#36A939]/40' : ''}`}
              >
                {pillar.inverted ? (
                  <>
                    {copyBlock}
                    {iconBadge}
                  </>
                ) : (
                  <>
                    {iconBadge}
                    {copyBlock}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
