import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Plane,
  HeartHandshake,
  Dna,
  ChevronDown,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

export type BreedPillarVariant = 'mini-english' | 'french-bulldog' | 'stud-service';

export interface BreedFaqItem {
  question: string;
  answer: string;
}

export const BREED_PILLAR_FAQS: Record<BreedPillarVariant, BreedFaqItem[]> = {
  'mini-english': [
    {
      question: 'How is a Mini English Bulldog different from a standard English Bulldog?',
      answer:
        'Mini English Bulldogs share the classic blocky head, soulful wrinkles, and laid-back, affectionate temperament of a standard English Bulldog in a more compact, manageable 25–40 lb frame with cleaner breathing and agile daily movement.'
    },
    {
      question: 'What is the price range for Mini English Bulldog puppies at OKC Frenchies?',
      answer:
        'Our Momma Poppi Mini English Bulldog puppies range from $4,000 to $5,000 depending on rare Tri Merle or Lilac Tri genetics and structure. Text Lindsey or Eric at 405.300.8482 for current videos and pet or breeding options.'
    },
    {
      question: 'Are your Mini English Bulldogs AKC registered and how are they raised?',
      answer:
        'Yes—our Mini English Bulldog puppies are AKC registered, up to date on age-appropriate shots and deworming with holistic vet care, raised underfoot inside our Oklahoma City home, and weaned onto a whole-food raw diet fortified with clinical bovine plasma (plus 15% off Raw & Paw Co. for a full year).'
    },
    {
      question: 'Can I reserve a Mini English Bulldog puppy if I live outside Oklahoma?',
      answer:
        'Yes. You can meet your puppy live on FaceTime first, then pick up in Oklahoma City (near Edmond, Norman, and Tulsa) or schedule personal in-cabin Flight Nanny hand-delivery to any major US airport—never shipped cargo.'
    }
  ],
  'french-bulldog': [
    {
      question: 'What rare French Bulldog coats and DNA traits do you specialize in?',
      answer:
        'We raise visual Fluffy (l1/l4), Floodle/Teddy Bear (RSPO2), Big Rope, Lilac & Tan, Isabella, and Pink-carrier French Bulldog puppies bred for clean nares, open airways, heavy bone, and sweet family temperaments.'
    },
    {
      question: 'How much do OKC Frenchies French Bulldog puppies cost?',
      answer:
        'Available French Bulldog puppies currently start around $3,000 for visual Fluffy Lilac & Tan boys and $4,000+ for Big Rope Pink & Fluffy carriers, up to ultra-rare Floodle genetics. Every puppy comes from 6-panel health-tested parents.'
    },
    {
      question: 'Should I choose a French Bulldog or a Mini English Bulldog?',
      answer:
        'French Bulldogs typically mature at 18–26 lbs with bat ears and playful, velcro-companion energy, while Mini English Bulldogs have rose ears, a stockier 25–40 lb frame, and slightly calmer couch-cuddle energy. Compare both side by side on our breed comparison guide.'
    },
    {
      question: 'Can I see live video or FaceTime with my French Bulldog puppy before placing a deposit?',
      answer:
        'Always. We welcome live FaceTime walk-throughs from our Oklahoma City nursery before any deposit is placed, and we send weekly photo and weight updates until pickup or Flight Nanny delivery.'
    }
  ],
  'stud-service': [
    {
      question: 'How does nationwide French Bulldog & Mini Bulldog stud shipping work?',
      answer:
        'After collection and motility verification in Oklahoma City, cooled semen is shipped same-day counter-to-counter via major airlines (or overnight courier) directly to your clinic or airport, or you can utilize free in-clinic AI locally.'
    },
    {
      question: 'Which proven French Bulldog studs are currently standing at OKC Frenchies?',
      answer:
        'Our active lineup features Ghost (Full Pink A/A at/at co/co d/d E/e), Everest (Black & Tan visual eA Husky carrying Pink), Shifu (Fluffy Big Rope Isabella & Tan Pink carrier), and Denali (Lilac & Tan visual eA Husky carrying Fluffy).'
    },
    {
      question: 'Do you help breeders time progesterone and ovulation for stud breedings?',
      answer:
        'Yes. Our interactive Canine Progesterone & Ovulation Workstation on the Reproduction Lab page helps time your dam’s LH surge and fertile AI window, backed by real-time breeder support.'
    },
    {
      question: 'What is included with an OKC Frenchies stud fee?',
      answer:
        'Stud fees ($1,500–$2,000) include semen collection, morphology/motility evaluation, DNA documentation, and either free on-site artificial insemination in OKC or free same-day shipping to most major US airports.'
    }
  ]
};

interface BreedPillarContentProps {
  variant: BreedPillarVariant;
}

const VARIANT_COPY: Record<
  BreedPillarVariant,
  {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: Array<{ title: string; body: string }>;
  }
> = {
  'mini-english': {
    eyebrow: '🇬🇧 Oklahoma City Mini English Bulldog Breeder',
    heading: 'Why Families Nationwide Choose OKC Mini English Bulldogs',
    intro:
      'If you love the classic wrinkly look of an English Bulldog in a healthier, compact footprint, our home-raised Mini English Bulldogs deliver thick bone, clear breathing, and calm family temperaments—raised on raw nutrition and clinical bovine plasma.',
    cards: [
      {
        title: 'Compact 25–40 lb Structure',
        body: 'Heavy bone, deep wrinkles, and wide chests in an apartment- and travel-friendly Mini English frame without oversized joint strain.'
      },
      {
        title: 'AKC Registered & Holistic Vet Cared',
        body: 'Every Mini English Bulldog puppy is AKC registered, current on shots and deworming, and supported by our holistic veterinary care.'
      },
      {
        title: 'Raw Diet + Bovine Plasma',
        body: 'Weaned onto balanced raw food fortified with bioactive bovine plasma from Raw & Paw Co. for gut immunity and clean skin folds.'
      },
      {
        title: 'OKC Pickup or Flight Nanny',
        body: 'Meet your puppy live on FaceTime, pick up in Oklahoma City, or fly them in-cabin to your nearest US airport.'
      }
    ]
  },
  'french-bulldog': {
    eyebrow: '🇫🇷 Oklahoma City French Bulldog Breeder',
    heading: 'Health-Tested French Bulldogs Raised Underfoot in OKC',
    intro:
      'Whether you are looking for a Fluffy Lilac & Tan companion, a Big Rope Pink carrier, or an ultra-rare Floodle, every OKC Frenchies puppy grows up inside our living room—socialized with daily handling, raw nutrition, and full video transparency.',
    cards: [
      {
        title: 'Elite Coat & Texture Loci',
        body: 'Visual Fluffy (l1/l4), Floodle Furnishings (RSPO2), Big Rope, Lilac & Tan, Isabella, and Pink genetics backed by lab panels.'
      },
      {
        title: 'Open Nares & Sound Hips',
        body: 'We prioritize open nostrils, clean airways, straight backs, and confident personalities ahead of coat hype.'
      },
      {
        title: 'Raw Nutrition from Day One',
        body: 'Puppies transition onto species-appropriate raw meals + Raw & Paw Co. bovine plasma to minimize allergies and tear stains.'
      },
      {
        title: 'FaceTime & Nationwide Travel',
        body: 'Verify your puppy live on video, visit in OKC, or book our trusted in-cabin Flight Nanny anywhere in the US.'
      }
    ]
  },
  'stud-service': {
    eyebrow: '🧬 Health-Cleared Stud Service • OKC & Nationwide',
    heading: 'Proven French Bulldog Studs With Same-Day Airport Shipping',
    intro:
      'Add Full Pink, eA Husky, Fluffy (l1), Big Rope, or Isabella genetics to your program without sacrificing structure. We collect, evaluate motility under microscopy, and coordinate timing for local or nationwide shipments.',
    cards: [
      {
        title: 'Free Same-Day Airport Shipping',
        body: 'Included with your stud fee to most major US commercial airports so fresh chilled semen arrives fast for timed AI or TCI.'
      },
      {
        title: 'Free Local In-Clinic AI',
        body: 'Breeders in Oklahoma City, Edmond, Norman, and Tulsa can lock in complimentary local insemination with stud fee.'
      },
      {
        title: 'Verified Rare DNA Panels',
        body: 'Full A/A Pink (Ghost), eA/e & e/eA Husky (Everest & Denali), and Fluffy Big Rope Isabella (Shifu) ready to lock in.'
      },
      {
        title: 'Progesterone Support Included',
        body: 'Pair your breeding with our free online Progesterone Workstation to pinpoint the ideal ovulation and insemination window.'
      }
    ]
  }
};

const CARD_ICONS = [Dna, ShieldCheck, HeartHandshake, Plane];

const BreedPillarContent: React.FC<BreedPillarContentProps> = ({ variant }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const copy = VARIANT_COPY[variant];
  const faqs = BREED_PILLAR_FAQS[variant];

  return (
    <section className="bg-[#F6F4EE] pb-20 pt-4 border-t border-[#EAE5D9]">
      <div className="max-w-[1340px] mx-auto px-6 space-y-12">
        {/* Editorial Highlights */}
        <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 sm:p-10 shadow-[0_10px_28px_rgba(28,38,33,0.05)]">
          <div className="max-w-3xl mb-8">
            <span className="inline-block bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-4 py-1.5 rounded-full mb-3">
              {copy.eyebrow}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C2621] mb-3">
              {copy.heading}
            </h2>
            <p className="font-sans text-[#5C6B63] text-sm sm:text-base leading-relaxed">
              {copy.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {copy.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="bg-[#F6F4EE] border border-[#EAE5D9] rounded-2xl p-5 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E2DDD2] text-[#2E5A44] flex items-center justify-center mb-3">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1C2621] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#5C6B63] leading-relaxed">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block bg-[#F4D37E] text-[#1C2621] font-sans font-extrabold text-[11px] uppercase tracking-wider px-3.5 py-1 rounded-full">
              Common Questions
            </span>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">
              Answers From Lindsey &amp; Eric
            </h2>
            <p className="font-sans text-sm text-[#5C6B63] leading-relaxed">
              Still comparing French Bulldogs vs. Mini English Bulldogs or want live video of a puppy today? Text us anytime for a quick FaceTime.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="sms:+14053008482"
                className="inline-flex items-center gap-2 bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
              >
                <MessageSquare size={14} /> Text 405.300.8482
              </a>
              <Link
                to="/puppy-inquiry-form"
                className="inline-flex items-center gap-1.5 bg-white border border-[#DCD6C8] hover:border-[#2E5A44] text-[#1C2621] font-sans font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
              >
                Contact Options <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#EAE5D9] rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-lg sm:text-xl text-[#1C2621] hover:text-[#2E5A44] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#2E5A44] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 font-sans text-sm text-[#5C6B63] leading-relaxed border-t border-[#F6F4EE]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Explore Related Guides & Breeds */}
        <div className="bg-[#EFECE4] border border-[#DCD6C8] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="font-sans text-[11px] font-extrabold uppercase tracking-wider text-[#2E5A44] mb-1">
              Explore OKC Frenchies &amp; Mini English Bulldogs
            </p>
            <p className="font-display font-bold text-xl sm:text-2xl text-[#1C2621]">
              Compare breeds, coat genetics, or nationwide Flight Nanny options
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {variant !== 'mini-english' && (
              <Link
                to="/mini-english-bulldog-puppies-for-sale"
                className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
              >
                Mini English Bulldogs →
              </Link>
            )}
            {variant !== 'french-bulldog' && (
              <Link
                to="/french-bulldog-puppies-for-sale"
                className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
              >
                French Bulldog Puppies →
              </Link>
            )}
            <Link
              to="/french-bulldog-vs-mini-english-bulldog"
              className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
            >
              Frenchie vs. Mini English →
            </Link>
            <Link
              to="/flight-nanny-delivery"
              className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
            >
              Flight Nanny &amp; OKC Pickup →
            </Link>
            <Link
              to="/french-bulldog-coat-color-genetics"
              className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
            >
              Coat DNA Guide →
            </Link>
            <Link
              to="/buyer-education"
              className="bg-white hover:bg-[#2E5A44] text-[#1C2621] hover:text-white border border-[#DCD6C8] font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
            >
              Buyer Guide →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreedPillarContent;
