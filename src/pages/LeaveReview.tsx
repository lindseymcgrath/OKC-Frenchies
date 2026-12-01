import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  Plane,
  ShieldCheck,
  Star
} from 'lucide-react';
import SEO from '../components/SEO';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import seoData from '../data/seo.json';

const MENTION_PROMPTS = [
  {
    icon: Heart,
    title: 'Your Puppy’s Breed & Coat',
    body: 'Mention whether your baby is a French Bulldog (Fluffy, Floodle, Big Rope) or a Mini English Bulldog (Lilac Tri, Chocolate Tri Merle).'
  },
  {
    icon: Plane,
    title: 'FaceTime, Pickup or Flight Nanny',
    body: 'Share how your live FaceTime meet-and-greet, Oklahoma City pickup, or in-cabin Flight Nanny delivery went.'
  },
  {
    icon: ShieldCheck,
    title: 'Health, Raw Diet & Temperament',
    body: 'Let future families know how healthy, playful, or snuggly your pup is after starting on raw food & Raw & Paw Co. plasma.'
  }
];

const LeaveReview: React.FC = () => {
  const okcState = useGoogleReviews('okc-frenchies');
  const rawPawState = useGoogleReviews('raw-and-paw');
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = 'https://okcfrenchies.com/leave-a-review';

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const hasLiveOkcReviews = okcState.live && okcState.totalReviews > 0;

  const reviewsSchema: Record<string, any>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://okcfrenchies.com/' },
        { '@type': 'ListItem', position: 2, name: 'Reviews', item: 'https://okcfrenchies.com/reviews' }
      ]
    }
  ];

  if (hasLiveOkcReviews) {
    reviewsSchema.push({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://okcfrenchies.com/#localbusiness',
      name: okcState.businessName || 'OKC Frenchies',
      url: 'https://okcfrenchies.com',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: okcState.rating.toFixed(1),
        reviewCount: okcState.totalReviews,
        bestRating: 5,
        worstRating: 1
      }
    });
  }

  return (
    <section className="min-h-screen bg-[#F6F4EE] text-[#1C2621] py-14 font-sans">
      <SEO
        title={seoData.Reviews.title}
        description={seoData.Reviews.description}
        image="https://okcfrenchies.com/og/home.jpg?v=6"
        url="https://okcfrenchies.com/reviews"
        schema={reviewsSchema}
      />

      <div className="max-w-5xl mx-auto px-6 space-y-12">
        {/* Hero */}
        <div className="bg-white border border-[#EAE5D9] rounded-3xl p-8 sm:p-12 text-center shadow-[0_12px_30px_rgba(28,38,33,0.06)]">
          <span className="inline-flex items-center gap-1.5 bg-[#E3EFE8] text-[#2E5A44] font-bold text-xs px-4 py-1.5 rounded-full mb-4">
            <Star size={14} fill="currentColor" strokeWidth={0} /> OKC Frenchies Family Reviews
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#1C2621] mb-4">
            Share Your OKC Frenchies Puppy Story
          </h1>
          <p className="text-[#5C6B63] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-7">
            Every honest Google review from our French Bulldog, Mini English Bulldog, and stud families helps future pet parents find a trusted, health-tested Oklahoma City breeder.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={okcState.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-sm transition-colors"
            >
              Write a Google Review Now <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 bg-[#F6F4EE] hover:bg-[#EFECE4] border border-[#DCD6C8] text-[#1C2621] font-bold text-sm px-6 py-3.5 rounded-full transition-colors cursor-pointer"
            >
              {copiedLink ? <Check size={16} className="text-[#2E5A44]" /> : <Copy size={16} />}
              {copiedLink ? 'Copied Review Link!' : 'Copy Review Link'}
            </button>
          </div>
          <p className="text-xs text-[#5C6B63] mt-4">
            Share link: <code className="bg-[#F6F4EE] px-2 py-0.5 rounded">{shareUrl}</code>
          </p>
        </div>

        {/* Optional Helpful Mention Ideas */}
        <div className="space-y-5">
          <div className="text-center">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621]">
              Not Sure What to Write? Helpful Ideas
            </h2>
            <p className="text-sm text-[#5C6B63] mt-1">
              Just share your real experience—here are three details future families love reading about:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MENTION_PROMPTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#EAE5D9] rounded-3xl p-6 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E3EFE8] text-[#2E5A44] flex items-center justify-center mb-3">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1C2621] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C6B63] leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live OKC Reviews (when active) + Raw & Paw Community Proof */}
        <div className="space-y-6">
          {hasLiveOkcReviews ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621]">
                  Verified OKC Frenchies Google Reviews ({okcState.rating.toFixed(1)} ★ •{' '}
                  {okcState.totalReviews})
                </h2>
                <a
                  href={okcState.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#2E5A44] underline"
                >
                  View All on Google Maps →
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {okcState.reviews.slice(0, 6).map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-white border border-[#EAE5D9] rounded-3xl p-6 shadow-xs space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[#D97706]">
                        {Array.from({ length: Math.round(rev.rating || 5) }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                      <span className="text-xs text-[#5C6B63]">{rev.relativeTime}</span>
                    </div>
                    <p className="text-sm text-[#1C2621] leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                    <p className="text-xs font-extrabold text-[#2E5A44]">— {rev.authorName}</p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621]">
                    Raw &amp; Paw Co. Community Reviews ({rawPawState.rating.toFixed(1)} ★)
                  </h2>
                  <p className="text-sm text-[#5C6B63]">
                    Verified reviews from our sister raw-nutrition brand in Oklahoma City while OKC Frenchies builds its first puppy family reviews.
                  </p>
                </div>
                <a
                  href={rawPawState.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#2E5A44] underline"
                >
                  Raw &amp; Paw Co. on Google →
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {rawPawState.reviews.slice(0, 3).map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-white border border-[#EAE5D9] rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 text-[#D97706] mb-3">
                        {Array.from({ length: Math.round(rev.rating || 5) }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                      <p className="text-sm text-[#1C2621] leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                    </div>
                    <p className="text-xs font-extrabold text-[#2E5A44]">— {rev.authorName}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="bg-[#EFECE4] border border-[#DCD6C8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-[#1C2621]">
              Looking for an Available French or Mini English Bulldog?
            </h2>
            <p className="text-sm text-[#5C6B63] mt-1">
              Browse available puppies raised underfoot in Oklahoma City.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/french-bulldog-puppies-for-sale"
              className="inline-flex items-center gap-1.5 bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
            >
              French Bulldogs <ArrowRight size={14} />
            </Link>
            <Link
              to="/mini-english-bulldog-puppies-for-sale"
              className="inline-flex items-center gap-1.5 bg-[#D46A4E] hover:bg-[#bc583e] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
            >
              Mini English Bulldogs <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeaveReview;
