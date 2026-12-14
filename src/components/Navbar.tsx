import React, {useState} from 'react';
import {ArrowRight, Menu, X} from 'lucide-react';
import {BloomLogoMark} from './Icons';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenModal: (modal: 'contact' | 'projects' | 'blog') => void;
}

const NAV_ITEMS = [
  {id: 'home', label: 'Home', type: 'scroll' as const},
  {id: 'solutions', label: 'Services', type: 'scroll' as const},
  {id: 'projects', label: 'Projects', type: 'modal' as const},
  {id: 'movement', label: 'About Us', type: 'scroll' as const},
  {id: 'blog', label: 'Blog', type: 'modal' as const},
];

export function Navbar({activeSection, onNavigate, onOpenModal}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleItemClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if (item.type === 'modal') {
      onOpenModal(item.id as 'projects' | 'blog');
    } else {
      onNavigate(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EDF1EC]/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] rounded-lg py-1"
        >
          <BloomLogoMark className="w-[26px] h-[26px] shrink-0" />
          <span className="font-display font-bold text-[17px] tracking-tight text-[#141A15]">
            Bloom Energy
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#4D574F]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.type === 'scroll' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] rounded ${
                  isActive
                    ? 'text-[#141A15] font-semibold'
                    : 'text-[#556057] hover:text-[#141A15]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#36A939] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="group hidden sm:inline-flex items-center gap-3 bg-[#36A939] hover:bg-[#2D9230] text-white text-[13px] font-medium pl-5 pr-1.5 py-1.5 rounded-full transition-all duration-200 shadow-[0_2px_10px_rgba(54,169,57,0.22)] hover:shadow-[0_4px_14px_rgba(54,169,57,0.32)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A939] focus-visible:ring-offset-2"
          >
            <span>Contact Us</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#36A939] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 rounded-xl border border-[#E5EAE4] text-[#141A15] flex items-center justify-center hover:bg-[#F6F9F5] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EDF1EC] bg-white px-4 py-4 space-y-1.5 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-[14px] font-medium text-[#141A15] hover:bg-[#F6F9F5] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('contact');
              }}
              className="w-full inline-flex items-center justify-between bg-[#36A939] hover:bg-[#2D9230] text-white text-[14px] font-medium pl-5 pr-2 py-2 rounded-full transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#36A939] flex items-center justify-center">
                <ArrowRight className="w-4 h-4 stroke-[2.4]" />
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
