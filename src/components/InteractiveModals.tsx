import React, {useEffect, useState} from 'react';
import {ArrowRight, CheckCircle2, X} from 'lucide-react';
import {BloomLogoMark, SafeImage} from './Icons';

export type ModalType =
  | null
  | 'contact'
  | 'projects'
  | 'blog'
  | 'about'
  | 'faq'
  | 'legal';

interface InteractiveModalsProps {
  modal: ModalType;
  topic?: string;
  onClose: () => void;
  onSwitchToContact: (topic?: string) => void;
}

const SERVICE_OPTIONS = [
  'Solar Energy Solutions',
  'Wind Power Systems',
  'Energy Storage & Efficiency',
  'Consulting & Education',
];

const PROJECTS_LIST = [
  {
    name: 'Highland Ridge Community Wind Array',
    location: 'North Yorkshire',
    capacity: '48.5 MW',
    impact: 'Powers 18,400 homes with zero direct emissions',
    image: '/src/assets/images/hero_wind_turbines_1797162739044.jpg',
  },
  {
    name: 'Meadowbrook Residential Solar & Battery Grid',
    location: 'Oregon Valley',
    capacity: '14.2 MW',
    impact: 'Average 72% household electricity bill reduction',
    image: '/src/assets/images/movement_family_turbines_1797162739718.jpg',
  },
];

const BLOG_ARTICLES = [
  {
    category: 'Grid Innovation',
    date: 'February 2026',
    readTime: '4 min read',
    title: 'How Smart Battery Storage Eliminates Evening Peak Grid Tariffs',
    summary:
      'Pairing rooftop photovoltaic arrays with intelligent LFP storage allows homes and campuses to shift daytime solar generation into evening demand windows.',
  },
  {
    category: 'Community Power',
    date: 'January 2026',
    readTime: '5 min read',
    title: 'Designing Low-Acoustic Community Wind Turbines for Rural Co-Ops',
    summary:
      'Modern blade geometry and variable-pitch control enable local wind installations to deliver predictable baseload power with minimal environmental footprint.',
  },
  {
    category: 'Efficiency',
    date: 'December 2025',
    readTime: '3 min read',
    title: 'What Happens During a Bloom Energy Property Site Evaluation',
    summary:
      'From LiDAR roof shading models to utility interval data audits, learn how our engineering team sizes systems for maximum 25-year return.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How long does a typical residential or commercial installation take?',
    a: 'Once site evaluation and permitting are completed, most residential installations finish within 2–3 days and commercial arrays commission within 2–4 weeks.',
  },
  {
    q: 'Can I combine solar panels with battery backup storage?',
    a: 'Yes. Our Energy Storage & Efficiency systems integrate seamlessly with both new and existing solar or wind deployments for automatic outage backup.',
  },
  {
    q: 'What warranties cover Bloom Energy equipment?',
    a: 'All Tier-1 solar modules carry a 25-year linear performance guarantee, paired with 10-to-15-year inverter and battery coverage.',
  },
];

export function InteractiveModals({
  modal,
  topic,
  onClose,
  onSwitchToContact,
}: InteractiveModalsProps) {
  const [selectedService, setSelectedService] = useState(
    topic && SERVICE_OPTIONS.includes(topic) ? topic : SERVICE_OPTIONS[0]
  );
  const [monthlyBill, setMonthlyBill] = useState(240);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (topic && SERVICE_OPTIONS.includes(topic)) {
      setSelectedService(topic);
    }
    setSubmitted(false);
    setErrorMsg('');
  }, [modal, topic]);

  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const estimatedAnnualSavings = Math.round(monthlyBill * 12 * 0.74);
  const estimatedCo2Tons = ((monthlyBill * 12 * 0.0042)).toFixed(1);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1A0F]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_24px_64px_rgba(10,24,12,0.22)] border border-[#E6ECE5]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F4F7F3] hover:bg-[#E7EEE6] text-[#3E4840] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {modal === 'contact' && (
          <div>
            <div className="inline-flex items-center gap-2 text-[#2E8E31] text-[12.5px] font-semibold">
              <BloomLogoMark className="w-5 h-5" />
              <span>Bloom Energy Consultation</span>
            </div>
            <h3 className="mt-2 font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              {topic && !SERVICE_OPTIONS.includes(topic)
                ? topic
                : 'Start Your Clean Energy Plan'}
            </h3>
            <p className="mt-1 text-[13px] text-[#646D66]">
              Estimate your yearly savings and schedule a custom site evaluation with
              our engineering team.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-[18px] bg-[#F4FAF3] border border-[#CFE7CD] p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#36A939] mx-auto" />
                <h4 className="mt-3 font-display text-[18px] font-semibold text-[#141A15]">
                  Consultation Request Received
                </h4>
                <p className="mt-1.5 text-[13px] text-[#556157] max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#141A15]">{fullName}</span>.
                  A Bloom Energy specialist will send your custom{' '}
                  <span className="font-semibold text-[#141A15]">{selectedService}</span>{' '}
                  proposal to <span className="font-medium">{email}</span> within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 inline-flex items-center gap-2 bg-[#36A939] hover:bg-[#2D9230] text-white text-[13px] font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  Back to Page
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 space-y-5">
                {/* Service Selection */}
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#141A15] mb-2">
                    Solution Interest
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SERVICE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedService(option)}
                        className={`text-left px-3.5 py-2.5 rounded-[12px] text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          selectedService === option
                            ? 'bg-[#E9F5E9] border-[#36A939] text-[#1D6B20]'
                            : 'bg-white border-[#E4E9E3] text-[#4C564E] hover:border-[#C7D4C6]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Monthly Bill Estimator */}
                <div className="rounded-[16px] bg-[#F7FAF6] border border-[#E7EDE6] p-4">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold text-[#141A15]">
                      Current Monthly Electricity Bill
                    </span>
                    <span className="font-display font-bold text-[15px] text-[#36A939] tabular-nums">
                      ${monthlyBill}/mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={1200}
                    step={20}
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    aria-label="Current Monthly Electricity Bill"
                    className="mt-3 w-full accent-[#36A939] cursor-pointer"
                  />
                  <div className="mt-3 pt-3 border-t border-[#E2EAE1] grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-[11px] text-[#646D66]">
                        Est. Annual Savings
                      </div>
                      <div className="font-display text-[17px] font-bold text-[#141A15] tabular-nums">
                        ${estimatedAnnualSavings.toLocaleString()}/yr
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#646D66]">
                        Est. Carbon Offset
                      </div>
                      <div className="font-display text-[17px] font-bold text-[#141A15] tabular-nums">
                        {estimatedCo2Tons} tons CO2/yr
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="bloom-name"
                      className="block text-[12px] font-semibold text-[#141A15] mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="bloom-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Claire Bennett"
                      className="w-full rounded-[12px] border border-[#DCE3DB] px-3.5 py-2.5 text-[13px] text-[#141A15] placeholder:text-[#98A399] focus:outline-none focus:border-[#36A939] focus:ring-2 focus:ring-[#36A939]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bloom-email"
                      className="block text-[12px] font-semibold text-[#141A15] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="bloom-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@example.com"
                      className="w-full rounded-[12px] border border-[#DCE3DB] px-3.5 py-2.5 text-[13px] text-[#141A15] placeholder:text-[#98A399] focus:outline-none focus:border-[#36A939] focus:ring-2 focus:ring-[#36A939]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bloom-location"
                    className="block text-[12px] font-semibold text-[#141A15] mb-1"
                  >
                    City or Postal Code (Optional)
                  </label>
                  <input
                    id="bloom-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Portland, OR 97205"
                    className="w-full rounded-[12px] border border-[#DCE3DB] px-3.5 py-2.5 text-[13px] text-[#141A15] placeholder:text-[#98A399] focus:outline-none focus:border-[#36A939] focus:ring-2 focus:ring-[#36A939]/15"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[12.5px] font-medium text-red-600">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-[13px] font-medium text-[#5A655C] hover:text-[#141A15] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 bg-[#36A939] hover:bg-[#2D9230] text-white text-[13px] font-medium pl-5 pr-2 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Request Free Proposal</span>
                    <span className="w-6 h-6 rounded-full bg-white text-[#36A939] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {modal === 'projects' && (
          <div>
            <h3 className="font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              {topic === 'Customer Feedbacks'
                ? 'Featured Projects & Customer Impact'
                : 'Recent Clean Energy Projects'}
            </h3>
            <p className="mt-1.5 text-[13px] text-[#646D66]">
              Real solar and wind deployments delivering measurable grid savings and
              verified carbon reduction.
            </p>
            <div className="mt-5 space-y-4">
              {PROJECTS_LIST.map((project) => (
                <div
                  key={project.name}
                  className="rounded-[18px] overflow-hidden border border-[#E6ECE5] bg-[#FAFDF9] grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 h-40 sm:h-auto">
                    <SafeImage
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[11.5px] text-[#646D66]">
                        {project.location} <span aria-hidden="true">·</span>{' '}
                        <span className="font-semibold text-[#2E8E31] tabular-nums">
                          {project.capacity}
                        </span>
                      </div>
                      <h4 className="mt-1 font-display text-[16px] font-semibold text-[#141A15]">
                        {project.name}
                      </h4>
                      <p className="mt-1.5 text-[12.5px] text-[#556157]">
                        {project.impact}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSwitchToContact('Solar Energy Solutions')}
                      className="mt-3 self-start text-[12px] font-semibold text-[#36A939] hover:text-[#257D28] cursor-pointer"
                    >
                      Plan a similar deployment →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal === 'blog' && (
          <div>
            <h3 className="font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              Bloom Energy Insights &amp; Resources
            </h3>
            <p className="mt-1.5 text-[13px] text-[#646D66]">
              Research notes, installation guides, and renewable grid case studies.
            </p>
            <div className="mt-5 divide-y divide-[#EAEFEA]">
              {BLOG_ARTICLES.map((post) => (
                <article key={post.title} className="py-4 first:pt-1 last:pb-1">
                  <div className="text-[11.5px] text-[#646D66] flex items-center gap-2">
                    <span className="font-medium text-[#2E8E31]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h4 className="mt-1 font-display text-[16px] font-semibold text-[#141A15]">
                    {post.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#646D66]">
                    {post.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {modal === 'about' && (
          <div>
            <div className="inline-flex items-center gap-2 text-[#2E8E31] text-[12.5px] font-semibold">
              <BloomLogoMark className="w-5 h-5" />
              <span>About Bloom Energy</span>
            </div>
            <h3 className="mt-2 font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              {topic ? `${topic} · Clean Energy Mission` : 'Our Mission & Team'}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#556157]">
              Bloom Energy partners with homeowners, commercial campuses, and rural
              communities to deploy +160 MW of high-efficiency solar arrays, wind
              turbines, and smart battery storage. Every system is engineered from site
              evaluation through long-term monitoring for measurable economic and climate
              impact.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center bg-[#F6F9F5] rounded-[16px] p-4 border border-[#E6ECE5]">
              <div>
                <div className="font-display text-[20px] font-bold text-[#141A15] tabular-nums">
                  +160 MW
                </div>
                <div className="text-[11.5px] text-[#646D66] mt-0.5">
                  Installed Capacity
                </div>
              </div>
              <div>
                <div className="font-display text-[20px] font-bold text-[#141A15] tabular-nums">
                  $43.62k
                </div>
                <div className="text-[11.5px] text-[#646D66] mt-0.5">
                  Avg. Lifetime Savings
                </div>
              </div>
              <div>
                <div className="font-display text-[20px] font-bold text-[#141A15] tabular-nums">
                  99.4%
                </div>
                <div className="text-[11.5px] text-[#646D66] mt-0.5">
                  Grid Uptime Rating
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => onSwitchToContact()}
                className="inline-flex items-center gap-2 bg-[#36A939] hover:bg-[#2D9230] text-white text-[13px] font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        )}

        {modal === 'faq' && (
          <div>
            <h3 className="font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              Frequently Asked Questions
            </h3>
            <div className="mt-5 space-y-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-[16px] bg-[#F7FAF6] border border-[#E6ECE5] p-4"
                >
                  <h4 className="font-display text-[14.5px] font-semibold text-[#141A15]">
                    {item.q}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#646D66]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal === 'legal' && (
          <div>
            <h3 className="font-display text-[24px] font-semibold text-[#141A15] tracking-tight">
              {topic || 'Terms & Privacy'}
            </h3>
            <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-[#556157]">
              <p>
                Bloom Energy respects your privacy and processes consultation inquiries
                solely to prepare site evaluations, system sizing estimates, and clean
                energy proposals.
              </p>
              <p>
                System production figures and financial savings estimates depend on local
                irradiance, wind resource availability, roof orientation, and regional
                utility tariffs verified during your engineering audit.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
