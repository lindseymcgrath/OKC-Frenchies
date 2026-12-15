import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  ShieldCheck,
  Dna,
  X,
  Loader2,
  Play,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  AlertTriangle,
  RefreshCw,
  FileText,
  Share2
} from 'lucide-react';
import SEO from './SEO';
import studsData from '../data/studs.json';
import puppiesData from '../data/puppies.json';
import { buildDogProductSchema } from '../utils/productSchema';

const getString = (val: any): string => {
  if (val === null || val === undefined) return '';
  return String(val).trim();
};

const renderDescription = (text: string) => {
  if (!text) return <p className="text-[#5C6B63] italic">Contact us for full details and temperament notes.</p>;
  return text.split(/\n+/).map((paragraph, index) => (
    <p key={index} className="mb-4 last:mb-0 font-sans text-[#5C6B63] text-sm leading-relaxed">
      {paragraph}
    </p>
  ));
};

interface MediaItem {
  type: 'image' | 'video';
  url: string;
}

interface Badge {
  label: string;
  color: string;
}

interface DogData {
  id: string;
  name: string;
  breed: string;
  gender: string;
  dna: string;
  dna_technical: string;
  description: string;
  altText: string;
  image: string;
  price: string;
  type: string;
  status: string;
  badges: Badge[];
  media: MediaItem[];
  pedigreeLink: string;
}

interface GalleryProps {
  filterType: 'Puppy' | 'Stud';
  title: string;
  subtitle: string;
  sheetName: string;
  initialBreed?: string;
}

const isAvailablePuppyStatus = (status?: string): boolean => {
  if (!status) return true;
  const s = status.toLowerCase();
  return s === 'available' || s === 'pending';
};

const getDogSortRank = (status?: string): number => {
  if (!status) return 0;
  const s = status.toLowerCase();
  if (s === 'available' || s === 'stud' || s === 'pending') return 0;
  if (s.includes('keeper') || s.includes('retained') || s.includes('co-own')) return 1;
  return 2;
};

const getGardenPill = (dog: DogData): string => {
  if (dog.type === 'Stud') return '🧬 Proven Producer';
  const statusLower = (dog.status || '').toLowerCase();
  if (statusLower === 'sold') return '❤️ SOLD • Found Home';
  if (statusLower.includes('keeper')) return '👑 Keeper • Retained';
  if (statusLower.includes('retained') || statusLower.includes('co-own')) return '🤝 Retained / Co-Own';
  if (statusLower === 'pending') return '⏳ Pending / Reserved';
  const nameLower = dog.name.toLowerCase();
  if (nameLower === 'phatty patty') return '✨ Chocolate Tri Merle Girl';
  if (nameLower === 'jellyroll') return '🤝 Retained / Co-Own';
  if (nameLower === 'alice') return '✨ Super Tiny Pocket Princess';
  if (nameLower === 'arya') return '✨ Compact Wrinkle Queen';
  if (nameLower === 'brew') return '✨ Sleepy Sweetheart • Merle';
  if (nameLower === 'bean') return '✨ Lilac Tri Cuddle Bug';
  if (nameLower === 'biscotti') return '✨ Sweet Chocolate Tri';
  if (nameLower === 'brulee') return '✨ Last Available Mini English • Lilac Tri';
  if (nameLower === 'alex') return '✨ Visual Fluffy Gentleman';
  if (nameLower === 'shuffin') return '✨ One-of-a-Kind Floodle';

  const dna = (dog.dna || '').toLowerCase();
  if (dna.includes('floodle')) return '✨ Rare Floodle';
  if (dna.includes('big rope')) return '✨ Big Rope • Rare Carries';
  if (dna.includes('merle')) return '✨ Rare Merle Coat';
  if (dna.includes('fluffy')) return '✨ Fluffy Coat';
  return `✨ Available ${dog.gender || 'Puppy'}`;
};

const Gallery: React.FC<GalleryProps> = ({ filterType, title, subtitle, sheetName, initialBreed }) => {
  const navigate = useNavigate();
  const { dogSlug } = useParams<{ dogSlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [dogs, setDogs] = useState<DogData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDog, setSelectedDog] = useState<DogData | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [activeBreedFilter, setActiveBreedFilter] = useState<string>(() => {
    if (initialBreed) return initialBreed;
    const bParam = (searchParams.get('breed') || '').toLowerCase();
    if (bParam.includes('mini') || bParam.includes('english')) return 'Mini English Bulldog';
    if (bParam.includes('french')) return 'French Bulldog';
    return 'All';
  });
  const [copiedBreedLink, setCopiedBreedLink] = useState<string>('');
  const [cardPhotoIndex, setCardPhotoIndex] = useState<Record<string, number>>({});
  const [copiedDogLink, setCopiedDogLink] = useState<boolean>(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<{ url: string; caption: string } | null>(null);

  useEffect(() => {
    if (initialBreed) {
      setActiveBreedFilter(initialBreed);
      return;
    }
    const bParam = (searchParams.get('breed') || '').toLowerCase();
    if (bParam.includes('mini') || bParam.includes('english')) {
      setActiveBreedFilter('Mini English Bulldog');
    } else if (bParam.includes('french')) {
      setActiveBreedFilter('French Bulldog');
    }
  }, [initialBreed, searchParams]);

  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [modalImageError, setModalImageError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (selectedDog) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedDog]);

  useEffect(() => {
    setModalImageError(false);
  }, [activeMediaIndex]);

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const handleRefreshImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRefreshKey((prev) => prev + 1);
    setModalImageError(false);
  };

  const openModal = (dog: DogData, initialIdx = 0, updateUrl = true) => {
    setActiveMediaIndex(initialIdx);
    setModalImageError(false);
    setRefreshKey(0);
    setCopiedDogLink(false);
    setSelectedDog(dog);
    if (updateUrl) {
      const slug = dog.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const newParams = new URLSearchParams(searchParams);
      newParams.set('dog', slug);
      setSearchParams(newParams);
    }
  };

  const closeModal = () => {
    setSelectedDog(null);
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('dog');
    if (dogSlug) {
      navigate(filterType === 'Stud' ? '/french-bulldog-stud-service' : '/french-bulldog-puppies-for-sale', { replace: true });
    } else {
      setSearchParams(newParams, { replace: true });
    }
  };

  useEffect(() => {
    const rawTarget = dogSlug || searchParams.get('dog');
    if (dogs.length > 0 && rawTarget) {
      const dogName = rawTarget.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const foundDog = dogs.find(
        (d) =>
          d.name.toLowerCase() === rawTarget.toLowerCase() ||
          d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === dogName ||
          d.id.toLowerCase() === rawTarget.toLowerCase()
      );
      if (foundDog && (!selectedDog || selectedDog.id !== foundDog.id)) {
        openModal(foundDog, 0, false);
      }
    } else if (!rawTarget && selectedDog) {
      setSelectedDog(null);
    }
  }, [dogs, searchParams, dogSlug]);

  const handleInquiry = () => {
    if (!selectedDog) return;
    const interestType = selectedDog.type === 'Stud' ? 'Stud Service' : 'Puppy Acquisition';
    navigate(`/inquiry?dog=${encodeURIComponent(selectedDog.name)}&interest=${encodeURIComponent(interestType)}`);
  };

  useEffect(() => {
    const analyzeDNA = (dna: string): Badge[] => {
      if (!dna) return [];
      const cleanDna = getString(dna);
      const badges: Badge[] = [];

      if (/\bA\/A\b/i.test(cleanDna)) {
        badges.push({
          label: 'FULL PINK',
          color: 'bg-[#FADADD] text-[#8B263E] border-[#F3B8C5]'
        });
      } else if (/\b(n\/A|A\/n)\b/i.test(cleanDna)) {
        badges.push({
          label: 'PINK CARRIER',
          color: 'bg-[#FCE7F3] text-[#9D174D] border-[#F9A8D4]'
        });
      }

      const hasFurnishings = /\b(n\/F|F\/F|F\/n)\b/i.test(cleanDna);
      const isVisualFluffy = /\b(l1\/l4|l4\/l1|l1\/l1|l4\/l4|l\/l)\b/i.test(cleanDna);
      const isFluffyCarrier = /\b(L\/l1|L\/l4|n\/l1|n\/l4|L\/l|n\/l)\b/i.test(cleanDna);

      if (hasFurnishings) {
        if (isVisualFluffy) {
          badges.push({
            label: 'FLOODLE',
            color: 'bg-[#F4D37E] text-[#1C2621] border-[#E5BE5C]'
          });
        } else if (isFluffyCarrier) {
          badges.push({
            label: 'FLOODLE PRODUCER',
            color: 'bg-[#E3EFE8] text-[#2E5A44] border-[#C5DFD0]'
          });
        }
      }

      if (/\beA\/eA\b/.test(cleanDna)) {
        badges.push({
          label: 'VISUAL eA',
          color: 'bg-[#E3EFE8] text-[#2E5A44] border-[#C5DFD0]'
        });
      }

      return badges;
    };

    const loadDogs = () => {
      try {
        setLoading(true);
        setError(null);

        const rawData = sheetName === 'Studs' ? studsData : puppiesData;

        const mappedDogs = rawData
          .map((d: any) => ({
            ...d,
            badges: analyzeDNA(d.dna_technical || d.dna)
          }))
          .filter((dog: DogData) => {
            if (filterType === 'Stud') return dog.type === 'Stud';
            return dog.type !== 'Stud';
          });

        setDogs(mappedDogs);
        setLoading(false);
      } catch (err: any) {
        setError(`Local Data Error: ${err.message}`);
        setLoading(false);
      }
    };

    loadDogs();
  }, [filterType, sheetName]);

  const handleNextMedia = () => {
    if (!selectedDog || selectedDog.media.length === 0) return;
    setActiveMediaIndex((prev) => (prev + 1) % selectedDog.media.length);
  };

  const handlePrevMedia = () => {
    if (!selectedDog || selectedDog.media.length === 0) return;
    setActiveMediaIndex((prev) => (prev - 1 + selectedDog.media.length) % selectedDog.media.length);
  };

  const currentMedia =
    selectedDog && selectedDog.media && selectedDog.media[activeMediaIndex]
      ? selectedDog.media[activeMediaIndex]
      : null;

  const visibleDogs =
    filterType === 'Puppy' ? dogs.filter((d) => isAvailablePuppyStatus(d.status)) : dogs;

  return (
    <section className="py-14 bg-[#F6F4EE] text-[#1C2621] relative min-h-screen">
      <div className="max-w-[1340px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10 border-b border-[#E2DDD2] pb-8">
          <div>
            <span className="inline-block bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-3.5 py-1.5 rounded-full mb-3">
              🌿 {subtitle}
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-[#1C2621]">{title}</h1>
          </div>

          {!loading && !error && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveBreedFilter('All')}
                className={`px-5 py-2.5 text-sm font-bold border rounded-full transition-all cursor-pointer ${
                  activeBreedFilter === 'All'
                    ? 'bg-[#2E5A44] text-white border-[#2E5A44]'
                    : 'bg-white text-[#1C2621] border-[#DCD6C8] hover:border-[#2E5A44]'
                }`}
              >
                All ({visibleDogs.length})
              </button>
              {Array.from(new Set(visibleDogs.map((d) => d.breed || 'French Bulldog'))).map((breed) => (
                <button
                  key={breed}
                  onClick={() => setActiveBreedFilter(breed)}
                  className={`px-5 py-2.5 text-sm font-bold border rounded-full transition-all cursor-pointer ${
                    activeBreedFilter === breed
                      ? 'bg-[#2E5A44] text-white border-[#2E5A44]'
                      : 'bg-white text-[#1C2621] border-[#DCD6C8] hover:border-[#2E5A44]'
                  }`}
                >
                  {breed}s
                </button>
              ))}
              {filterType === 'Puppy' && activeBreedFilter !== 'All' && (
                <button
                  type="button"
                  onClick={() => {
                    const shareUrl =
                      activeBreedFilter === 'Mini English Bulldog'
                        ? 'https://okcfrenchies.com/mini-english-bulldogs'
                        : 'https://okcfrenchies.com/frenchies';
                    navigator.clipboard.writeText(shareUrl);
                    setCopiedBreedLink(activeBreedFilter);
                    setTimeout(() => setCopiedBreedLink(''), 2200);
                  }}
                  className="px-4 py-2.5 text-xs font-extrabold border border-[#2E5A44]/40 bg-[#E3EFE8] text-[#2E5A44] rounded-full transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Share2 size={13} />
                  {copiedBreedLink === activeBreedFilter
                    ? '✓ Direct Breed Link Copied!'
                    : `Copy Direct ${activeBreedFilter === 'Mini English Bulldog' ? 'Mini English' : 'Frenchies'} Link`}
                </button>
              )}
            </div>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-[#2E5A44] mb-4" size={44} />
            <p className="font-sans text-[#5C6B63] text-sm font-bold uppercase tracking-wider">
              Loading Nursery...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-16 border border-red-300 bg-red-50 rounded-3xl p-8">
            <AlertTriangle className="text-red-500 mb-4" size={44} />
            <h3 className="text-red-700 font-display text-xl mb-2">Error Loading Gallery</h3>
            <p className="text-red-600 font-mono text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-16">
            {/* AVAILABLE DOGS BY BREED */}
            {Array.from(new Set(visibleDogs.map((d) => d.breed || 'French Bulldog')))
              .filter((breed) => activeBreedFilter === 'All' || activeBreedFilter === breed)
              .map((breed) => {
                const dogsForBreed = visibleDogs
                  .filter((d) => (d.breed || 'French Bulldog') === breed)
                  .sort((a, b) => getDogSortRank(a.status) - getDogSortRank(b.status));

                if (dogsForBreed.length === 0) return null;

                return (
                  <div key={breed}>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621] mb-7 flex items-center gap-4">
                      <span>
                        {filterType === 'Stud' ? `${breed} Studs` : `${breed} Puppies`}
                      </span>
                      <div className="h-px bg-[#E2DDD2] flex-grow"></div>
                    </h2>

                    {breed === 'Mini English Bulldog' && filterType === 'Puppy' && (
                      <div className="mb-8 bg-white rounded-3xl p-4 sm:p-6 border border-[#EAE5D9] shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                        <div className="lg:col-span-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                url: '/images/puppies/poppi.webp',
                                caption: 'Dam: Momma Poppi — Mini English Bulldog Dam at OKC Frenchies',
                              })
                            }
                            title="Tap to view larger photo of Dam Poppi"
                            className="group relative rounded-2xl overflow-hidden aspect-[4/4.3] bg-[#EFECE4] border border-[#EAE5D9] block cursor-zoom-in text-left"
                          >
                            <img
                              src="/images/puppies/poppi.webp"
                              alt="Poppi - Mini English Bulldog Dam at OKC Frenchies"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1C2621]/85 text-[#F6F4EE] font-sans font-bold text-[10px] px-2.5 py-0.5 rounded-full">
                              Dam: Poppi
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                url: '/images/puppies/cafecito.webp',
                                caption: 'Sire: Cafecito by @bulldogcartelsd — Mini English Bulldog Sire',
                              })
                            }
                            title="Tap to view larger photo of Sire Cafecito"
                            className="group relative rounded-2xl overflow-hidden aspect-[4/4.3] bg-[#EFECE4] border border-[#EAE5D9] block cursor-zoom-in text-left"
                          >
                            <img
                              src="/images/puppies/cafecito.webp"
                              alt="Sire Cafecito by @bulldogcartelsd - Mini English Bulldog Sire"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#3B2B23]/95 group-hover:bg-[#2E5A44] text-[#F4D37E] group-hover:text-white font-sans font-bold text-[10px] px-2.5 py-0.5 rounded-full transition-colors">
                              Sire: Cafecito
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                url: '/images/puppies/poppi-litter.webp',
                                caption: 'Poppi × Cafecito Mini English Bulldog Litter at OKC Frenchies',
                              })
                            }
                            title="Tap to view larger photo of the Full Litter"
                            className="group relative rounded-2xl overflow-hidden aspect-[4/4.3] bg-[#EFECE4] border border-[#EAE5D9] block cursor-zoom-in text-left"
                          >
                            <img
                              src="/images/puppies/poppi-litter.webp"
                              alt="Poppi x Cafecito Mini English Bulldog Litter at OKC Frenchies"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#2E5A44]/90 text-white font-sans font-bold text-[10px] px-2.5 py-0.5 rounded-full">
                              Full Litter
                            </span>
                          </button>
                        </div>
                        <div className="lg:col-span-6">
                          <span className="inline-block bg-[#E3EFE8] text-[#2E5A44] font-sans font-bold text-xs px-3 py-1 rounded-full mb-2">
                            🐾 Meet the Parents &amp; Full Litter (Tap any photo to enlarge)
                          </span>
                          <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621]">
                            Poppi × Cafecito Mini English Bulldog Litter
                          </h3>
                          <p className="font-sans text-sm text-[#5C6B63] mt-2 leading-relaxed">
                            Meet sweet Momma <strong>Poppi</strong> (Dam) and outside stud <strong>Cafecito</strong> by{' '}
                            <a
                              href="https://www.instagram.com/bulldogcartelsd"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold text-[#2E5A44] underline"
                            >
                              @bulldogcartelsd
                            </a>{' '}
                            (Sire), along with their Chocolate &amp; Lilac Tri Mini English Bulldog litter — featuring last available girl <strong>Brulee</strong> alongside retained keepers <strong>Biscotti</strong> and <strong>Jellyroll</strong> and placed littermates <strong>Phatty Patty</strong>, <strong>Bean</strong>, and <strong>Brew</strong>.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {dogsForBreed.map((dog) => {
                        const imageMedia = (dog.media || []).filter((m) => m.type === 'image');
                        const photos = imageMedia.length > 0 ? imageMedia.map((m) => m.url) : [dog.image];
                        const currentIdx = cardPhotoIndex[dog.id] || 0;
                        const currentSrc = photos[currentIdx] || dog.image;
                        const statusLower = (dog.status || '').toLowerCase();
                        const isSold = statusLower === 'sold';
                        const isRetained =
                          statusLower.includes('keeper') ||
                          statusLower.includes('retained') ||
                          statusLower.includes('co-own');
                        const isUnavailable = isSold || isRetained;
                        const isPending = statusLower === 'pending';
                        const isParentOrLitterPhoto =
                          currentSrc.includes('cafecito') ||
                          currentSrc.includes('poppi.webp') ||
                          currentSrc.includes('poppi-litter');

                        return (
                          <div
                            key={dog.id}
                            onClick={() => openModal(dog, currentIdx)}
                            className="group bg-white rounded-[140px_140px_26px_26px] p-3.5 pb-5 border border-[#EAE5D9] shadow-[0_12px_30px_rgba(28,38,33,0.06)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(28,38,33,0.1)] transition-all duration-300 text-center flex flex-col cursor-pointer"
                          >
                            {/* Arched Photo */}
                            <div className="relative rounded-[130px_130px_18px_18px] overflow-hidden aspect-[4/4.35] bg-[#EFECE4]">
                              {!currentSrc || imageErrors[dog.id] ? (
                                <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center pt-12">
                                  <ImageIcon className="text-[#2E5A44] mb-2 opacity-50" size={32} />
                                  <span className="text-[#2E5A44] font-display text-lg">Photo Coming Soon</span>
                                </div>
                              ) : (
                                <>
                                  <img
                                    src={currentSrc}
                                    alt={dog.altText || `${dog.name} - ${dog.dna} ${dog.breed}`}
                                    className={
                                      isUnavailable
                                        ? 'w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500'
                                        : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                    }
                                    onError={() => handleImageError(dog.id)}
                                  />
                                  {isUnavailable && !isParentOrLitterPhoto && (
                                    <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#B84A39]/95 text-white border border-white/30 font-sans font-extrabold text-[11px] uppercase tracking-[0.14em] px-4 py-1 rounded-full shadow-md pointer-events-none z-10">
                                      {isSold ? 'SOLD' : 'UNAVAILABLE'}
                                    </span>
                                  )}
                                  {currentSrc.includes('cafecito') && (
                                    <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#3B2B23]/90 text-[#F4D37E] font-sans font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md pointer-events-none">
                                      Sire: Cafecito • @bulldogcartelsd
                                    </span>
                                  )}
                                  {currentSrc.includes('poppi.webp') && (
                                    <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1C2621]/85 text-[#F6F4EE] font-sans font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md pointer-events-none">
                                      Dam: Momma Poppi
                                    </span>
                                  )}
                                  {currentSrc.includes('poppi-litter') && (
                                    <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#2E5A44]/90 text-white font-sans font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md pointer-events-none">
                                      Full Mini English Litter
                                    </span>
                                  )}
                                </>
                              )}

                              {photos.length > 1 && (
                                <div
                                  onClick={(e) => e.stopPropagation()}
                                  className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm z-10"
                                >
                                  {photos.map((_, idx) => (
                                    <button
                                      key={idx}
                                      type="button"
                                      onClick={() =>
                                        setCardPhotoIndex((prev) => ({
                                          ...prev,
                                          [dog.id]: idx
                                        }))
                                      }
                                      className={`w-6 h-6 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                        currentIdx === idx
                                          ? 'bg-[#2E5A44] text-white'
                                          : 'bg-[#E2DDD2] text-[#1C2621] hover:bg-[#d2cbbd]'
                                      }`}
                                    >
                                      {idx + 1}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Golden / Sage Badge */}
                            <div className="relative z-10 -mt-3.5 mb-1">
                              <span
                                className={`inline-block font-sans font-bold text-[12px] px-3.5 py-1 rounded-full shadow-xs ${
                                  dog.type === 'Stud'
                                    ? 'bg-[#2E5A44] text-white'
                                    : isUnavailable
                                    ? 'bg-[#B84A39] text-white'
                                    : isPending
                                    ? 'bg-[#E8DFC8] text-[#5C533E]'
                                    : 'bg-[#F4D37E] text-[#1C2621]'
                                }`}
                              >
                                {getGardenPill(dog)}
                              </span>
                            </div>

                            <h3 className="font-display font-bold text-[26px] text-[#1C2621] mt-1 flex items-center justify-center gap-1.5">
                              {dog.name}
                              {dog.gender === 'Male' && (
                                <span className="text-[#2B6CB0] text-lg font-sans" title="Male">
                                  ♂
                                </span>
                              )}
                              {dog.gender === 'Female' && (
                                <span className="text-[#C5306C] text-lg font-sans" title="Female">
                                  ♀
                                </span>
                              )}
                            </h3>

                            {dog.badges.length > 0 && (
                              <div className="flex flex-wrap justify-center gap-1.5 mt-1.5 px-2">
                                {dog.badges.map((badge, idx) => (
                                  <span
                                    key={idx}
                                    className={`px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-extrabold border rounded-full inline-flex items-center gap-1 ${badge.color}`}
                                  >
                                    <Dna size={10} />
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            )}

                            <p className="font-sans text-[#5C6B63] text-[13px] leading-snug mt-2 mb-2.5 px-2 min-h-[36px] flex items-center justify-center">
                              {dog.dna}
                            </p>

                            <a
                              href="https://rawandpawco.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="mx-auto mb-3 inline-flex items-center gap-1 bg-[#F6F4EE] hover:bg-[#E3EFE8] border border-[#E2DDD2] text-[#2E5A44] font-sans font-bold text-[11px] px-3 py-1 rounded-full transition-colors"
                              title="Learn about our Raw Diet & Bovine Plasma supplements at RawAndPawCo.com"
                            >
                              🥩 Raw Diet + Bovine Plasma • <span className="underline">RawAndPawCo.com</span>
                            </a>

                            <div className="mt-auto pt-3 px-2 border-t border-[#F0ECE1] flex items-center justify-between">
                              {isUnavailable ? (
                                <span className="font-sans font-extrabold text-[14px] uppercase tracking-wider text-[#B84A39]">
                                  {isSold ? 'Sold' : 'Unavailable'}
                                </span>
                              ) : (
                                <span className="font-sans font-extrabold text-[18px] text-[#D46A4E]">
                                  {dog.price}
                                </span>
                              )}
                              <span
                                className={`font-sans font-bold text-[13px] px-4 py-2 rounded-full transition-colors ${
                                  isUnavailable
                                    ? 'bg-[#F0ECE1] group-hover:bg-[#1C2621] text-[#5C6B63] group-hover:text-white'
                                    : 'bg-[#E3EFE8] group-hover:bg-[#2E5A44] text-[#2E5A44] group-hover:text-white'
                                }`}
                              >
                                {dog.type === 'Stud'
                                  ? 'Stud Info →'
                                  : isUnavailable
                                  ? 'View Details →'
                                  : 'Inquire →'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            {/* Raw & Paw Co. — Raw Diet & Bovine Plasma Feature Banner */}
            <div className="bg-[#1C2621] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-[#2E5A44]/40">
              <div className="max-w-2xl">
                <span className="inline-block bg-[#F4D37E] text-[#1C2621] font-sans font-extrabold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                  🥩 Raised on Raw &amp; Clinical Bovine Plasma
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Fueled from day one by Raw &amp; Paw Co.
                </h3>
                <p className="font-sans text-sm text-[#DCE5DF] mt-2 leading-relaxed">
                  All of our puppies and studs are fed a raw diet fortified with our high-end, all-natural supplements—including <strong className="text-[#F4D37E]">bovine plasma</strong>, a heavily researched bioactive protein clinically proven to support gut health, immune defense, joint development, and plush coat shine. Explore raw feeding guides and small-batch supplements you can’t find in big-box stores.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-[#F6F4EE] font-sans font-bold text-[11px] px-3 py-1 rounded-full">
                    🎁 15% Off Raw &amp; Paw Co. for 1 Full Year (New Owners)
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-[#F6F4EE] font-sans font-bold text-[11px] px-3 py-1 rounded-full">
                    🌿 Holistic Vet Care
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-[#F6F4EE] font-sans font-bold text-[11px] px-3 py-1 rounded-full">
                    👑 1 Year Free Kennel King App (Breeder Buyers)
                  </span>
                </div>
              </div>
              <div className="shrink-0">
                <a
                  href="https://rawandpawco.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F4D37E] hover:bg-[#e8c364] text-[#1C2621] font-sans text-sm font-extrabold transition-colors shadow-sm"
                >
                  Visit RawAndPawCo.com <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sunlit Detail Modal */}
      {selectedDog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-[#1C2621]/60 backdrop-blur-sm"
          onClick={closeModal}
        >
          {(() => {
            const productSchema = buildDogProductSchema(selectedDog, {
              description:
                selectedDog.description || `${selectedDog.breed} ${selectedDog.type} named ${selectedDog.name}`
            });

            return (
              <SEO
                title={`${selectedDog.name} | OKC Frenchies ${selectedDog.type}`}
                description={
                  selectedDog.description ||
                  `${selectedDog.name} is an elite ${selectedDog.breed} ${selectedDog.type.toLowerCase()} featuring ${selectedDog.dna}.`
                }
                image={`https://okcfrenchies.com/og/dogs/${selectedDog.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}.jpg`}
                schema={productSchema ?? undefined}
              />
            );
          })()}

          <div
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#F6F4EE] border border-[#DCD6C8] rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden z-[110]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-50 p-2.5 bg-white/90 hover:bg-white text-[#1C2621] rounded-full shadow-md cursor-pointer"
              onClick={closeModal}
            >
              <X size={20} />
            </button>

            {/* Left Media Viewer */}
            <div className="w-full md:w-3/5 bg-[#EFECE4] flex flex-col justify-between relative min-h-[340px] md:min-h-[540px]">
              <div className="flex-grow relative flex items-center justify-center overflow-hidden p-4">
                {selectedDog.media.length > 0 && currentMedia ? (
                  currentMedia.type === 'video' ? (
                    <div className="w-full h-full flex items-center justify-center">
                      {currentMedia.url.includes('drive.google.com') ? (
                        <iframe
                          src={currentMedia.url}
                          className="w-full h-[50vh] border-0 rounded-2xl"
                          allow="autoplay; encrypted-media; fullscreen"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={currentMedia.url}
                          controls
                          autoPlay
                          className="max-w-full max-h-[65vh] object-contain rounded-2xl"
                        />
                      )}
                    </div>
                  ) : modalImageError ? (
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                      <ImageIcon className="text-[#2E5A44] mb-3 opacity-50" size={44} />
                      <span className="text-[#1C2621] font-display text-xl mb-3">Image Load Failed</span>
                      <button
                        onClick={handleRefreshImage}
                        className="px-4 py-2 bg-[#2E5A44] text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2 cursor-pointer"
                      >
                        <RefreshCw size={14} /> Retry
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto({
                          url: currentMedia.url,
                          caption: currentMedia.url.includes('cafecito')
                            ? 'Sire: Cafecito by @bulldogcartelsd'
                            : currentMedia.url.includes('poppi.webp')
                              ? 'Dam: Momma Poppi'
                              : currentMedia.url.includes('poppi-litter')
                                ? 'Poppi × Cafecito Full Mini English Bulldog Litter'
                                : `${selectedDog.name} — ${selectedDog.dna} ${selectedDog.breed}`,
                        })
                      }
                      title="Tap to view full-screen photo"
                      className="relative inline-block cursor-zoom-in"
                    >
                      <img
                        key={`${currentMedia.url}-${refreshKey}`}
                        src={currentMedia.url}
                        className="max-h-[65vh] w-auto object-contain rounded-2xl shadow-sm"
                        alt={selectedDog.altText || `${selectedDog.name} ${selectedDog.breed}`}
                        onError={() => setModalImageError(true)}
                      />
                      {currentMedia.url.includes('cafecito') && (
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#3B2B23]/95 text-[#F4D37E] font-sans font-extrabold text-xs px-4 py-1.5 rounded-full shadow-lg pointer-events-none">
                          Sire: Cafecito by @bulldogcartelsd (Tap to enlarge)
                        </span>
                      )}
                      {currentMedia.url.includes('poppi.webp') && (
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1C2621]/90 text-[#F6F4EE] font-sans font-extrabold text-xs px-4 py-1.5 rounded-full shadow-lg pointer-events-none">
                          Dam: Momma Poppi (Tap to enlarge)
                        </span>
                      )}
                      {currentMedia.url.includes('poppi-litter') && (
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#2E5A44]/90 text-white font-sans font-extrabold text-xs px-4 py-1.5 rounded-full shadow-lg pointer-events-none">
                          Full Mini English Litter (Tap to enlarge)
                        </span>
                      )}
                    </button>
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <ImageIcon className="text-[#2E5A44] mb-3 opacity-50" size={44} />
                    <span className="text-[#1C2621] font-display text-xl">No Media Available</span>
                  </div>
                )}

                {selectedDog.media.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevMedia}
                      className="absolute left-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#1C2621] shadow-md cursor-pointer"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      onClick={handleNextMedia}
                      className="absolute right-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#1C2621] shadow-md cursor-pointer"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              {selectedDog.media.length > 1 && (
                <div className="p-3 bg-white border-t border-[#E2DDD2] flex items-center justify-center gap-3 overflow-x-auto">
                  {selectedDog.media.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveMediaIndex(idx)}
                      className={`shrink-0 w-16 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeMediaIndex === idx
                          ? 'border-[#2E5A44] scale-105'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      {item.type === 'video' ? (
                        <div className="w-full h-full bg-[#1C2621] flex items-center justify-center">
                          <Play size={16} className="text-white" />
                        </div>
                      ) : (
                        <img src={item.url} alt="" className="w-full h-full object-cover" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Info Panel */}
            {(() => {
              const selectedStatusLower = (selectedDog.status || '').toLowerCase();
              const selectedIsSold = selectedStatusLower === 'sold';
              const selectedIsRetained =
                selectedStatusLower.includes('keeper') ||
                selectedStatusLower.includes('retained') ||
                selectedStatusLower.includes('co-own');
              const selectedIsUnavailable = selectedIsSold || selectedIsRetained;
              return (
                <div className="w-full md:w-2/5 p-6 sm:p-8 overflow-y-auto bg-white flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`font-sans font-bold text-xs px-3 py-1 rounded-full ${
                        selectedIsUnavailable
                          ? 'bg-[#FDECE8] text-[#B84A39]'
                          : 'bg-[#E3EFE8] text-[#2E5A44]'
                      }`}
                    >
                      {selectedDog.status || selectedDog.type}
                    </span>
                    <span className="text-xs font-bold text-[#5C6B63] uppercase tracking-wider">
                      {selectedDog.breed}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-4xl text-[#1C2621] mb-2 flex items-center gap-2">
                    {selectedDog.name}
                    {selectedDog.gender === 'Male' && (
                      <span className="text-[#2B6CB0] text-2xl font-sans" title="Male">
                        ♂
                      </span>
                    )}
                    {selectedDog.gender === 'Female' && (
                      <span className="text-[#C5306C] text-2xl font-sans" title="Female">
                        ♀
                      </span>
                    )}
                  </h2>

                  {selectedDog.badges.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {selectedDog.badges.map((badge, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 text-[10px] uppercase tracking-wider font-extrabold border rounded-full inline-flex items-center gap-1 ${badge.color}`}
                        >
                          <Dna size={12} />
                          {badge.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mb-6">{renderDescription(selectedDog.description)}</div>

                  <div className="space-y-3 bg-[#F6F4EE] p-4 rounded-2xl border border-[#EAE5D9] mb-6">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C6B63]">
                        Visual DNA &amp; Coat
                      </span>
                      <span className="font-sans font-bold text-sm text-[#2E5A44]">{selectedDog.dna}</span>
                    </div>

                    {selectedDog.dna_technical && (
                      <div className="pt-2 border-t border-[#E2DDD2]">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C6B63]">
                          Tech Sequence
                        </span>
                        <span className="font-mono text-xs text-[#1C2621] break-all">
                          {selectedDog.dna_technical}
                        </span>
                      </div>
                    )}

                    <div className="pt-2 border-t border-[#E2DDD2] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                        {selectedIsUnavailable ? 'Status' : sheetName === 'Studs' ? 'Stud Fee' : 'Price'}
                      </span>
                      {selectedIsSold ? (
                        <span className="font-display font-bold text-xl text-[#B84A39]">
                          SOLD • Found Home
                        </span>
                      ) : selectedIsRetained ? (
                        <span className="font-display font-bold text-xl text-[#B84A39]">
                          Retained • Unavailable
                        </span>
                      ) : (
                        <span className="font-display font-bold text-2xl text-[#D46A4E]">
                          {selectedDog.price}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Raw & Paw Co. Modal Callout */}
                  <div className="bg-[#E3EFE8]/70 border border-[#C5DFD0] rounded-2xl p-3.5 mb-5">
                    <div className="font-sans font-extrabold text-xs text-[#2E5A44] mb-1">
                      🥩 Fed Raw Diet + Clinical Bovine Plasma
                    </div>
                    <p className="font-sans text-xs text-[#3E4D45] leading-relaxed">
                      {selectedDog.name} is raised on a raw diet with holistic vet care and researched <strong>bovine plasma</strong> for gut health, immunity &amp; coat shine. New owners get <strong>15% off Raw &amp; Paw Co. for 1 full year</strong> (plus <strong>1 free year of Kennel King</strong> for breeder buyers).{' '}
                      <a
                        href="https://rawandpawco.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-extrabold text-[#2E5A44] underline"
                      >
                        Explore RawAndPawCo.com →
                      </a>
                    </p>
                  </div>

                  <div className="mt-auto space-y-3">
                    <button
                      onClick={handleInquiry}
                      className="w-full py-4 px-6 bg-[#2E5A44] hover:bg-[#234735] text-white font-sans font-bold text-sm rounded-full shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {selectedIsSold
                        ? 'Ask About Similar Puppies'
                        : selectedIsRetained
                        ? 'Ask About Co-Own or Similar Puppies'
                        : sheetName === 'Studs'
                        ? 'Lock In Stud Service'
                        : `Ask About ${selectedDog.name}`}{' '}
                      <ArrowUpRight size={18} />
                    </button>

                <button
                  type="button"
                  onClick={() => {
                    const slug = selectedDog.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    const shareUrl =
                      selectedDog.type === 'Stud'
                        ? `https://okcfrenchies.com/studs/${slug}`
                        : `https://okcfrenchies.com/puppies/${slug}`;
                    navigator.clipboard.writeText(shareUrl);
                    setCopiedDogLink(true);
                    setTimeout(() => setCopiedDogLink(false), 2200);
                  }}
                  className="w-full py-3 px-6 bg-[#F6F4EE] border border-[#DCD6C8] hover:border-[#2E5A44] text-[#1C2621] rounded-full uppercase tracking-wider text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 size={14} className="text-[#2E5A44]" />
                  {copiedDogLink
                    ? `✓ Copied ${selectedDog.name}'s Direct Link!`
                    : `Copy Direct Link to ${selectedDog.name}`}
                </button>

                {selectedDog.pedigreeLink && (
                  <a
                    href={selectedDog.pedigreeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 border border-[#DCD6C8] hover:border-[#2E5A44] text-[#1C2621] rounded-full uppercase tracking-wider text-xs font-bold transition-colors"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <FileText size={14} /> View Pedigree
                    </span>
                  </a>
                )}

                <p className="text-center text-xs text-[#5C6B63] flex items-center justify-center gap-1.5 pt-1">
                  <ShieldCheck size={14} className="text-[#2E5A44]" />
                  Oklahoma City Pickup &amp; Worldwide Flight Nanny Available
                </p>
              </div>
            </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Full-Screen Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-4 bg-[#1C2621]/90 backdrop-blur-md cursor-zoom-out"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-5 right-5 z-50 p-3 bg-white/95 hover:bg-white text-[#1C2621] rounded-full shadow-lg cursor-pointer"
            aria-label="Close photo"
          >
            <X size={22} />
          </button>
          <img
            src={lightboxPhoto.url}
            alt={lightboxPhoto.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[94vw] object-contain rounded-3xl shadow-2xl border-2 border-white/20 cursor-default"
          />
          {lightboxPhoto.caption && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 px-5 py-2.5 bg-white/95 text-[#1C2621] font-sans font-bold text-xs sm:text-sm rounded-full shadow-lg text-center max-w-xl"
            >
              {lightboxPhoto.caption}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Gallery;
