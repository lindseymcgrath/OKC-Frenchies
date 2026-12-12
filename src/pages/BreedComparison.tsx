import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, Scale, MessageSquare } from 'lucide-react';
import SEO from '../components/SEO';
import puppiesData from '../data/puppies.json';
import seoData from '../data/seo.json';

const COMPARISON_FAQS = [
  {
    question: 'Is a Mini English Bulldog the same as a French Bulldog?',
    answer:
      'No—they are distinct bulldog varieties. French Bulldogs are lighter (18–26 lbs) with trademark erect bat ears and agile clownish energy, while Mini English Bulldogs (25–40 lbs) have folded rose ears, heavier bone, deeper facial wrinkles, and an extra laid-back bulldog temperament.'
  },
  {
    question: 'Are Mini English Bulldogs smaller and healthier than Standard English Bulldogs?',
    answer:
      'Yes. Standard English Bulldogs frequently reach 45–55+ lbs with heavier joint and breathing strain. Our Mini English Bulldogs mature in a compact 25–40 lb range with cleaner structure, raw-fed gut support, and easier mobility.'
  },
  {
    question: 'Which breed is better for families with kids or apartments?',
    answer:
      'Both thrive indoors with air conditioning and moderate play! French Bulldogs are easier to carry on flights under a seat, while Mini English Bulldogs bring a classic chunky English Bulldog presence in an apartment-friendly size. Both love kids and constant companionship.'
  },
  {
    question: 'Do both breeds eat the same raw diet and bovine plasma protocol?',
    answer:
      'Yes. At OKC Frenchies, both our French Bulldogs and Mini English Bulldogs are weaned onto a species-appropriate raw diet fortified with clinical bovine plasma from Raw & Paw Co. to support healthy digestion, firm stools, allergy resistance, and plush coats.'
  }
];

const COMPARISON_ROWS = [
  {
    metric: 'Adult Weight & Size',
    french: '18–26 lbs • Compact & under-seat cabin friendly',
    miniEnglish: '25–40 lbs • Chunky, wide-chested mini frame',
    standardEnglish: '45–55+ lbs • Heavy, broad-shouldered frame'
  },
  {
    metric: 'Ear Set & Head Shape',
    french: 'Erect bat ears • Square dome & expressive eyes',
    miniEnglish: 'Rose ears • Wide blocky English brow & rope nose',
    standardEnglish: 'Rose ears • Large broad skull & heavy dewlap'
  },
  {
    metric: 'Temperament & Energy',
    french: 'Playful velcro clown • Moderate daily zoomies',
    miniEnglish: 'Gentle lap potato • Calm, affectionate & sturdy',
    standardEnglish: 'Docile & loyal • Very low endurance'
  },
  {
    metric: 'Coats & DNA Loci at OKC',
    french: 'Fluffy (l1/l4), Floodle (RSPO2), Big Rope, Lilac, Isabella, Pink',
    miniEnglish: 'Lilac Tri, Chocolate Tri Merle & Lilac Tri Merle',
    standardEnglish: 'Traditional piebald, brindle, fawn & tri coats'
  },
  {
    metric: 'Breathing & Heat Safety',
    french: 'Indoor A/C required • Open nares prioritized',
    miniEnglish: 'Indoor A/C required • Cleaner mini bone-to-airway ratio',
    standardEnglish: 'Strict heat limits • Prone to overheating on short walks'
  },
  {
    metric: 'Registration & Health Screening',
    french: '6-panel DNA health-tested parents + holistic vet care',
    miniEnglish: 'AKC registered + holistic vet care, shots & deworming',
    standardEnglish: 'Varies by program—always verify vet records & registration'
  },
  {
    metric: 'Nutrition & Gut Support',
    french: 'Raw diet + Raw & Paw Co. bovine plasma from weaning',
    miniEnglish: 'Raw diet + Raw & Paw Co. bovine plasma from weaning',
    standardEnglish: 'Often sensitive to grain/kibble fillers without raw transition'
  },
  {
    metric: 'OKC Frenchies Price Range',
    french: '$3,000+ (based on Fluffy, Big Rope & Pink DNA)',
    miniEnglish: '$4,000–$5,000 (Momma Poppi Tri & Merle litter)',
    standardEnglish: 'Not currently bred—we focus on compact Mini English'
  }
];

const BreedComparison: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const isAvail = (status?: string) => {
    const s = String(status || '').toLowerCase();
    return s === 'available' || s === 'pending';
  };

  const frenchieAvailCount = (puppiesData as any[]).filter(
    (d) => isAvail(d.status) && String(d.breed || '').toLowerCase() === 'french bulldog'
  ).length;
  const miniEnglishAvailCount = (puppiesData as any[]).filter(
    (d) => isAvail(d.status) && String(d.breed || '').toLowerCase().includes('mini')
  ).length;

  const comparisonSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://okcfrenchies.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'French Bulldog vs. Mini English Bulldog',
          item: 'https://okcfrenchies.com/french-bulldog-vs-mini-english-bulldog'
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COMPARISON_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    }
  ];

  return (
    <section className="min-h-screen bg-[#F6F4EE] text-[#1C2621] py-14 font-sans">
      <SEO
        title={seoData.BreedComparison.title}
        description={seoData.BreedComparison.description}
        image="https://okcfrenchies.com/og/mini-english-puppies.jpg?v=6"
        url="https://okcfrenchies.com/french-bulldog-vs-mini-english-bulldog"
        schema={comparisonSchema}
      />

      <div className="max-w-[1240px] mx-auto px-6 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-[#E3EFE8] text-[#2E5A44] font-bold text-xs px-4 py-1.5 rounded-full mb-4">
            <Scale size={14} /> Side-by-Side Bulldog Breed Guide
          </span>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#1C2621] mb-4 tracking-tight">
            French Bulldog vs.{' '}
            <em className="italic font-semibold text-[#D46A4E]">Mini English Bulldog</em> vs.
            Standard English Bulldog
          </h1>
          <p className="text-[#5C6B63] text-base md:text-lg leading-relaxed">
            Trying to decide between a classic bat-eared Frenchie and a wrinkly compact Mini English Bulldog? Compare size, coat DNA, daily care, and pricing from our Oklahoma City nursery.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white border border-[#EAE5D9] rounded-3xl shadow-[0_12px_30px_rgba(28,38,33,0.06)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#1C2621] text-white">
                  <th className="py-4 px-5 font-display text-lg">Trait</th>
                  <th className="py-4 px-5 font-display text-lg text-[#F4D37E]">
                    🇫🇷 French Bulldog
                  </th>
                  <th className="py-4 px-5 font-display text-lg text-[#F4D37E]">
                    🇬🇧 Mini English Bulldog
                  </th>
                  <th className="py-4 px-5 font-display text-lg text-white/80">
                    Standard English Bulldog
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.metric}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F6F4EE]/70'}
                  >
                    <td className="py-4 px-5 font-bold text-sm text-[#1C2621] border-t border-[#EAE5D9]">
                      {row.metric}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#1C2621] border-t border-[#EAE5D9]">
                      {row.french}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#1C2621] border-t border-[#EAE5D9]">
                      {row.miniEnglish}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#5C6B63] border-t border-[#EAE5D9]">
                      {row.standardEnglish}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Decision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 sm:p-9 shadow-xs flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="bg-[#E3EFE8] text-[#2E5A44] text-xs font-extrabold px-3.5 py-1 rounded-full">
                🇫🇷 French Bulldogs
              </span>
              <span className="bg-[#F4D37E] text-[#1C2621] text-xs font-extrabold px-3 py-1 rounded-full">
                {frenchieAvailCount} Available Now
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621] mb-3">
              Pick a French Bulldog if you want...
            </h2>
            <ul className="space-y-2.5 text-sm text-[#5C6B63] mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                <span>A portable 18–26 lb companion that easily fits under an airline seat.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                <span>Ultra-rare coat textures &amp; colors like Fluffy, Floodle, Big Rope, and Pink carriers.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#2E5A44] shrink-0 mt-0.5" />
                <span>An alert, goofy velcro buddy who follows you from desk to sofa.</span>
              </li>
            </ul>
            <Link
              to="/french-bulldogs"
              className="mt-auto inline-flex items-center justify-center gap-2 bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
            >
              Browse Available Frenchies <ArrowRight size={15} />
            </Link>
          </div>

          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 sm:p-9 shadow-xs flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="bg-[#FADADD]/70 text-[#8B263E] text-xs font-extrabold px-3.5 py-1 rounded-full">
                🇬🇧 Mini English Bulldogs
              </span>
              <span className="bg-[#F4D37E] text-[#1C2621] text-xs font-extrabold px-3 py-1 rounded-full">
                {miniEnglishAvailCount} Available Now
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl text-[#1C2621] mb-3">
              Pick a Mini English Bulldog if you want...
            </h2>
            <ul className="space-y-2.5 text-sm text-[#5C6B63] mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                <span>Classic English Bulldog bone, wide chest &amp; deep nose-rope wrinkles in a 25–40 lb size.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                <span>Rare Chocolate Tri Merle and Lilac Tri coats with folded rose ears.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#D46A4E] shrink-0 mt-0.5" />
                <span>Steady, gentle family energy that loves kids, movie nights, and patio mornings.</span>
              </li>
            </ul>
            <Link
              to="/mini-english-bulldog-puppies-for-sale"
              className="mt-auto inline-flex items-center justify-center gap-2 bg-[#D46A4E] hover:bg-[#bc583e] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
            >
              Browse Mini English Bulldogs <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-center text-[#1C2621] mb-6">
            Breed Comparison FAQs
          </h2>
          {COMPARISON_FAQS.map((faq, idx) => {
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
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-lg sm:text-xl text-[#1C2621] hover:text-[#2E5A44] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#2E5A44] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#5C6B63] leading-relaxed border-t border-[#F6F4EE]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#1C2621] text-white rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <h2 className="font-display font-bold text-3xl text-[#F4D37E]">
            Meet Both Breeds Live on FaceTime
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
            See personality, size, and coat structure side-by-side straight from our Oklahoma City nursery before you choose.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="sms:+14053008482"
              className="inline-flex items-center gap-2 bg-[#D46A4E] hover:bg-[#bc583e] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
            >
              <MessageSquare size={15} /> Text 405.300.8482
            </a>
            <Link
              to="/flight-nanny-delivery"
              className="inline-flex items-center gap-2 bg-white text-[#1C2621] hover:bg-[#F4D37E] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
            >
              Flight Nanny &amp; OKC Pickup <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreedComparison;
