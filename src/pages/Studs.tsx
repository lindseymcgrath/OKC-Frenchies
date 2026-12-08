import React from 'react';
import Gallery from '../components/Gallery';
import BreedPillarContent, { BREED_PILLAR_FAQS } from '../components/BreedPillarContent';
import SEO from '../components/SEO';
import studsData from '../data/studs.json';
import seoData from '../data/seo.json';
import { buildDogProductSchema } from '../utils/productSchema';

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
      "itemListElement": studsData
        .map((stud: any) =>
          buildDogProductSchema(
            { ...stud, type: 'Stud', status: stud.status || 'Stud' },
            {
              includeContext: false,
              fallbackImage: 'https://okcfrenchies.com/og/studs.jpg?v=6'
            }
          )
        )
        .filter((item): item is Record<string, any> => item !== null)
        .map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": item
        }))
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