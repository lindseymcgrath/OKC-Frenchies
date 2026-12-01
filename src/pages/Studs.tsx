import React from 'react';
import Gallery from '../components/Gallery';
import BreedPillarContent, { BREED_PILLAR_FAQS } from '../components/BreedPillarContent';
import SEO from '../components/SEO';
import studsData from '../data/studs.json';
import seoData from '../data/seo.json';

const toAbsoluteStudUrl = (pathOrUrl: string): string => {
  if (!pathOrUrl) return 'https://okcfrenchies.com/og/studs.jpg?v=6';
  return pathOrUrl.startsWith('http')
    ? pathOrUrl
    : `https://okcfrenchies.com${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
};

const slugifyStud = (name: string): string =>
  String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const Studs: React.FC = () => {
  const studsSchema = [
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
          "name": "Stud Service",
          "item": "https://okcfrenchies.com/french-bulldog-stud-service"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": studsData.map((stud: any, index: number) => {
        const numericPrice = Number((stud.price || '').replace(/[^0-9.]/g, ''));
        const studUrl = `https://okcfrenchies.com/french-bulldog-stud-service/${slugifyStud(stud.name)}`;
        return {
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "Product",
            "name": stud.name,
            "url": studUrl,
            "image": toAbsoluteStudUrl(stud.image),
            "description": stud.description || `French Bulldog stud named ${stud.name}`,
            "offers": {
              "@type": "Offer",
              "url": studUrl,
              "priceCurrency": "USD",
              ...(numericPrice > 0 ? { "price": String(numericPrice) } : {}),
              "availability": "https://schema.org/InStock"
            }
          }
        };
      })
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": BREED_PILLAR_FAQS['stud-service'].map((faq) => ({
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
        title={seoData.Studs.title}
        description={seoData.Studs.description}
        image="https://okcfrenchies.com/og/studs.jpg?v=6"
        url="https://okcfrenchies.com/french-bulldog-stud-service"
        schema={studsSchema}
      />
      <Gallery 
        filterType="Stud" 
        sheetName="Studs"
        title="Stud Gallery" 
        subtitle="Proven Producers"
      />
      <BreedPillarContent variant="stud-service" />
    </>
  );
};

export default Studs;