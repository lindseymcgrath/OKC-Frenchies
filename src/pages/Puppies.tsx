import React from 'react';
import Gallery from '../components/Gallery';
import BreedPillarContent, { BREED_PILLAR_FAQS } from '../components/BreedPillarContent';
import SEO from '../components/SEO';
import puppiesData from '../data/puppies.json';
import seoData from '../data/seo.json';

interface PuppiesProps {
  initialBreed?: 'French Bulldog' | 'Mini English Bulldog';
}

const toAbsoluteUrl = (pathOrUrl: string): string => {
  if (!pathOrUrl) return 'https://okcfrenchies.com/og/puppies.jpg?v=6';
  return pathOrUrl.startsWith('http')
    ? pathOrUrl
    : `https://okcfrenchies.com${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
};

const toAvailability = (status: string): string => {
  const s = (status || '').toLowerCase();
  if (s === 'available') return 'https://schema.org/InStock';
  if (s === 'pending') return 'https://schema.org/PreOrder';
  return 'https://schema.org/SoldOut';
};

const slugifyDog = (name: string): string =>
  String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const Puppies: React.FC<PuppiesProps> = ({ initialBreed }) => {
  const isMiniEnglish = initialBreed === 'Mini English Bulldog';
  const pageTitle = isMiniEnglish
    ? 'Mini English Bulldog Puppies for Sale in Oklahoma City | OKC Frenchies'
    : seoData.Puppies.title;
  const pageDesc = isMiniEnglish
    ? 'Available Chocolate Tri Merle, Lilac Tri Merle & Lilac Tri Mini English Bulldog puppies raised underfoot in our Oklahoma City home on a raw diet + clinical bovine plasma.'
    : seoData.Puppies.description;
  const pageImage = isMiniEnglish
    ? 'https://okcfrenchies.com/og/mini-english-puppies.jpg?v=6'
    : 'https://okcfrenchies.com/og/puppies.jpg?v=6';
  const pageUrl = isMiniEnglish
    ? 'https://okcfrenchies.com/mini-english-bulldog-puppies-for-sale'
    : 'https://okcfrenchies.com/french-bulldog-puppies-for-sale';

  const schemaPuppies = (puppiesData as any[]).filter((puppy) => {
    if (!initialBreed) return true;
    return (puppy.breed || '').toLowerCase() === initialBreed.toLowerCase();
  });

  const puppiesSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://okcfrenchies.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": isMiniEnglish ? "Mini English Bulldog Puppies" : "Puppies for Sale",
          "item": pageUrl
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": schemaPuppies.map((puppy: any, index: number) => {
        const numericPrice = Number((puppy.price || '').replace(/[^0-9.]/g, ''));
        const isMini = (puppy.breed || '').toLowerCase().includes('mini');
        const detailBase = isMini
          ? 'https://okcfrenchies.com/mini-english-bulldog-puppies-for-sale'
          : 'https://okcfrenchies.com/french-bulldog-puppies-for-sale';
        const dogUrl = `${detailBase}/${slugifyDog(puppy.name)}`;
        return {
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "Product",
            "name": puppy.name,
            "url": dogUrl,
            "image": toAbsoluteUrl(puppy.image),
            "description": puppy.description || `${puppy.breed || 'French Bulldog'} puppy named ${puppy.name}`,
            "offers": {
              "@type": "Offer",
              "url": dogUrl,
              "priceCurrency": "USD",
              ...(numericPrice > 0 ? { "price": String(numericPrice) } : {}),
              "availability": toAvailability(puppy.status)
            }
          }
        };
      })
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": BREED_PILLAR_FAQS[isMiniEnglish ? 'mini-english' : 'french-bulldog'].map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ];

  return (
    <>
      <SEO 
        title={pageTitle}
        description={pageDesc}
        image={pageImage}
        url={pageUrl}
        schema={puppiesSchema}
      />
      <Gallery
        filterType="Puppy"
        sheetName="Puppies"
        title={isMiniEnglish ? 'Mini English Bulldog Puppies' : 'Puppy Gallery'}
        subtitle={isMiniEnglish ? 'Momma Poppi’s Litter & Available Pups' : 'The Next Generation'}
        initialBreed={initialBreed}
      />
      <BreedPillarContent variant={isMiniEnglish ? 'mini-english' : 'french-bulldog'} />
    </>
  );
};

export default Puppies;