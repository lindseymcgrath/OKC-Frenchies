import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Car, Plane, Video, ShieldCheck, ArrowRight, ChevronDown, MessageSquare } from 'lucide-react';
import SEO from '../components/SEO';
import seoData from '../data/seo.json';

const DELIVERY_FAQS = [
  {
    question: 'Do you ever ship French Bulldog or Mini English Bulldog puppies in airline cargo?',
    answer:
      'Never. Brachycephalic breeds should never travel in cargo holds. Out-of-state puppies travel strictly in-cabin inside a climate-controlled airline carrier at our Flight Nanny’s feet from takeoff to hand-off.'
  },
  {
    question: 'Which Oklahoma & regional cities can pick up in person?',
    answer:
      'We welcome scheduled local pickups across the Oklahoma City metro—including Edmond, Norman, Moore, Yukon, Mustang, and Midwest City—plus easy highway meetups for families driving from Tulsa, Stillwater, Lawton, Dallas–Fort Worth, Wichita, and Amarillo.'
  },
  {
    question: 'How does Flight Nanny hand-delivery work across the United States?',
    answer:
      'Once your puppy clears veterinary travel inspection, our Flight Nanny flies out of Oklahoma City (OKC) directly to your closest major airport (such as DFW, Houston, Austin, Atlanta, Miami, Denver, Chicago, Phoenix, Los Angeles, or New York) and hands your puppy directly to you at arrivals.'
  },
  {
    question: 'Can out-of-state buyers verify everything via live FaceTime first?',
    answer:
      'Yes! Before placing any deposit, we set up a live FaceTime call so you can watch your puppy move, see parents and coat color in natural daylight, and ask Lindsey or Eric any question.'
  }
];

const SERVICE_AREAS = [
  'Oklahoma City, OK',
  'Edmond, OK',
  'Norman, OK',
  'Moore, OK',
  'Yukon, OK',
  'Tulsa, OK',
  'Dallas-Fort Worth, TX',
  'Austin, TX',
  'Houston, TX',
  'Kansas City, MO',
  'Denver, CO',
  'Phoenix, AZ',
  'United States'
];

const DeliveryAreas: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const deliverySchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://okcfrenchies.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Flight Nanny Delivery & Pickup',
          item: 'https://okcfrenchies.com/flight-nanny-delivery'
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'OKC Pickup & In-Cabin Nationwide Flight Nanny Delivery',
      serviceType: 'In-Cabin Puppy Delivery & Oklahoma City Breeder Pickup',
      provider: {
        '@type': 'LocalBusiness',
        '@id': 'https://okcfrenchies.com/#localbusiness',
        name: 'OKC Frenchies',
        telephone: '+1-405-300-8482'
      },
      areaServed: SERVICE_AREAS,
      description:
        'Safe in-home pickup in Oklahoma City and hand-carried in-cabin Flight Nanny delivery nationwide for French Bulldog and Mini English Bulldog puppies.'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: DELIVERY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    }
  ];

  return (
    <section className="min-h-screen bg-[#F6F4EE] text-[#1C2621] py-14 font-sans">
      <SEO
        title={seoData.DeliveryAreas.title}
        description={seoData.DeliveryAreas.description}
        image="https://okcfrenchies.com/og/buyer-education.jpg?v=6"
        url="https://okcfrenchies.com/flight-nanny-delivery"
        schema={deliverySchema}
      />

      <div className="max-w-[1240px] mx-auto px-6 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-[#E3EFE8] text-[#2E5A44] font-bold text-xs px-4 py-1.5 rounded-full mb-4">
            <Plane size={14} /> Oklahoma City Nursery • Nationwide In-Cabin Travel
          </span>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#1C2621] mb-4 tracking-tight">
            Oklahoma City Pickup &amp;{' '}
            <em className="italic font-semibold text-[#D46A4E]">Flight Nanny</em> Delivery
          </h1>
          <p className="text-[#5C6B63] text-base md:text-lg leading-relaxed">
            Whether you live right here in OKC, Edmond, Norman, Tulsa, Dallas–Fort Worth, or across the country, we bring home-raised French Bulldogs and Mini English Bulldogs safely to your arms.
          </p>
        </div>

        {/* 3 Travel Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mb-4">
              <MapPin size={24} />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
              Oklahoma City Metro Pickup
            </h2>
            <p className="text-sm text-[#5C6B63] leading-relaxed mb-4">
              Meet your puppy in person or arrange local pickup across the OKC metro—serving families in Oklahoma City, Edmond, Norman, Moore, Yukon, Mustang, and Midwest City.
            </p>
            <span className="inline-block bg-[#F6F4EE] border border-[#E2DDD2] text-[#2E5A44] text-xs font-bold px-3 py-1 rounded-full">
              Same-Day OKC Meetups
            </span>
          </div>

          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#F4D37E]/50 text-[#1C2621] flex items-center justify-center mb-4">
              <Car size={24} />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
              Regional Driving Corridors
            </h2>
            <p className="text-sm text-[#5C6B63] leading-relaxed mb-4">
              Easy drive or coordinated hand-off for buyers traveling from Tulsa, Stillwater, Lawton, Dallas–Fort Worth, Austin, Houston, Wichita, Little Rock, and Kansas City.
            </p>
            <span className="inline-block bg-[#F6F4EE] border border-[#E2DDD2] text-[#2E5A44] text-xs font-bold px-3 py-1 rounded-full">
              OK, TX, KS &amp; Surrounding States
            </span>
          </div>

          <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#FADADD]/70 text-[#D46A4E] flex items-center justify-center mb-4">
              <Plane size={24} />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#1C2621] mb-2">
              Nationwide In-Cabin Flight Nanny
            </h2>
            <p className="text-sm text-[#5C6B63] leading-relaxed mb-4">
              Never cargo—your puppy rides in-cabin from OKC Will Rogers World Airport directly to Dallas, Atlanta, Miami, Chicago, Denver, Phoenix, LA, NYC, Seattle, or your nearest hub.
            </p>
            <span className="inline-block bg-[#F6F4EE] border border-[#E2DDD2] text-[#D46A4E] text-xs font-bold px-3 py-1 rounded-full">
              All 50 States • In-Cabin Only
            </span>
          </div>
        </div>

        {/* 4-Step Safe Delivery Timeline */}
        <div className="bg-white border border-[#EAE5D9] rounded-3xl p-7 sm:p-10 shadow-xs">
          <h2 className="font-display font-bold text-3xl text-[#1C2621] mb-6 text-center">
            From Live FaceTime to Homecoming Day
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01',
                icon: Video,
                title: 'Live FaceTime Meet',
                desc: 'See your puppy live in natural lighting from our OKC home before reserving.'
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Reserve & Weekly Updates',
                desc: 'Lock in your puppy with weekly photos, weight checks & raw transition progress.'
              },
              {
                step: '03',
                icon: Plane,
                title: 'Vet Exam & Flight Booking',
                desc: 'Full veterinary health clearance plus direct in-cabin nanny itinerary to your airport.'
              },
              {
                step: '04',
                icon: MapPin,
                title: 'Hand-Off & Starter Support',
                desc: 'Meet in OKC or at arrivals with starter raw feeding & Raw & Paw Co. plasma guidance.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="bg-[#F6F4EE] border border-[#EAE5D9] rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-extrabold text-[#D46A4E]">{item.step}</span>
                    <Icon size={18} className="text-[#2E5A44]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1C2621] mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5C6B63] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-center text-[#1C2621] mb-6">
            Pickup &amp; Flight Nanny FAQs
          </h2>
          {DELIVERY_FAQS.map((faq, idx) => {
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
            Ready to Schedule Your FaceTime or Flight Nanny Quote?
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
            Send us your nearest airport or city and which puppy caught your eye. We handle all flight timing and travel comfort.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="sms:+14053008482"
              className="inline-flex items-center gap-2 bg-[#D46A4E] hover:bg-[#bc583e] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
            >
              <MessageSquare size={15} /> Text 405.300.8482
            </a>
            <Link
              to="/french-bulldog-puppies-for-sale"
              className="inline-flex items-center gap-2 bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
            >
              French Bulldogs <ArrowRight size={15} />
            </Link>
            <Link
              to="/mini-english-bulldog-puppies-for-sale"
              className="inline-flex items-center gap-2 bg-white text-[#1C2621] hover:bg-[#F4D37E] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
            >
              Mini English Bulldogs <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryAreas;
