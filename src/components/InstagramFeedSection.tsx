import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Play, Layers, ArrowUpRight, X, Heart, MessageCircle, Video } from 'lucide-react';

interface BeholdPost {
  id: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM' | string;
  mediaUrl: string;
  thumbnailUrl?: string;
  likeCount?: number;
  commentsCount?: number;
  sizes?: {
    small?: { mediaUrl?: string };
    medium?: { mediaUrl?: string };
    large?: { mediaUrl?: string };
  };
  permalink: string;
  caption?: string;
  prunedCaption?: string;
  timestamp?: string;
}

interface StoryHighlight {
  label: string;
  image: string;
  to?: string;
  href?: string;
  alt: string;
}

interface FallbackTile {
  id: string;
  image: string;
  caption: string;
  tag: string;
  permalink: string;
}

interface InstagramFeedSectionProps {
  standalone?: boolean;
}

const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    label: "Poppi's Litter",
    image: '/images/puppies/poppi-litter.webp',
    to: '/mini-english-bulldog-puppies-for-sale',
    alt: "Poppi's Mini English Bulldog litter at OKC Frenchies"
  },
  {
    label: 'Frenchies',
    image: '/images/puppies/alice-1.webp',
    to: '/french-bulldog-puppies-for-sale',
    alt: 'Available French Bulldog puppies at OKC Frenchies'
  },
  {
    label: 'Proven Studs',
    image: '/images/studs/ghost.webp',
    to: '/french-bulldog-stud-service',
    alt: 'Proven OKC Frenchies stud lineup'
  },
  {
    label: 'Raw & Plasma',
    image: '/images/puppies/biscotti-2.webp',
    to: '/french-bulldog-breeding-protocol',
    alt: 'Raw feeding and bovine plasma nutrition protocol'
  },
  {
    label: 'Flight Nanny',
    image: '/images/puppies/shuffin.webp',
    to: '/flight-nanny-delivery',
    alt: 'In-cabin Flight Nanny nationwide puppy delivery'
  },
  {
    label: 'Daily Stories',
    image: '/images/puppies/phatty-patty.webp',
    href: 'https://www.instagram.com/okcfrenchies/',
    alt: 'Daily nursery stories on Instagram @okcfrenchies'
  }
];

const FALLBACK_TILES: FallbackTile[] = [
  {
    id: 'fallback-1',
    image: '/images/puppies/poppi-litter.webp',
    tag: 'Mini English Litter',
    caption: 'Momma Poppi × Cafecito litter updates — Chocolate Tri & Lilac Tri wrinkly babies raised indoors in OKC.',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  },
  {
    id: 'fallback-2',
    image: '/images/puppies/phatty-patty.webp',
    tag: 'Phatty Patty',
    caption: 'Chocolate Tri Merle Mini English girl soaked in sunshine and raw + bovine plasma nutrition.',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  },
  {
    id: 'fallback-3',
    image: '/images/puppies/brulee-2.webp',
    tag: 'Brulee',
    caption: 'Sweet Lilac Tri Mini English girl living her best couch-potato life in our Oklahoma City nursery.',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  },
  {
    id: 'fallback-4',
    image: '/images/puppies/alice-1.webp',
    tag: 'Alice • Twin',
    caption: 'Pocket-sized Lilac & Tan Big Rope Frenchie carrying Pink & Fluffy — watch her daily clips on IG!',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  },
  {
    id: 'fallback-5',
    image: '/images/puppies/bean-1.webp',
    tag: 'Bean',
    caption: 'Lilac Tri Mini English boy showing off those heavy paws and calm cuddle-bug temperament.',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  },
  {
    id: 'fallback-6',
    image: '/images/puppies/brew-1.webp',
    tag: 'Found Home ❤️',
    caption: 'Sweet Lilac Tri Merle boy Brew — catch go-home updates and new litter previews on @okcfrenchies.',
    permalink: 'https://www.instagram.com/okcfrenchies/'
  }
];

const DEFAULT_BEHOLD_FEED_URL = 'https://feeds.behold.so/zTekjchBMLGyMBoCRKKy';

const getBeholdFeedUrl = (): string => {
  const fullUrl = (import.meta.env.VITE_BEHOLD_FEED_URL || '').trim();
  if (fullUrl) return fullUrl;
  const feedId = (import.meta.env.VITE_BEHOLD_FEED_ID || '').trim();
  if (feedId) return `https://feeds.behold.so/${feedId}`;
  return DEFAULT_BEHOLD_FEED_URL;
};

const formatDateShort = (iso?: string): string => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const InstagramFeedSection: React.FC<InstagramFeedSectionProps> = ({ standalone = false }) => {
  const [livePosts, setLivePosts] = useState<BeholdPost[]>([]);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [selectedPost, setSelectedPost] = useState<BeholdPost | null>(null);

  useEffect(() => {
    const feedUrl = getBeholdFeedUrl();
    if (!feedUrl) return;

    let cancelled = false;

    const loadFeed = async () => {
      try {
        const res = await fetch(feedUrl);
        if (!res.ok) return;
        const data = await res.json();
        const rawList: BeholdPost[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.posts)
          ? data.posts
          : [];

        const maxPosts = standalone ? 12 : 6;
        const valid = rawList
          .filter((item) => item && (item.mediaUrl || item.thumbnailUrl))
          .slice(0, maxPosts);

        if (!cancelled && valid.length > 0) {
          setLivePosts(valid);
          setIsLive(true);
          if (typeof data?.followersCount === 'number' && data.followersCount > 0) {
            setFollowersCount(data.followersCount);
          }
        }
      } catch {
        // Keep curated nursery highlight fallback when Behold isn't connected or fails
      }
    };

    loadFeed();
    return () => {
      cancelled = true;
    };
  }, [standalone]);

  const gridClass = standalone
    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
    : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4';

  return (
    <section
      id="instagram-nursery"
      className={
        standalone
          ? 'py-14 min-h-screen bg-[#F6F4EE] text-[#1C2621]'
          : 'py-20 bg-[#F6F4EE] border-t border-[#EAE5D9] text-[#1C2621]'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-[#DCD6C8] px-3.5 py-1.5 rounded-full shadow-xs mb-3">
              <Instagram size={15} className="text-[#D46A4E]" />
              <span className="font-sans text-xs font-extrabold tracking-wide text-[#1C2621]">
                Instagram • @okcfrenchies
              </span>
              {isLive && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E3EFE8] text-[#2E5A44] text-[10px] font-bold">
                  ● Live Feed Sync{followersCount ? ` • ${followersCount.toLocaleString()} followers` : ''}
                </span>
              )}
            </div>
            {standalone ? (
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#1C2621]">
                Daily Life in Our Oklahoma City Nursery
              </h1>
            ) : (
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C2621]">
                Daily Life in Our Oklahoma City Nursery
              </h2>
            )}
            <p className="font-sans text-sm sm:text-base text-[#5C6B63] mt-2 max-w-2xl leading-relaxed">
              Watch daily puppy Reels, raw + bovine plasma feedings, and real-time nursery stories straight from our home to yours.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="https://www.instagram.com/okcfrenchies/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-bold text-xs sm:text-sm shadow-sm transition-colors"
            >
              <Instagram size={16} />
              Follow @okcfrenchies
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Instagram Story Highlights Ring Bar */}
        <div className="mb-10 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex items-center justify-start sm:justify-between gap-5 min-w-max sm:min-w-0 bg-white border border-[#EAE5D9] rounded-3xl px-6 py-5 shadow-xs">
            {STORY_HIGHLIGHTS.map((highlight) => {
              const inner = (
                <>
                  <div className="p-[3px] rounded-full bg-gradient-to-tr from-[#F4D37E] via-[#D46A4E] to-[#B84A39] group-hover:scale-105 transition-transform duration-300 shadow-xs">
                    <div className="p-[2px] rounded-full bg-white">
                      <img
                        src={highlight.image}
                        alt={highlight.alt}
                        loading="lazy"
                        className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <span className="mt-2 font-sans text-xs font-bold text-[#1C2621] group-hover:text-[#2E5A44] transition-colors whitespace-nowrap">
                    {highlight.label}
                  </span>
                </>
              );

              return highlight.href ? (
                <a
                  key={highlight.label}
                  href={highlight.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center text-center shrink-0"
                >
                  {inner}
                </a>
              ) : (
                <Link
                  key={highlight.label}
                  to={highlight.to || '/'}
                  className="group flex flex-col items-center text-center shrink-0"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Nursery Grid: Live Behold Feed OR Curated Fallback Tiles */}
        {isLive && livePosts.length > 0 ? (
          <div className={gridClass}>
            {livePosts.map((post) => {
              const thumb = standalone
                ? post.sizes?.large?.mediaUrl ||
                  post.sizes?.medium?.mediaUrl ||
                  post.thumbnailUrl ||
                  post.mediaUrl
                : post.sizes?.medium?.mediaUrl ||
                  post.sizes?.large?.mediaUrl ||
                  post.thumbnailUrl ||
                  post.mediaUrl;
              const isVideo = post.mediaType === 'VIDEO';
              const isCarousel = post.mediaType === 'CAROUSEL_ALBUM';
              const shortCaption = post.prunedCaption || post.caption || 'OKC Frenchies Nursery Update';

              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFECE4] border border-[#EAE5D9] shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300 text-left cursor-pointer"
                >
                  <img
                    src={thumb}
                    alt={shortCaption.slice(0, 110)}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Media Type Pill */}
                  {isVideo && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-[#1C2621]/80 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs">
                      <Play size={10} className="fill-white" /> Reel
                    </span>
                  )}
                  {isCarousel && (
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-7 h-7 bg-[#1C2621]/80 text-white rounded-full backdrop-blur-xs">
                      <Layers size={12} />
                    </span>
                  )}

                  {/* Bottom Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1C2621]/95 via-[#1C2621]/60 to-transparent opacity-95 group-hover:opacity-100 transition-opacity">
                    <p
                      className={`font-sans text-white/95 leading-snug ${
                        standalone ? 'text-xs sm:text-[13px] line-clamp-3' : 'text-[11px] line-clamp-2'
                      }`}
                    >
                      {shortCaption}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-2">
                      {post.timestamp ? (
                        <span className="font-sans text-[10px] text-[#F4D37E] font-bold">
                          {formatDateShort(post.timestamp)}
                        </span>
                      ) : (
                        <span />
                      )}
                      {standalone &&
                        (typeof post.likeCount === 'number' || typeof post.commentsCount === 'number') && (
                          <div className="flex items-center gap-2.5 text-[10px] font-bold text-white/85">
                            {typeof post.likeCount === 'number' && post.likeCount > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <Heart size={10} /> {post.likeCount}
                              </span>
                            )}
                            {typeof post.commentsCount === 'number' && post.commentsCount > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <MessageCircle size={10} /> {post.commentsCount}
                              </span>
                            )}
                          </div>
                        )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className={gridClass}>
            {FALLBACK_TILES.map((tile) => (
              <a
                key={tile.id}
                href={tile.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFECE4] border border-[#EAE5D9] shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300 block"
              >
                <img
                  src={tile.image}
                  alt={tile.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-white/90 text-[#1C2621] font-sans font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                  {tile.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1C2621]/90 via-[#1C2621]/55 to-transparent">
                  <p
                    className={`font-sans text-white/95 leading-snug ${
                      standalone ? 'text-xs sm:text-[13px] line-clamp-3' : 'text-[11px] line-clamp-2'
                    }`}
                  >
                    {tile.caption}
                  </p>
                  <span className="inline-flex items-center gap-1 font-sans text-[10px] text-[#F4D37E] font-bold mt-1.5">
                    @okcfrenchies <ArrowUpRight size={10} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Standalone Page Bottom CTA Banner */}
        {standalone && (
          <div className="mt-14 bg-[#1C2621] text-[#F6F4EE] rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#2E5A44]/40 shadow-md">
            <div>
              <span className="inline-block bg-[#F4D37E] text-[#1C2621] font-sans font-extrabold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                🏡 Meet Your Favorite Puppy Live
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Ready to see any puppy from our feed on live FaceTime?
              </h2>
              <p className="font-sans text-sm text-[#DCE5DF] mt-2 max-w-2xl leading-relaxed">
                Explore currently available French Bulldogs and Mini English Bulldogs—or text Lindsey or Eric at 405.300.8482 for real-time nursery video calls.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/mini-english-bulldog-puppies-for-sale"
                className="px-5 py-3 rounded-full bg-[#F4D37E] hover:bg-[#e5c267] text-[#1C2621] font-sans font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                Mini English Puppies
              </Link>
              <Link
                to="/french-bulldog-puppies-for-sale"
                className="px-5 py-3 rounded-full bg-white hover:bg-[#E3EFE8] text-[#1C2621] font-sans font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                French Bulldogs
              </Link>
              <Link
                to="/puppy-inquiry-form"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                <Video size={14} /> Book FaceTime
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Live Instagram Post Lightbox Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-[#1C2621]/80 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#F6F4EE] border border-[#DCD6C8] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close Instagram post"
              className="absolute top-3 right-3 z-20 p-2 bg-white/95 hover:bg-white text-[#1C2621] rounded-full shadow-md cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="md:col-span-7 bg-[#1C2621] flex items-center justify-center max-h-[70vh]">
              {selectedPost.mediaType === 'VIDEO' ? (
                <video
                  src={selectedPost.mediaUrl}
                  poster={selectedPost.sizes?.large?.mediaUrl || selectedPost.thumbnailUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full max-h-[70vh] object-contain"
                />
              ) : (
                <img
                  src={
                    selectedPost.sizes?.large?.mediaUrl ||
                    selectedPost.mediaUrl ||
                    selectedPost.thumbnailUrl
                  }
                  alt={selectedPost.prunedCaption || selectedPost.caption || 'Instagram post'}
                  className="w-full h-full max-h-[70vh] object-contain"
                />
              )}
            </div>

            <div className="md:col-span-5 p-6 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-3 py-1 rounded-full">
                    <Instagram size={13} /> @okcfrenchies
                  </span>
                  {selectedPost.timestamp && (
                    <span className="font-sans text-xs text-[#5C6B63] font-semibold">
                      {formatDateShort(selectedPost.timestamp)}
                    </span>
                  )}
                </div>
                <p className="font-sans text-sm text-[#1C2621] leading-relaxed whitespace-pre-line max-h-60 overflow-y-auto pr-1">
                  {selectedPost.caption || selectedPost.prunedCaption || 'Daily update from OKC Frenchies Nursery.'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAE5D9] space-y-2.5">
                <a
                  href={selectedPost.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  View on Instagram <ArrowUpRight size={15} />
                </a>
                <Link
                  to="/puppy-inquiry-form"
                  onClick={() => setSelectedPost(null)}
                  className="w-full py-2.5 px-5 rounded-full bg-[#F6F4EE] hover:bg-[#E3EFE8] text-[#1C2621] font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  Ask About a Puppy →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default InstagramFeedSection;
