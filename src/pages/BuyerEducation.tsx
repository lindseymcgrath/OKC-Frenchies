import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Stethoscope,
  Beef,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  HeartHandshake,
  ClipboardList,
  Video,
  ScrollText,
  Home,
  Printer,
  RotateCcw,
  Check,
  Plane,
  BookOpen,
  Sparkles,
  Crown,
  Leaf
} from 'lucide-react';
import SEO from '../components/SEO';
import seoData from '../data/seo.json';

interface BuyerEducationProps {
  initialSection?: string;
}

interface ScamCheckItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

const SCAM_CHECKLIST_ITEMS: ScamCheckItem[] = [
  {
    id: 'facetime',
    tag: 'Step 1 • Most Important',
    title: 'Complete a Live FaceTime / Video Call With the Puppy',
    detail:
      'Ask to see the exact French Bulldog or Mini English Bulldog puppy moving live on video in real time—never just pre-recorded clips—with the breeder saying your name and today’s date.'
  },
  {
    id: 'dam-environment',
    tag: 'Step 2 • Provenance',
    title: 'Verify the Dam, Littermates & Real Home Environment',
    detail:
      'Confirm the puppy is raised indoors alongside its dam (such as Momma Poppi) and littermates rather than cropped studio photos with mismatched backgrounds or flooring.'
  },
  {
    id: 'realistic-pricing',
    tag: 'Step 3 • Price Reality',
    title: 'Confirm Pricing Matches Real In-Home Breeding Costs',
    detail:
      'Walk away immediately from $600–$1,000 ads for Fluffy Frenchies or Lilac Tri Mini English Bulldogs. Legitimate in-home, vet-cared C-section litters (6-panel tested Frenchies and AKC-registered Mini English Bulldogs) start around $3,000–$5,000+.'
  },
  {
    id: 'dna-health',
    tag: 'Step 4 • Vet & Registration',
    title: 'Review Vet Records, Registration & Applicable DNA Panels',
    detail:
      'Verify age-appropriate vaccinations, deworming records, holistic/wellness vet exam proof, AKC registration (for Mini English Bulldogs), and 6-panel DNA health clearances (for French Bulldogs).'
  },
  {
    id: 'no-cargo',
    tag: 'Step 5 • Safe Travel',
    title: 'Confirm Zero Cargo Shipping & Zero Fake "Climate Crate" Fees',
    detail:
      'Brachycephalic French & Mini English Bulldogs must NEVER fly in cargo. Classic scammers demand sudden wire transfers for fake airport insurance or thermal crates—insist on local pickup or an in-cabin Flight Nanny.'
  },
  {
    id: 'identity-match',
    tag: 'Step 6 • Digital Footprint',
    title: 'Cross-Check Phone Number, Website & Social History',
    detail:
      'Verify that the breeder’s direct phone (405.300.8482), official website (okcfrenchies.com), and Instagram (@okcfrenchies) all match consistently and show real past litters and placed alumni.'
  },
  {
    id: 'written-contract',
    tag: 'Step 7 • Paperwork',
    title: 'Read the Written Health Guarantee & Contract Before Paying',
    detail:
      'Never send a reservation deposit before reading the written purchase contract, congenital health guarantee terms, and lifetime return-to-breeder policy.'
  },
  {
    id: 'no-pressure',
    tag: 'Step 8 • Payment Safety',
    title: 'Reject Gift Cards, Crypto Demands & Artificial Countdowns',
    detail:
      'Walk away from gift cards, crypto-only demands, constantly changing recipient names, or high-pressure "wire in 10 minutes or lose the puppy" countdown scripts.'
  }
];

const QUICK_JUMP_LINKS = [
  { id: 'reality-check', label: 'Reality Check' },
  { id: 'mini-english-guide', label: 'Mini English vs. Frenchie' },
  { id: 'scam-prevention', label: 'Scam Prevention Checklist' },
  { id: 'owner-perks', label: 'Owner Perks (15% Off & App)' },
  { id: 'cost-of-excellence', label: 'Cost & 6-Panel Testing' },
  { id: 'raw-advantage', label: 'Raw Diet & Plasma' },
  { id: 'roadmap', label: 'Application Roadmap' }
];

const BuyerEducation: React.FC<BuyerEducationProps> = ({ initialSection }) => {
  const location = useLocation();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    const targetId = hashId || initialSection;
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);

    return () => window.clearTimeout(timer);
  }, [location.hash, initialSection]);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const verifiedCount = SCAM_CHECKLIST_ITEMS.filter((item) => Boolean(checkedItems[item.id])).length;
  const allVerified = verifiedCount === SCAM_CHECKLIST_ITEMS.length;
  const isChecklistRoute =
    initialSection === 'scam-prevention' || location.pathname === '/scam-prevention-checklist';

  const pageTitle = isChecklistRoute
    ? 'French & Mini English Bulldog Puppy Scam Prevention Checklist | OKC Frenchies'
    : seoData.BuyerEducation.title;
  const pageDescription = isChecklistRoute
    ? 'Interactive 8-point puppy scam prevention checklist for French Bulldog and Mini English Bulldog buyers: live FaceTime proof-of-life, vet & registration checks, pricing reality, and safe in-cabin Flight Nanny rules.'
    : seoData.BuyerEducation.description;
  const pageUrl = isChecklistRoute
    ? 'https://okcfrenchies.com/scam-prevention-checklist'
    : 'https://okcfrenchies.com/buyer-education';

  return (
    <section className="py-14 bg-[#F6F4EE] text-[#1C2621] relative overflow-hidden min-h-screen">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SEO
          title={pageTitle}
          description={pageDescription}
          image="https://okcfrenchies.com/og/buyer-education.jpg"
          url={pageUrl}
          schema={{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://okcfrenchies.com/'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Buyer Education',
                item: 'https://okcfrenchies.com/buyer-education'
              },
              ...(isChecklistRoute
                ? [
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: 'Scam Prevention Checklist',
                      item: 'https://okcfrenchies.com/scam-prevention-checklist'
                    }
                  ]
                : [])
            ]
          }}
        />

        {/* Header */}
        <div className="text-center mb-12 print:mb-6">
          <span className="inline-block bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-4 py-1.5 rounded-full mb-4">
            🌿 The OKC Standard • French &amp; Mini English Bulldogs
          </span>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#1C2621] mb-4 tracking-tight">
            Buyer Education &amp; <em className="italic font-semibold text-[#D46A4E]">Quality</em> Standards
          </h1>
          <p className="font-sans text-[#5C6B63] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Whether you’re welcoming a bat-eared French Bulldog or a compact Mini English Bulldog, buying from OKC Frenchies is a lifelong partnership built for educated, prepared families.
          </p>

          {/* Quick-Jump Section Pills */}
          <div className="mt-7 flex flex-wrap justify-center gap-2 print:hidden">
            {QUICK_JUMP_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`px-4 py-2 rounded-full font-sans text-xs font-bold border transition-all cursor-pointer ${
                  item.id === 'scam-prevention'
                    ? 'bg-[#B84A39]/10 text-[#B84A39] border-[#B84A39]/30 hover:bg-[#B84A39] hover:text-white'
                    : item.id === 'mini-english-guide'
                    ? 'bg-[#E3EFE8] text-[#2E5A44] border-[#2E5A44]/25 hover:bg-[#2E5A44] hover:text-white'
                    : 'bg-white text-[#1C2621] border-[#DCD6C8] hover:border-[#2E5A44] hover:text-[#2E5A44]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* The Reality Check */}
        <div className="mb-16 scroll-mt-24" id="reality-check">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#F4D37E]/50 rounded-2xl text-[#1C2621]">
              <AlertTriangle size={24} />
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">
              The Reality Check: Is a French Bulldog or Mini English Bulldog Right for You?
            </h2>
          </div>

          <div className="bg-white border border-[#EAE5D9] p-7 md:p-10 rounded-3xl shadow-xs">
            <p className="font-sans text-[#1C2621] text-base md:text-lg leading-relaxed mb-6">
              Both <strong>French Bulldogs</strong> and <strong>Mini English Bulldogs</strong> are <strong>"lifestyle dogs"</strong> that thrive indoors alongside their people. Before joining the OKC Frenchies family, make sure your routine fits their structure and daily needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h3 className="font-sans text-[#D46A4E] text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D46A4E]" /> Strict Indoor Heat Safety
                </h3>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Due to their brachycephalic (flat-faced) anatomy, neither Frenchies nor Mini English Bulldogs tolerate high Oklahoma humidity or midday heat. Reliable home A/C, short morning/evening potty breaks, and a padded chest harness are mandatory.
                </p>
              </div>
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h3 className="font-sans text-[#D46A4E] text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D46A4E]" /> Stubborn, Comedic Brilliance
                </h3>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Both breeds are charming, people-obsessed, and famously opinionated. Early crate training, consistent boundaries, and positive reinforcement turn their strong personalities into confident, well-mannered house companions.
                </p>
              </div>
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h3 className="font-sans text-[#2E5A44] text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2E5A44]" /> Constant Companionship
                </h3>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Frenchies and Mini English Bulldogs bond deeply to family routines and do poorly left isolated outside or alone for 10–12 hours every day. They belong on your couch, at your feet, and in the middle of family life.
                </p>
              </div>
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h3 className="font-sans text-[#2E5A44] text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2E5A44]" /> Wrinkle, Nose Rope &amp; Tail Pocket Care
                </h3>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Mini English Bulldogs and Big Rope Frenchies have plush facial folds that need quick daily drying after water bowls plus gentle weekly wipes. See our{' '}
                  <Link
                    to="/french-bulldog-breeding-blog/bulldog-wrinkle-skin-fold-tail-pocket-care"
                    className="font-bold text-[#2E5A44] underline hover:text-[#D46A4E]"
                  >
                    Wrinkle &amp; Tail Pocket Care Guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mini English Bulldog vs. French Bulldog Buyer Guide */}
        <div className="mb-16 scroll-mt-24" id="mini-english-guide">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#E3EFE8] rounded-2xl text-[#2E5A44]">
              <BookOpen size={24} />
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">
              Choosing Your Breed: Mini English Bulldog vs. French Bulldog
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mini English Bulldog Card */}
            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="bg-[#E3EFE8] text-[#2E5A44] font-sans font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
                  Mini English Bulldog
                </span>
                <span className="font-sans font-bold text-xs text-[#5C6B63]">~25–40 lbs Adult</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#1C2621] mb-3">
                Heavy Bone, Plush Wrinkles &amp; Mellow Charm
              </h3>
              <p className="font-sans text-sm text-[#5C6B63] leading-relaxed mb-4">
                Mini English Bulldogs deliver the iconic wide head, thick paws, rose ears, and stacked, heavy-boned silhouette of an English Bulldog in a cleaner, more manageable ~25–40 lb house size (versus 55–65+ lbs for standard English Bulldogs).
              </p>
              <ul className="space-y-2.5 text-sm text-[#5C6B63] mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Temperament:</strong> Calm, goofy couch-potato energy—gentle with children, respectful of seniors, and happy with light neighborhood walks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Joint &amp; Fold Prep:</strong> Use low sofa/bed ramps while heavy growth plates close, keep a microfiber towel near water bowls to dab chin folds dry, and prioritize raw anti-inflammatory feeding.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Registration &amp; Perks:</strong> AKC registered, up to date on shots and deworming with holistic vet care, raised on raw + bovine plasma, and includes 15% off Raw &amp; Paw Co. for 1 full year.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Signature OKC Coats:</strong> Rare Lilac Tri, Chocolate Tri, Chocolate Tri Merle &amp; Lilac Tri Merle from Momma Poppi × Cafecito lines.
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-4 border-t border-[#F0ECE1] flex flex-wrap gap-3">
                <Link
                  to="/mini-english-bulldog-puppies-for-sale"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-bold text-xs transition-colors"
                >
                  View Mini English Puppies <ArrowRight size={14} />
                </Link>
                <Link
                  to="/french-bulldog-breeding-blog/mini-english-bulldog-complete-breed-guide"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F6F4EE] hover:bg-[#E3EFE8] text-[#1C2621] font-sans font-bold text-xs transition-colors"
                >
                  Read Full Mini English Guide
                </Link>
              </div>
            </div>

            {/* French Bulldog Card */}
            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="bg-[#FADADD]/70 text-[#B84A39] font-sans font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
                  French Bulldog
                </span>
                <span className="font-sans font-bold text-xs text-[#5C6B63]">~18–28 lbs Adult</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#1C2621] mb-3">
                Bat Ears, Pocket Shadow &amp; Rare Exotic Genetics
              </h3>
              <p className="font-sans text-sm text-[#5C6B63] leading-relaxed mb-4">
                French Bulldogs are compact, expressive velcro companions known for their signature bat ears, playful bursts of zoomie energy, and easy portability for condo living, errands, or in-cabin airline travel.
              </p>
              <ul className="space-y-2.5 text-sm text-[#5C6B63] mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Temperament:</strong> Alert, affectionate shadow dogs that follow you room-to-room, adapt quickly to apartments or houses, and love interactive puzzle toys.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Travel &amp; Structure Prep:</strong> Compact enough to fit comfortably in an under-seat cabin carrier for flights; check nares width and spine health on 6-panel tested lines.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Signature OKC Coats:</strong> Visual Fluffy (l1/l4), Floodle/Furnished (RSPO2), Big Rope, Lilac &amp; Tan, Isabella, and Full Pink programs.
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-4 border-t border-[#F0ECE1] flex flex-wrap gap-3">
                <Link
                  to="/french-bulldog-puppies-for-sale"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D46A4E] hover:bg-[#b8563b] text-white font-sans font-bold text-xs transition-colors"
                >
                  View French Bulldog Puppies <ArrowRight size={14} />
                </Link>
                <Link
                  to="/french-bulldog-vs-mini-english-bulldog"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F6F4EE] hover:bg-[#E3EFE8] text-[#1C2621] font-sans font-bold text-xs transition-colors"
                >
                  Side-by-Side Breed Chart
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Puppy Scam Prevention Checklist */}
        <div className="mb-16 scroll-mt-24" id="scam-prevention">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#FDECE8] rounded-2xl text-[#B84A39]">
                <ShieldAlert size={24} />
              </div>
              <div>
                <h2 className="font-display font-bold text-3xl text-[#1C2621]">
                  Puppy Scam Prevention Checklist
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#5C6B63]">
                  Check off all 8 steps before sending a deposit to any French Bulldog or Mini English Bulldog breeder.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <span
                className={`font-sans font-extrabold text-xs px-3.5 py-2 rounded-full border ${
                  allVerified
                    ? 'bg-[#2E5A44] text-white border-[#2E5A44]'
                    : 'bg-white text-[#1C2621] border-[#DCD6C8]'
                }`}
              >
                {allVerified
                  ? '✓ 8 / 8 Verified — Safe to Reserve'
                  : `${verifiedCount} / ${SCAM_CHECKLIST_ITEMS.length} Verified`}
              </span>
              {verifiedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCD6C8] hover:border-[#B84A39] text-[#5C6B63] hover:text-[#B84A39] font-sans font-bold text-xs cursor-pointer transition-colors"
                >
                  <RotateCcw size={13} /> Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCD6C8] hover:border-[#2E5A44] text-[#1C2621] font-sans font-bold text-xs cursor-pointer transition-colors"
              >
                <Printer size={13} /> Print Checklist
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-6 md:p-8 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SCAM_CHECKLIST_ITEMS.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`text-left p-5 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isChecked
                        ? 'bg-[#E3EFE8]/60 border-[#2E5A44] shadow-xs'
                        : 'bg-[#F6F4EE]/75 border-[#EAE5D9] hover:border-[#2E5A44]/50 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#2E5A44] border-[#2E5A44] text-white'
                          : 'bg-white border-[#C8C0AE] text-transparent'
                      }`}
                    >
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <div>
                      <span
                        className={`block font-sans text-[10px] font-extrabold uppercase tracking-wider mb-1 ${
                          isChecked ? 'text-[#2E5A44]' : 'text-[#B84A39]'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <h3 className="font-display font-bold text-lg text-[#1C2621] leading-snug mb-1">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-[13px] text-[#5C6B63] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Instant Red Flags Banner & Actions */}
            <div className="mt-6 bg-[#1C2621] text-[#F6F4EE] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <span className="inline-block bg-[#F4D37E] text-[#1C2621] font-sans font-extrabold text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full mb-2">
                  Verify With OKC Frenchies First
                </span>
                <p className="font-sans text-sm text-[#DCE5DF] leading-relaxed max-w-2xl">
                  Real breeders welcome live video calls. Before sending a deposit anywhere, ask to see your exact puppy live in our Oklahoma City nursery on FaceTime with Lindsey or Eric.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0 print:hidden">
                <Link
                  to="/puppy-inquiry-form"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F4D37E] hover:bg-[#e6c366] text-[#1C2621] font-sans font-extrabold text-xs transition-colors"
                >
                  <Video size={15} /> Book Live FaceTime
                </Link>
                <Link
                  to="/flight-nanny-delivery"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-sans font-bold text-xs transition-colors"
                >
                  <Plane size={14} /> Flight Nanny Guide
                </Link>
                <Link
                  to="/french-bulldog-breeding-blog/how-to-avoid-french-bulldog-english-bulldog-puppy-scams"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-sans font-bold text-xs transition-colors"
                >
                  Full Anti-Scam Guide
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Exclusive Owner Perks */}
        <div className="mb-16 scroll-mt-24" id="owner-perks">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#F4D37E]/60 rounded-2xl text-[#1C2621]">
              <Sparkles size={24} />
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl text-[#1C2621]">
                Included Owner &amp; Breeder Perks
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#5C6B63]">
                Real ongoing value built directly into every OKC Frenchies puppy and breeder placement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mb-4">
                <Beef size={22} />
              </div>
              <span className="inline-block w-fit bg-[#F4D37E] text-[#1C2621] font-sans font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                All New Owners • 1 Full Year
              </span>
              <h3 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
                15% Off Raw &amp; Paw Co. Store
              </h3>
              <p className="font-sans text-sm text-[#5C6B63] leading-relaxed mb-5">
                We own our own raw pet food and natural supplement store, <strong>Raw &amp; Paw Co.</strong>, and every new puppy owner receives <strong>15% off everything in-store for a full year</strong> so staying on raw nutrition and bovine plasma is easy and affordable.
              </p>
              <a
                href="https://rawandpawco.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 font-sans font-bold text-xs text-[#2E5A44] hover:text-[#D46A4E] underline"
              >
                Explore RawAndPawCo.com <ArrowRight size={13} />
              </a>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mb-4">
                <Leaf size={22} />
              </div>
              <span className="inline-block w-fit bg-[#E3EFE8] text-[#2E5A44] font-sans font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                Whole-Body Wellness
              </span>
              <h3 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
                Holistic Veterinary Care
              </h3>
              <p className="font-sans text-sm text-[#5C6B63] leading-relaxed">
                Alongside reproductive specialists and 6-panel DNA screening, our adults and puppies are supported by a <strong>holistic vet</strong>—prioritizing gentle immune support, gut microbiome balance, and root-cause preventative health rather than over-medicating.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-[#FADADD] text-[#D46A4E] flex items-center justify-center mb-4">
                <Crown size={22} />
              </div>
              <span className="inline-block w-fit bg-[#FADADD] text-[#B84A39] font-sans font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                Breeder Buyers • 1 Free Year
              </span>
              <h3 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
                1 Year Free Kennel King App
              </h3>
              <p className="font-sans text-sm text-[#5C6B63] leading-relaxed mb-5">
                We created the <strong>Kennel King</strong> app specifically for ethical breeders to track heat cycles, progesterone timing, pedigrees, vet logs, and litters—and we include <strong>1 full year free</strong> for our new breeder buyers.
              </p>
              <Link
                to="/kennel-king-support"
                className="mt-auto inline-flex items-center gap-1.5 font-sans font-bold text-xs text-[#D46A4E] hover:text-[#2E5A44] underline"
              >
                Learn About Kennel King <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* The Cost of Excellence */}
        <div className="mb-16 scroll-mt-24" id="cost-of-excellence">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#E3EFE8] rounded-2xl text-[#2E5A44]">
              <Stethoscope size={24} />
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">The Cost of Excellence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 bg-white border border-[#EAE5D9] p-7 md:p-8 rounded-3xl shadow-xs">
              <p className="font-sans text-[#1C2621] text-base leading-relaxed mb-6">
                A well-bred French Bulldog or Mini English Bulldog commands a real investment for concrete veterinary reasons. Bargain hunting in brachycephalic breeds routinely ends in expensive airway, allergy, or orthopedic surgery bills.
              </p>
              <ul className="space-y-4 font-sans text-sm text-[#5C6B63]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">6-Panel DNA Testing (Frenchies) &amp; AKC Registration (Mini English):</strong> Every French Bulldog breeding dog undergoes 6-panel genetic health testing, and our Mini English Bulldog litters are AKC registered with complete holistic vet wellness care, shots, and deworming.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">Holistic &amp; Specialized Reproductive Vet Care:</strong> Our dogs receive holistic veterinary wellness alongside precision progesterone ovulation timing, AI, ultrasounds, and scheduled C-section care.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#2E5A44] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1C2621]">24/7 Neonatal Care:</strong> For the first 3–4 weeks of life, newborn Frenchies and Mini English Bulldogs require around-the-clock incubator monitoring and scheduled feedings.
                  </span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 bg-[#2E5A44] text-white p-8 rounded-3xl shadow-md">
              <span className="inline-block bg-[#F4D37E] text-[#1C2621] text-xs font-bold px-3 py-1 rounded-full mb-4">
                Peace of Mind
              </span>
              <h3 className="font-display font-bold text-2xl mb-3">Investment Protection</h3>
              <p className="text-white/85 text-sm leading-relaxed mb-6">
                When you invest in an OKC Frenchies puppy—French Bulldog or Mini English Bulldog—you are paying for documented genetic testing, open airways, sound structure, and meticulous in-home rearing.
              </p>
              <div className="h-px border-t border-dashed border-white/30 w-full mb-4" />
              <p className="text-xs uppercase tracking-wider text-[#F4D37E] font-bold">
                Health is wealth. Quality is paramount.
              </p>
            </div>
          </div>
        </div>

        {/* The Raw Advantage */}
        <div className="mb-16 scroll-mt-24" id="raw-advantage">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#FADADD] rounded-2xl text-[#D46A4E]">
              <Beef size={24} />
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">The Raw &amp; Bovine Plasma Advantage</h2>
          </div>

          <div className="bg-white border border-[#EAE5D9] p-7 md:p-10 rounded-3xl shadow-xs">
            <p className="font-sans text-[#1C2621] text-base md:text-lg leading-relaxed mb-6">
              Both our French Bulldogs and Mini English Bulldogs are weaned onto biologically appropriate raw nutrition paired with{' '}
              <a
                href="https://rawandpawco.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#2E5A44] underline"
              >
                Raw &amp; Paw Co.
              </a>{' '}
              functional supplements including clinical <strong>bovine plasma</strong>—avoiding the starch fillers that drive ear yeast, itchy paws, and deep skin fold flare-ups.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h4 className="font-bold text-[#D46A4E] mb-2 uppercase text-xs tracking-wider">
                  Cleaner Skin Folds &amp; Less Yeast
                </h4>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Carbohydrates and sugars in commercial kibble feed yeast overgrowth—causing tear stains, red wrinkles, and smelly "Frito paws." Clean raw meat and organs eliminate that fuel source.
                </p>
              </div>
              <div className="bg-[#F6F4EE] p-6 rounded-2xl border border-[#EAE5D9]">
                <h4 className="font-bold text-[#2E5A44] mb-2 uppercase text-xs tracking-wider">
                  Stronger Gut &amp; Immunity
                </h4>
                <p className="text-[#5C6B63] text-sm leading-relaxed">
                  Bioactive immunoglobulins in bovine plasma fortify the intestinal barrier during weaning and relocation stress—producing compact stools, calmer digestion, and plush coats.
                </p>
              </div>
            </div>
            <p className="text-[#5C6B63] text-sm italic border-l-4 border-[#D46A4E] pl-4 py-1 bg-[#F6F4EE] rounded-r-xl">
              We encourage every French Bulldog and Mini English Bulldog family to stay on raw or gently cooked whole food nutrition—and we send you home with clear transition support.
            </p>
          </div>
        </div>

        {/* Our Protection Policy */}
        <div className="mb-16 scroll-mt-24" id="protection-policy">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#DCD6C8]">
            <div className="p-2.5 bg-[#E3EFE8] rounded-2xl text-[#2E5A44]">
              <ShieldCheck size={24} />
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">
              Our Protection Policy: The OKC Standard
            </h2>
          </div>

          <p className="font-sans text-[#5C6B63] text-base md:text-lg leading-relaxed mb-8">
            You are not buying from a kennel facility or a puppy mill. We hold ourselves to an elite tier of ethical breeding, transparency, and lifelong accountability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mx-auto mb-4">
                <Home size={26} />
              </div>
              <h3 className="text-[#1C2621] font-display font-bold text-xl mb-2">Raised In-Home</h3>
              <p className="text-[#5C6B63] text-sm leading-relaxed">
                Our puppies are whelped and raised in the center of our Oklahoma City home—exposed to household noises, children, and regular handling for confident temperaments.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-[#F4D37E]/50 text-[#1C2621] flex items-center justify-center mx-auto mb-4">
                <Video size={26} />
              </div>
              <h3 className="text-[#1C2621] font-display font-bold text-xl mb-2">FaceTime Proof-of-Life</h3>
              <p className="text-[#5C6B63] text-sm leading-relaxed">
                We offer real-time live video calls to verify the health, personality, and environment of your French Bulldog or Mini English Bulldog puppy before any deposit is placed.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-[#FADADD] text-[#D46A4E] flex items-center justify-center mx-auto mb-4">
                <HeartHandshake size={26} />
              </div>
              <h3 className="text-[#1C2621] font-display font-bold text-xl mb-2">Lifetime Support</h3>
              <p className="text-[#5C6B63] text-sm leading-relaxed">
                Our relationship doesn’t end on go-home day. We provide lifetime nutrition and care advice, and our contract guarantees a safe return if life ever changes.
              </p>
            </div>
          </div>
        </div>

        {/* The Application Roadmap */}
        <div className="mb-10 scroll-mt-24" id="roadmap">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#1C2621] mb-2">
              The Application Roadmap
            </h2>
            <p className="text-[#2E5A44] uppercase tracking-wider font-bold text-xs">
              Your Path to the OKC Standard
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-6 text-center shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mx-auto mb-4">
                <ClipboardList size={28} />
              </div>
              <span className="text-[#2E5A44] font-bold uppercase tracking-wider text-xs">Step 1</span>
              <h3 className="font-display font-bold text-xl text-[#1C2621] mt-1 mb-2">The Application</h3>
              <p className="text-[#5C6B63] text-sm">
                Submit your application so we can learn about your lifestyle, home, and whether a Frenchie or Mini English fits best.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-6 text-center shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#F4D37E]/50 text-[#1C2621] flex items-center justify-center mx-auto mb-4">
                <Video size={28} />
              </div>
              <span className="text-[#D46A4E] font-bold uppercase tracking-wider text-xs">Step 2</span>
              <h3 className="font-display font-bold text-xl text-[#1C2621] mt-1 mb-2">Live FaceTime Call</h3>
              <p className="text-[#5C6B63] text-sm">
                Meet your puppy, parents, and our Oklahoma City nursery live on video while getting all your questions answered.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-6 text-center shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mx-auto mb-4">
                <ScrollText size={28} />
              </div>
              <span className="text-[#2E5A44] font-bold uppercase tracking-wider text-xs">Step 3</span>
              <h3 className="font-display font-bold text-xl text-[#1C2621] mt-1 mb-2">Deposit &amp; Contract</h3>
              <p className="text-[#5C6B63] text-sm">
                Once approved, a deposit reserves your pup and you sign our written health guarantee and contract.
              </p>
            </div>

            <div className="bg-white border border-[#EAE5D9] rounded-3xl p-6 text-center shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#FADADD] text-[#D46A4E] flex items-center justify-center mx-auto mb-4">
                <HeartHandshake size={28} />
              </div>
              <span className="text-[#D46A4E] font-bold uppercase tracking-wider text-xs">Step 4</span>
              <h3 className="font-display font-bold text-xl text-[#1C2621] mt-1 mb-2">Go-Home Day</h3>
              <p className="text-[#5C6B63] text-sm">
                Pick up in OKC or welcome your puppy via in-cabin Flight Nanny with lifetime breeder support.
              </p>
            </div>
          </div>

          <div className="mt-12 flex justify-center print:hidden">
            <Link
              to="/application"
              className="inline-flex items-center gap-3 px-9 py-4 bg-[#2E5A44] hover:bg-[#234735] text-white font-sans text-sm font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
            >
              Begin Your Application <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuyerEducation;
