import React from 'react';
import Hero from '../components/Hero';
import Protocol from '../components/Protocol';
import InstagramFeedSection from '../components/InstagramFeedSection';
import GoogleReviewsSection from '../components/GoogleReviewsSection';
import SEO from '../components/SEO';
import seoData from '../data/seo.json';

const Home: React.FC = () => {
  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://okcfrenchies.com/#organization",
      "name": "OKC Frenchies",
      "url": "https://okcfrenchies.com",
      "logo": "https://okcfrenchies.com/IMG_3894.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service"
      },
      "sameAs": [
        "https://www.instagram.com/okcfrenchies"
      ],
      // Sister brands: same founders own Raw & Paw Co. & Okie Estates Group.
      // Keep these @ids identical on all three sites.
      "founder": ["Lindsey Steward", "Eric Steward"].map((name) => ({
        "@type": "Person",
        "@id": `https://okieestates.com/#${name.toLowerCase().replace(' ', '-')}`,
        "name": name,
        "worksFor": [
          { "@type": "Organization", "@id": "https://okcfrenchies.com/#organization", "name": "OKC Frenchies", "url": "https://okcfrenchies.com" },
          { "@type": "Organization", "@id": "https://rawandpawco.com/#organization", "name": "Raw & Paw Co.", "url": "https://rawandpawco.com" },
          { "@type": "RealEstateAgent", "@id": "https://okieestates.com/#organization", "name": "Okie Estates Group", "url": "https://okieestates.com" }
        ]
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://okcfrenchies.com/#localbusiness",
      "name": "OKC Frenchies",
      "description": "Health-tested French Bulldog and Mini English Bulldog puppies & stud service raised underfoot in our Oklahoma City home on a raw diet + bovine plasma, with Flight Nanny delivery nationwide.",
      "image": "https://okcfrenchies.com/IMG_3894.png",
      "url": "https://okcfrenchies.com",
      "telephone": "+1-405-300-8482",
      "email": "info@okcfrenchies.com",
      "priceRange": "$$$",
      "areaServed": [
        "Oklahoma City, OK",
        "Edmond, OK",
        "Norman, OK",
        "Tulsa, OK",
        "Dallas-Fort Worth, TX",
        "United States"
      ],
      "sameAs": [
        "https://www.instagram.com/okcfrenchies"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Oklahoma City",
        "addressRegion": "OK",
        "addressCountry": "US"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Are OKC Frenchies French Bulldog and Mini English Bulldog puppies health-tested?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every OKC Frenchies breeding pair undergoes comprehensive 6-panel genetic health testing, and puppies are raised underfoot inside our Oklahoma City home on a raw diet fortified with clinical bovine plasma."
          }
        },
        {
          "@type": "Question",
          "name": "Do you breed both French Bulldogs and Mini English Bulldogs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Alongside rare French Bulldogs (Fluffy, Floodle, Big Rope, Lilac, Isabella & Pink carriers), we raise Chocolate Tri Merle, Lilac Tri Merle, and Lilac Tri Mini English Bulldog puppies."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer Flight Nanny nationwide delivery outside Oklahoma City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Puppies can be picked up locally in Oklahoma City or hand-delivered in-cabin nationwide via our trusted Flight Nanny service, with stud semen shipped same-day to major airports."
          }
        },
        {
          "@type": "Question",
          "name": "Can we meet a puppy live on FaceTime before placing a deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Text Lindsey or Eric at 405.300.8482 to schedule a live FaceTime video meet-and-greet with any available French Bulldog or Mini English Bulldog puppy."
          }
        }
      ]
    }
  ];

  return (
    <>
      <SEO 
        title={seoData.Home.title}
        description={seoData.Home.description}
        url="https://okcfrenchies.com/"
        schema={homeSchema} 
      />
      <Hero />
      <Protocol />
      <InstagramFeedSection />
      <GoogleReviewsSection />
    </>
  );
};

export default Home;