import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Dna,
  Beef,
  BookOpen,
  ShieldAlert,
  Microscope,
  Scale,
  Instagram
} from 'lucide-react';
import puppiesData from '../data/puppies.json';

interface EducationNavItem {
  to: string;
  aliases?: string[];
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}

const EDUCATION_ITEMS: EducationNavItem[] = [
  {
    to: '/french-bulldog-coat-color-genetics',
    aliases: ['/genetics'],
    label: 'Health & Genetics',
    subtitle: 'Coat DNA loci & 6-panel health guide',
    icon: <Dna size={15} />
  },
  {
    to: '/french-bulldog-breeding-protocol',
    aliases: ['/protocol'],
    label: 'Nutrition Protocol',
    subtitle: 'Raw diet & clinical bovine plasma',
    icon: <Beef size={15} />
  },
  {
    to: '/buyer-education',
    label: 'Buyer Guide',
    subtitle: 'Frenchies & Mini English prep guide',
    icon: <BookOpen size={15} />
  },
  {
    to: '/scam-prevention-checklist',
    label: 'Scam Prevention Checklist',
    subtitle: '8-step live FaceTime & safety check',
    icon: <ShieldAlert size={15} />
  },
  {
    to: '/reproduction',
    aliases: ['/breeder-lab', '/theriogenology'],
    label: 'Repro Lab',
    subtitle: 'Progesterone & whelping calculators',
    icon: <Microscope size={15} />
  },
  {
    to: '/french-bulldog-vs-mini-english-bulldog',
    aliases: ['/english-bulldog-vs-french-bulldog'],
    label: 'Frenchie vs. Mini English',
    subtitle: 'Size, temperament & coat comparison',
    icon: <Scale size={15} />
  }
];

const EDUCATION_PATHS = EDUCATION_ITEMS.flatMap((item) => [item.to, ...(item.aliases || [])]);

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEduOpen, setIsEduOpen] = useState(false);
  const eduRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const availableCount = puppiesData.filter(
    (p: any) => !p.status || ['available', 'pending'].includes(String(p.status).toLowerCase())
  ).length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsEduOpen(false);
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (eduRef.current && !eduRef.current.contains(e.target as Node)) {
        setIsEduOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEduOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isActive = (paths: string[]) =>
    paths.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  const educationActive = isActive(EDUCATION_PATHS);

  const NavPill = ({
    to,
    label,
    badge,
    aliases = [],
    icon
  }: {
    to: string;
    label: string;
    badge?: number | string;
    aliases?: string[];
    icon?: React.ReactNode;
  }) => {
    const active = isActive([to, ...aliases]);

    return (
      <Link
        to={to}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-[13px] font-bold tracking-tight transition-all duration-200 ${
          active
            ? 'bg-[#2E5A44] text-white shadow-xs'
            : 'text-[#1C2621]/80 hover:text-[#1C2621] hover:bg-white/80'
        }`}
      >
        {icon}
        <span>{label}</span>
        {badge !== undefined && (
          <span
            className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.2 text-[11px] font-extrabold leading-tight ${
              active
                ? 'bg-[#F4D37E] text-[#1C2621]'
                : 'bg-[#E3EFE8] text-[#2E5A44]'
            }`}
          >
            {badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <nav
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 border-b border-[#E2DDD2] ${
        isScrolled || isMenuOpen
          ? 'bg-[#F6F4EE]/95 backdrop-blur-md py-2.5 shadow-xs'
          : 'bg-[#F6F4EE] py-3.5'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-2.5 group relative z-50 shrink-0 whitespace-nowrap">
          <img
            src="/okc-frenchies.png"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                'https://raw.githubusercontent.com/lindseymcgrath/OKC-Frenchies/main/public/images/visuals/okc-frenchies-logo.PNG';
            }}
            alt="OKC Frenchies Logo"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-[#2E5A44] whitespace-nowrap">
              OKC Frenchies
            </span>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#D46A4E] whitespace-nowrap mt-0.5">
              &amp; Mini English Bulldogs
            </span>
          </div>
        </Link>

        {/* Desktop Pill Tabs */}
        <div className="hidden lg:flex items-center gap-1 bg-[#EFECE4]/90 border border-[#E2DDD2] p-1.5 rounded-full relative z-50">
          <NavPill
            to="/french-bulldog-puppies-for-sale"
            aliases={[
              '/puppies',
              '/puppies-for-sale',
              '/mini-english-bulldog-puppies-for-sale',
              '/mini-english-bulldogs',
              '/english-bulldog-puppies',
              '/frenchies',
              '/french-bulldogs',
            ]}
            label="Available Puppies"
            badge={availableCount}
          />
          <NavPill
            to="/french-bulldog-stud-service"
            aliases={['/studs']}
            label="Our Studs"
          />
          <NavPill
            to="/nursery-feed"
            aliases={['/instagram', '/social-feed']}
            label="Nursery Feed"
            icon={<Instagram size={13} className={isActive(['/nursery-feed', '/instagram', '/social-feed']) ? 'text-[#F4D37E]' : 'text-[#D46A4E]'} />}
          />

          {/* Education Dropdown */}
          <div
            ref={eduRef}
            className="relative"
            onMouseEnter={() => setIsEduOpen(true)}
            onMouseLeave={() => setIsEduOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsEduOpen((prev) => !prev)}
              aria-expanded={isEduOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-[13px] font-bold tracking-tight transition-all duration-200 cursor-pointer ${
                educationActive || isEduOpen
                  ? 'bg-[#2E5A44] text-white shadow-xs'
                  : 'text-[#1C2621]/80 hover:text-[#1C2621] hover:bg-white/80'
              }`}
            >
              <span>Education</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${isEduOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isEduOpen && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div
                  role="menu"
                  className="bg-white border border-[#DCD6C8] rounded-3xl p-2.5 shadow-xl space-y-1"
                >
                  {EDUCATION_ITEMS.map((item) => {
                    const itemActive = isActive([item.to, ...(item.aliases || [])]);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        onClick={() => setIsEduOpen(false)}
                        className={`flex items-start gap-3 px-3.5 py-2.5 rounded-2xl transition-colors ${
                          itemActive
                            ? 'bg-[#E3EFE8] text-[#2E5A44]'
                            : 'hover:bg-[#F6F4EE] text-[#1C2621]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 p-1.5 rounded-xl shrink-0 ${
                            itemActive
                              ? 'bg-[#2E5A44] text-white'
                              : 'bg-[#F6F4EE] text-[#2E5A44]'
                          }`}
                        >
                          {item.icon}
                        </span>
                        <span className="leading-tight">
                          <span className="block font-sans font-bold text-[13px]">
                            {item.label}
                          </span>
                          <span className="block font-sans text-[11px] text-[#5C6B63] mt-0.5">
                            {item.subtitle}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavPill
            to="/french-bulldog-breeding-blog"
            aliases={['/blog', '/journal']}
            label="Journal"
          />
        </div>

        {/* Desktop CTA Pill */}
        <div className="hidden lg:flex items-center shrink-0 relative z-50">
          <Link
            to="/puppy-inquiry-form"
            className="whitespace-nowrap bg-[#2E5A44] hover:bg-[#234735] text-white font-sans text-[13px] font-bold px-4 py-2 rounded-full transition-all shadow-xs hover:shadow"
          >
            Visit or FaceTime Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-[#1C2621] hover:text-[#2E5A44] bg-[#EFECE4] border border-[#E2DDD2] rounded-full transition-colors relative z-50 p-2 shrink-0"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F6F4EE] border-b border-[#E2DDD2] p-4 sm:p-6 flex flex-col gap-2.5 lg:hidden shadow-xl max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/french-bulldog-puppies-for-sale"
              className="col-span-2 flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-[#E2DDD2] text-sm font-bold text-[#2E5A44]"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>🐾 Available Puppies</span>
              <span className="bg-[#E3EFE8] text-[#2E5A44] text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                {availableCount} Available
              </span>
            </Link>
            <Link
              to="/mini-english-bulldog-puppies-for-sale"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Mini English Bulldogs
            </Link>
            <Link
              to="/frenchies"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              French Bulldogs
            </Link>
            <Link
              to="/nursery-feed"
              className="col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-[#D46A4E]/40 text-xs font-extrabold text-[#D46A4E]"
              onClick={() => setIsMenuOpen(false)}
            >
              <Instagram size={14} /> Live Nursery Feed (@okcfrenchies)
            </Link>
            <Link
              to="/french-bulldog-stud-service"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Our Studs
            </Link>
            <Link
              to="/flight-nanny-delivery"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Flight Nanny Delivery
            </Link>

            <div className="col-span-2 pt-2 pb-0.5 px-1">
              <span className="font-sans text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#2E5A44]">
                Education &amp; Resources
              </span>
            </div>

            {EDUCATION_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/french-bulldog-breeding-blog"
              className="col-span-2 px-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD2] text-xs font-bold text-[#1C2621] text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Journal &amp; Articles
            </Link>
          </div>
          <Link
            to="/puppy-inquiry-form"
            className="bg-[#2E5A44] text-white text-center text-sm font-bold py-3 rounded-full mt-1 shadow-xs"
            onClick={() => setIsMenuOpen(false)}
          >
            Visit or FaceTime Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
