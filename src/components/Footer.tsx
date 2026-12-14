import React from 'react';
import {Facebook, Instagram, Linkedin, Twitter} from 'lucide-react';
import {BloomLogoMark, FooterTurbineWatermark} from './Icons';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenModal: (
    modal: 'contact' | 'projects' | 'blog' | 'about' | 'faq' | 'legal',
    topic?: string
  ) => void;
}

export function Footer({onNavigate, onOpenModal}: FooterProps) {
  return (
    <footer className="relative bg-[#F4F6F4] pt-14 pb-8 overflow-hidden border-t border-[#E8ECE8]">
      {/* Subtle bottom-right wind turbine line art */}
      <FooterTurbineWatermark className="pointer-events-none select-none absolute right-2 sm:right-8 bottom-0 w-56 h-52 text-[#DFE5DF]" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E3E8E3]">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] rounded-lg"
            >
              <BloomLogoMark className="w-6 h-6" />
              <span className="font-display font-bold text-[17px] tracking-tight text-[#141A15]">
                Bloom Energy
              </span>
            </a>

            <p className="mt-3.5 text-[12.5px] leading-[1.65] text-[#646D66] max-w-[270px]">
              Our mission is to transform the way the world generates and consumes
              energy by offering cutting-edge solar technology
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-2.5">
              {[
                {label: 'Facebook', icon: <Facebook className="w-3.5 h-3.5" />},
                {label: 'Instagram', icon: <Instagram className="w-3.5 h-3.5" />},
                {label: 'Twitter', icon: <Twitter className="w-3.5 h-3.5" />},
                {label: 'LinkedIn', icon: <Linkedin className="w-3.5 h-3.5" />},
              ].map((social) => (
                <button
                  key={social.label}
                  type="button"
                  aria-label={`Bloom Energy on ${social.label}`}
                  onClick={() => onOpenModal('about', social.label)}
                  className="w-8 h-8 rounded-full bg-white border border-[#E2E7E2] text-[#4E5850] hover:text-[#36A939] hover:border-[#36A939]/40 flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939]"
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-[13.5px] font-semibold text-[#141A15]">
                Company
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] text-[#646D66]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('sustainability')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Why Choose Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('projects', 'Customer Feedbacks')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Customer Feedbacks
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('about', 'Our Team')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Our Team
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact', 'Partnership Inquiry')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Partnership
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[13.5px] font-semibold text-[#141A15]">
                Solutions
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] text-[#646D66]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('solutions')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Solar panels
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact', 'Residential Solar')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Residential Solar
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact', 'Commercial Solar')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Commercial Solar
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact', 'Maintenance & Repair')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Maintains &amp; Repair
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[13.5px] font-semibold text-[#141A15]">
                Need Help?
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] text-[#646D66]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('blog')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Resources
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('process')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    Site Map
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('faq')}
                    className="hover:text-[#141A15] transition-colors cursor-pointer"
                  >
                    FAQ&apos;S
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#646D66]">
          <p>© 2026 Copyright - Bloom Energy</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal('legal', 'Terms of Service')}
              className="hover:text-[#141A15] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('legal', 'Privacy and Policy')}
              className="hover:text-[#141A15] transition-colors cursor-pointer"
            >
              Privacy and Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
