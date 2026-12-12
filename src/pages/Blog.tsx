import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  MessageSquare,
  User
} from 'lucide-react';
import SEO from '../components/SEO';
import blogData from '../data/blog.json';
import seoData from '../data/seo.json';

interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  image: string;
  date: string;
  tags: string[];
}

const toIsoDate = (raw: string): string => {
  if (!raw) return '2026-11-30';
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const mdy = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (mdy) {
    return `${mdy[3]}-${mdy[1].padStart(2, '0')}-${mdy[2].padStart(2, '0')}`;
  }
  return raw;
};

const estimateReadMinutes = (htmlContent: string): number => {
  const plainText = htmlContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = plainText ? plainText.split(' ').length : 0;
  return Math.max(2, Math.round(words / 220));
};

const renderContent = (content: string) => {
  if (!content) {
    return <p className="text-[#5C6B63] italic">No content available.</p>;
  }

  return content.split(/\n\s*\n/).map((block, idx) => (
    <div
      key={idx}
      className="mb-6 last:mb-0 leading-relaxed text-base sm:text-lg text-[#1C2621]/90 font-sans [&_h2]:font-display [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-[#1C2621] [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#2E5A44] [&_h3]:mt-6 [&_h3]:mb-2 [&_h4]:font-display [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-[#1C2621] [&_h4]:mt-5 [&_h4]:mb-2 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:mb-4 [&_a]:text-[#2E5A44] [&_a]:font-semibold [&_a]:underline [&_a:hover]:text-[#D46A4E] [&_code]:bg-[#EFECE4] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm"
      dangerouslySetInnerHTML={{ __html: block }}
    />
  ));
};

const Blog: React.FC = () => {
  const { postSlug } = useParams<{ postSlug?: string }>();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const posts = blogData as BlogPost[];

  const selectedPost = useMemo(() => {
    const requested = postSlug || searchParams.get('post');
    if (!requested) return null;
    const q = decodeURIComponent(requested).toLowerCase();
    return (
      posts.find(
        (p) => p.id.toLowerCase() === q || p.title.toLowerCase() === q
      ) || null
    );
  }, [posts, postSlug, searchParams]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filteredPosts = useMemo(
    () =>
      activeCategory === 'All'
        ? posts
        : posts.filter((p) => p.category === activeCategory),
    [posts, activeCategory]
  );

  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = filteredPosts.length > 1 ? filteredPosts.slice(1) : [];

  const relatedPosts = useMemo(() => {
    if (!selectedPost) return [];
    const others = posts.filter((p) => p.id !== selectedPost.id);
    const sameCat = others.filter((p) => p.category === selectedPost.category);
    const rest = others.filter((p) => p.category !== selectedPost.category);
    return [...sameCat, ...rest].slice(0, 3);
  }, [posts, selectedPost]);

  // Dedicated Full-Page Editorial Article View
  if (selectedPost) {
    const canonicalUrl = `https://okcfrenchies.com/french-bulldog-breeding-blog/${selectedPost.id}`;
    const absoluteImage = selectedPost.image
      ? selectedPost.image.startsWith('http')
        ? selectedPost.image
        : `https://okcfrenchies.com${selectedPost.image}`
      : 'https://okcfrenchies.com/og/blog.jpg?v=6';
    const isoDate = toIsoDate(selectedPost.date);
    const readMinutes = estimateReadMinutes(selectedPost.content);

    return (
      <article className="min-h-screen bg-[#F6F4EE] text-[#1C2621] py-10 sm:py-14 font-sans">
        <SEO
          title={`${selectedPost.title} | OKC Frenchies Journal`}
          description={selectedPost.summary || `Read ${selectedPost.title} on the OKC Frenchies Journal.`}
          image={absoluteImage}
          url={canonicalUrl}
          type="article"
          schema={[
            {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: selectedPost.title,
              image: absoluteImage,
              datePublished: isoDate,
              dateModified: isoDate,
              mainEntityOfPage: canonicalUrl,
              author: {
                '@type': 'Person',
                name: 'Lindsey Steward'
              },
              publisher: {
                '@type': 'Organization',
                name: 'OKC Frenchies',
                url: 'https://okcfrenchies.com'
              },
              description: selectedPost.summary
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://okcfrenchies.com/' },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'The Sunlit Journal',
                  item: 'https://okcfrenchies.com/french-bulldog-breeding-blog'
                },
                { '@type': 'ListItem', position: 3, name: selectedPost.title, item: canonicalUrl }
              ]
            }
          ]}
        />

        <div className="max-w-4xl mx-auto px-5 sm:px-6 space-y-8">
          {/* Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#5C6B63]">
              <Link to="/" className="hover:text-[#2E5A44]">Home</Link>
              <span>/</span>
              <Link to="/french-bulldog-breeding-blog" className="hover:text-[#2E5A44]">Journal</Link>
              <span>/</span>
              <span className="text-[#1C2621] truncate max-w-[220px] sm:max-w-xs">{selectedPost.title}</span>
            </nav>

            <Link
              to="/french-bulldog-breeding-blog"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#E3EFE8] border border-[#DCD6C8] text-[#2E5A44] font-bold text-xs px-4 py-2 rounded-full transition-colors"
            >
              <ArrowLeft size={14} /> Back to All Guides
            </Link>
          </div>

          {/* Main Article Card */}
          <div className="bg-white border border-[#EAE5D9] rounded-3xl overflow-hidden shadow-[0_12px_30px_rgba(28,38,33,0.06)]">
            {selectedPost.image && (
              <div className="w-full h-64 sm:h-[420px] bg-[#EFECE4]">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-10 md:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-[#E3EFE8] text-[#2E5A44] font-sans text-xs font-bold px-3.5 py-1 rounded-full">
                  {selectedPost.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#5C6B63]">
                  <Calendar size={13} /> {isoDate}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#5C6B63]">
                  <Clock size={13} /> {readMinutes} min read
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#2E5A44]">
                  <User size={13} /> By Lindsey Steward • OKC Frenchies
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1C2621] mb-4 leading-tight">
                {selectedPost.title}
              </h1>

              {selectedPost.summary && (
                <p className="text-base sm:text-lg text-[#5C6B63] leading-relaxed mb-7">
                  {selectedPost.summary}
                </p>
              )}

              <div className="h-px w-full bg-[#E2DDD2] mb-8" />

              <div className="max-w-none">{renderContent(selectedPost.content)}</div>

              {selectedPost.tags && selectedPost.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-[#EAE5D9] flex flex-wrap gap-2">
                  {selectedPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#F6F4EE] border border-[#E2DDD2] text-[#5C6B63] text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Conversion Banner */}
          <div className="bg-[#1C2621] text-white rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-block bg-[#F4D37E] text-[#1C2621] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                OKC Nursery • Live FaceTime &amp; Flight Nanny
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Meet Our Available French &amp; Mini English Bulldogs
              </h2>
              <p className="text-sm text-white/80 mt-1 max-w-xl">
                6-panel health-tested French Bulldogs and AKC-registered Mini English Bulldogs, raised underfoot in Oklahoma City on a raw diet + bovine plasma.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/french-bulldog-puppies-for-sale"
                className="bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs px-4 py-3 rounded-full transition-colors"
              >
                French Bulldogs →
              </Link>
              <Link
                to="/mini-english-bulldog-puppies-for-sale"
                className="bg-[#D46A4E] hover:bg-[#bc583e] text-white font-bold text-xs px-4 py-3 rounded-full transition-colors"
              >
                Mini English Bulldogs →
              </Link>
              <a
                href="sms:+14053008482"
                className="inline-flex items-center gap-1.5 bg-white text-[#1C2621] hover:bg-[#F4D37E] font-bold text-xs px-4 py-3 rounded-full transition-colors"
              >
                <MessageSquare size={14} /> Text 405.300.8482
              </a>
            </div>
          </div>

          {/* Related Guides */}
          {relatedPosts.length > 0 && (
            <section className="pt-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621] mb-6">
                Related Breeder &amp; Care Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/french-bulldog-breeding-blog/${encodeURIComponent(rel.id.toLowerCase())}`}
                    className="group bg-white border border-[#EAE5D9] rounded-3xl p-4 pb-6 shadow-xs hover:-translate-y-1 transition-all flex flex-col"
                  >
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFECE4] mb-4">
                      {rel.image ? (
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#2E5A44]/40">
                          <BookOpen size={28} />
                        </div>
                      )}
                    </div>
                    <span className="self-start bg-[#E3EFE8] text-[#2E5A44] text-[11px] font-bold px-3 py-0.5 rounded-full mb-2">
                      {rel.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#1C2621] group-hover:text-[#2E5A44] transition-colors mb-2 line-clamp-2">
                      {rel.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#2E5A44]">
                      Read Guide <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  // Index View: All Guides
  const blogSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://okcfrenchies.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: 'https://okcfrenchies.com/french-bulldog-breeding-blog'
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://okcfrenchies.com/french-bulldog-breeding-blog/${post.id}`,
        name: post.title
      }))
    }
  ];

  return (
    <section className="min-h-screen bg-[#F6F4EE] text-[#1C2621] py-14 relative">
      <SEO
        title={seoData.Blog.title}
        description={seoData.Blog.description}
        image="https://okcfrenchies.com/og/blog.jpg?v=6"
        url="https://okcfrenchies.com/french-bulldog-breeding-blog"
        schema={blogSchema}
      />

      <div className="max-w-[1340px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-4 py-1.5 rounded-full mb-4">
            <BookOpen size={14} /> OKC Frenchies Editorial &amp; Care Notes ({posts.length} Guides)
          </span>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#1C2621] mb-4">
            The Sunlit Journal
          </h1>
          <p className="font-sans text-[#5C6B63] max-w-2xl mx-auto text-base leading-relaxed">
            In-depth guides for French Bulldog &amp; Mini English Bulldog families and breeders—coat DNA genetics, pricing, raw nutrition, 6-panel health testing, heat safety, and Flight Nanny travel.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#2E5A44] text-white border-[#2E5A44] shadow-sm'
                  : 'bg-white text-[#1C2621] border-[#DCD6C8] hover:border-[#2E5A44]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Link
            to={`/french-bulldog-breeding-blog/${encodeURIComponent(featuredPost.id.toLowerCase())}`}
            className="mb-14 group bg-white border border-[#EAE5D9] rounded-3xl p-5 sm:p-8 shadow-[0_12px_30px_rgba(28,38,33,0.06)] hover:shadow-[0_18px_38px_rgba(28,38,33,0.1)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFECE4]">
              {featuredPost.image ? (
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#2E5A44]/40">
                  <BookOpen size={48} />
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center items-start">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-[#F4D37E] text-[#1C2621] font-sans text-xs font-bold px-3.5 py-1 rounded-full">
                  ✨ Featured Guide
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44]">
                  {featuredPost.category}
                </span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.12] mb-4 text-[#1C2621] group-hover:text-[#2E5A44] transition-colors">
                {featuredPost.title}
              </h2>

              <p className="font-sans text-base text-[#5C6B63] leading-relaxed mb-6 line-clamp-3">
                {featuredPost.summary}
              </p>

              <span className="inline-flex items-center gap-2 bg-[#2E5A44] group-hover:bg-[#234735] text-white font-sans text-sm font-bold px-6 py-3 rounded-full transition-colors">
                Read Full Guide <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        )}

        {/* Article Grid */}
        {gridPosts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {gridPosts.map((post) => (
              <Link
                key={post.id}
                to={`/french-bulldog-breeding-blog/${encodeURIComponent(post.id.toLowerCase())}`}
                className="group bg-white rounded-[120px_120px_26px_26px] p-3.5 pb-6 border border-[#EAE5D9] shadow-[0_10px_28px_rgba(28,38,33,0.05)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(28,38,33,0.09)] transition-all duration-300 flex flex-col text-center"
              >
                <div className="rounded-[110px_110px_18px_18px] aspect-[4/4.2] overflow-hidden bg-[#EFECE4]">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#2E5A44]/40">
                      <BookOpen size={36} />
                    </div>
                  )}
                </div>

                <div className="relative z-10 -mt-3.5 mb-2">
                  <span className="inline-block bg-[#E3EFE8] text-[#2E5A44] font-sans text-xs font-bold px-3.5 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                <div className="px-3 flex flex-col flex-grow">
                  <h3 className="font-display font-bold text-2xl mb-2.5 leading-snug text-[#1C2621] group-hover:text-[#2E5A44] transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-sans text-sm text-[#5C6B63] leading-relaxed line-clamp-3 mb-5">
                    {post.summary}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#F0ECE1] flex items-center justify-between text-xs font-bold text-[#2E5A44]">
                    <span className="text-[#5C6B63] font-normal flex items-center gap-1.5">
                      <Calendar size={12} /> {toIsoDate(post.date)}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
