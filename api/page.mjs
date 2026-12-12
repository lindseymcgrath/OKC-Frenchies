import {
  INDEX_HTML,
  PUPPIES_DATA,
  STUDS_DATA,
  BLOG_DATA,
  SEO_DATA
} from './_htmlTemplate.mjs';

const SITE_URL = 'https://okcfrenchies.com';
const OG_VER = 'v=6';

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const escapeHtml = (str) =>
  String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const toAbsoluteUrl = (pathOrUrl, fallback = `${SITE_URL}/og/home.jpg?${OG_VER}`) => {
  if (!pathOrUrl) return fallback;
  return String(pathOrUrl).startsWith('http')
    ? String(pathOrUrl)
    : `${SITE_URL}${String(pathOrUrl).startsWith('/') ? '' : '/'}${pathOrUrl}`;
};

const toAvailability = (status) => {
  const s = String(status || '').toLowerCase();
  if (s === 'available' || s === 'stud') return 'https://schema.org/InStock';
  if (s === 'pending') return 'https://schema.org/PreOrder';
  return 'https://schema.org/SoldOut';
};

const buildDogProductSchema = (dog, dogUrl, fallbackDescription, overrideName) => {
  const numericPrice = Number(String(dog.price || '').replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) return null;

  const slug = slugify(dog.name);
  const identifier = dog.id || slug;

  return {
    '@type': 'Product',
    name: overrideName || dog.name,
    url: dogUrl,
    image: toAbsoluteUrl(dog.image),
    description: dog.description || fallbackDescription || `${dog.breed} — ${dog.dna}`,
    sku: identifier,
    mpn: identifier,
    brand: { '@type': 'Brand', name: 'OKC Frenchies' },
    offers: {
      '@type': 'Offer',
      url: dogUrl,
      priceCurrency: 'USD',
      price: String(numericPrice),
      availability: toAvailability(dog.status),
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'US',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted'
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0.00',
          currency: 'USD'
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'US'
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 7,
            unitCode: 'DAY'
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 2,
            unitCode: 'DAY'
          }
        }
      }
    }
  };
};

const dogCanonicalUrl = (dog) => {
  const slug = slugify(dog.name);
  if (String(dog.type || '').toLowerCase() === 'stud') {
    return `${SITE_URL}/french-bulldog-stud-service/${slug}`;
  }
  const isMini = String(dog.breed || '').toLowerCase().includes('mini');
  const base = isMini
    ? `${SITE_URL}/mini-english-bulldog-puppies-for-sale`
    : `${SITE_URL}/french-bulldog-puppies-for-sale`;
  return `${base}/${slug}`;
};

const toIsoDate = (raw) => {
  if (!raw) return '2026-11-30';
  const s = String(raw);
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const mdy = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (mdy) return `${mdy[3]}-${mdy[1].padStart(2, '0')}-${mdy[2].padStart(2, '0')}`;
  return s;
};

const safeJsonLdScript = (schemas) =>
  `<script type="application/ld+json" data-ssr-seo="true">${JSON.stringify(schemas).replace(/<\//g, '<\\/')}</script>`;

const ROUTE_META = {
  '/': {
    title: SEO_DATA.Home.title,
    description: SEO_DATA.Home.description,
    image: `${SITE_URL}/og/home.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/`,
    label: 'Home'
  },
  '/french-bulldog-puppies-for-sale': {
    title: SEO_DATA.Puppies.title,
    description: SEO_DATA.Puppies.description,
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-puppies-for-sale`,
    label: 'French & Mini English Bulldog Puppies'
  },
  '/french-bulldogs': {
    title: 'Available French Bulldog Puppies in Oklahoma City | OKC Frenchies',
    description:
      'Available Fluffy, Pink Carrier, Floodle & Big Rope French Bulldog puppies raised underfoot in our Oklahoma City home on a raw diet + clinical bovine plasma.',
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-puppies-for-sale`,
    label: 'French Bulldog Puppies'
  },
  '/frenchies': {
    title: 'Available French Bulldog Puppies in Oklahoma City | OKC Frenchies',
    description:
      'Available Fluffy, Pink Carrier, Floodle & Big Rope French Bulldog puppies raised underfoot in our Oklahoma City home on a raw diet + clinical bovine plasma.',
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-puppies-for-sale`,
    label: 'French Bulldog Puppies'
  },
  '/mini-english-bulldog-puppies-for-sale': {
    title: 'Mini English Bulldog Puppies for Sale in Oklahoma City | OKC Frenchies',
    description:
      'Available AKC-registered Chocolate Tri Merle, Lilac Tri Merle & Lilac Tri Mini English Bulldog puppies raised underfoot in OKC on a raw diet + bovine plasma with holistic vet care.',
    image: `${SITE_URL}/og/mini-english-puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/mini-english-bulldog-puppies-for-sale`,
    label: 'Mini English Bulldog Puppies'
  },
  '/mini-english-bulldogs': {
    title: 'Mini English Bulldog Puppies for Sale in Oklahoma City | OKC Frenchies',
    description:
      'Available AKC-registered Chocolate Tri Merle, Lilac Tri Merle & Lilac Tri Mini English Bulldog puppies raised underfoot in OKC on a raw diet + bovine plasma with holistic vet care.',
    image: `${SITE_URL}/og/mini-english-puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/mini-english-bulldog-puppies-for-sale`,
    label: 'Mini English Bulldog Puppies'
  },
  '/english-bulldog-puppies': {
    title: 'Mini English Bulldog Puppies for Sale in Oklahoma City | OKC Frenchies',
    description:
      'Available AKC-registered Chocolate Tri Merle, Lilac Tri Merle & Lilac Tri Mini English Bulldog puppies raised underfoot in OKC on a raw diet + bovine plasma with holistic vet care.',
    image: `${SITE_URL}/og/mini-english-puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/mini-english-bulldog-puppies-for-sale`,
    label: 'English Bulldog Puppies'
  },
  '/puppies': {
    title: SEO_DATA.Puppies.title,
    description: SEO_DATA.Puppies.description,
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-puppies-for-sale`,
    label: 'Puppies for Sale'
  },
  '/puppies-for-sale': {
    title: SEO_DATA.Puppies.title,
    description: SEO_DATA.Puppies.description,
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-puppies-for-sale`,
    label: 'Puppies for Sale'
  },
  '/french-bulldog-stud-service': {
    title: SEO_DATA.Studs.title,
    description: SEO_DATA.Studs.description,
    image: `${SITE_URL}/og/studs.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-stud-service`,
    label: 'Stud Service'
  },
  '/studs': {
    title: SEO_DATA.Studs.title,
    description: SEO_DATA.Studs.description,
    image: `${SITE_URL}/og/studs.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-stud-service`,
    label: 'Stud Service'
  },
  '/french-bulldog-coat-color-genetics': {
    title: SEO_DATA.Genetics.title,
    description: SEO_DATA.Genetics.description,
    image: `${SITE_URL}/og/genetics.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-coat-color-genetics`,
    label: 'Coat & DNA Genetics Guide'
  },
  '/genetics': {
    title: SEO_DATA.Genetics.title,
    description: SEO_DATA.Genetics.description,
    image: `${SITE_URL}/og/genetics.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-coat-color-genetics`,
    label: 'Coat & DNA Genetics Guide'
  },
  '/french-bulldog-breeding-blog': {
    title: SEO_DATA.Blog.title,
    description: SEO_DATA.Blog.description,
    image: `${SITE_URL}/og/blog.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-breeding-blog`,
    label: 'Breeder Journal'
  },
  '/blog': {
    title: SEO_DATA.Blog.title,
    description: SEO_DATA.Blog.description,
    image: `${SITE_URL}/og/blog.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-breeding-blog`,
    label: 'Breeder Journal'
  },
  '/journal': {
    title: SEO_DATA.Blog.title,
    description: SEO_DATA.Blog.description,
    image: `${SITE_URL}/og/blog.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-breeding-blog`,
    label: 'Breeder Journal'
  },
  '/french-bulldog-breeding-protocol': {
    title: SEO_DATA.Protocol.title,
    description: SEO_DATA.Protocol.description,
    image: `${SITE_URL}/og/protocol.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-breeding-protocol`,
    label: 'Health & Nutrition Protocol'
  },
  '/protocol': {
    title: SEO_DATA.Protocol.title,
    description: SEO_DATA.Protocol.description,
    image: `${SITE_URL}/og/protocol.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-breeding-protocol`,
    label: 'Health & Nutrition Protocol'
  },
  '/reproduction': {
    title: SEO_DATA.Reproduction.title,
    description: SEO_DATA.Reproduction.description,
    image: `${SITE_URL}/og/protocol.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reproduction`,
    label: 'Reproduction & Progesterone Lab'
  },
  '/breeder-lab': {
    title: SEO_DATA.Reproduction.title,
    description: SEO_DATA.Reproduction.description,
    image: `${SITE_URL}/og/protocol.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reproduction`,
    label: 'Reproduction & Progesterone Lab'
  },
  '/theriogenology': {
    title: SEO_DATA.Reproduction.title,
    description: SEO_DATA.Reproduction.description,
    image: `${SITE_URL}/og/protocol.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reproduction`,
    label: 'Reproduction & Progesterone Lab'
  },
  '/buyer-education': {
    title: SEO_DATA.BuyerEducation.title,
    description: SEO_DATA.BuyerEducation.description,
    image: `${SITE_URL}/og/buyer-education.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/buyer-education`,
    label: 'Buyer Education & Standards'
  },
  '/scam-prevention-checklist': {
    title: 'French & Mini English Bulldog Puppy Scam Prevention Checklist | OKC Frenchies',
    description:
      'Interactive 8-point puppy scam prevention checklist for French Bulldog and Mini English Bulldog buyers: live FaceTime proof-of-life, vet & registration checks, pricing reality, and safe in-cabin Flight Nanny rules.',
    image: `${SITE_URL}/og/buyer-education.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/scam-prevention-checklist`,
    label: 'Puppy Scam Prevention Checklist'
  },
  '/french-bulldog-vs-mini-english-bulldog': {
    title: SEO_DATA.BreedComparison.title,
    description: SEO_DATA.BreedComparison.description,
    image: `${SITE_URL}/og/mini-english-puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-vs-mini-english-bulldog`,
    label: 'French Bulldog vs. Mini English Bulldog'
  },
  '/english-bulldog-vs-french-bulldog': {
    title: SEO_DATA.BreedComparison.title,
    description: SEO_DATA.BreedComparison.description,
    image: `${SITE_URL}/og/mini-english-puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/french-bulldog-vs-mini-english-bulldog`,
    label: 'French Bulldog vs. Mini English Bulldog'
  },
  '/flight-nanny-delivery': {
    title: SEO_DATA.DeliveryAreas.title,
    description: SEO_DATA.DeliveryAreas.description,
    image: `${SITE_URL}/og/buyer-education.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/flight-nanny-delivery`,
    label: 'OKC Pickup & Flight Nanny Delivery'
  },
  '/nursery-feed': {
    title: 'Live Nursery Feed & Instagram Reels (@okcfrenchies) | OKC Frenchies',
    description:
      'Watch daily French Bulldog and Mini English Bulldog puppy Reels, raw + bovine plasma feedings, and Oklahoma City nursery updates synced live from @okcfrenchies.',
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/nursery-feed`,
    label: 'Live Nursery Feed (@okcfrenchies)'
  },
  '/instagram': {
    title: 'Live Nursery Feed & Instagram Reels (@okcfrenchies) | OKC Frenchies',
    description:
      'Watch daily French Bulldog and Mini English Bulldog puppy Reels, raw + bovine plasma feedings, and Oklahoma City nursery updates synced live from @okcfrenchies.',
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/nursery-feed`,
    label: 'Live Nursery Feed (@okcfrenchies)'
  },
  '/social-feed': {
    title: 'Live Nursery Feed & Instagram Reels (@okcfrenchies) | OKC Frenchies',
    description:
      'Watch daily French Bulldog and Mini English Bulldog puppy Reels, raw + bovine plasma feedings, and Oklahoma City nursery updates synced live from @okcfrenchies.',
    image: `${SITE_URL}/og/puppies.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/nursery-feed`,
    label: 'Live Nursery Feed (@okcfrenchies)'
  },
  '/oklahoma-city-bulldog-breeder': {
    title: SEO_DATA.DeliveryAreas.title,
    description: SEO_DATA.DeliveryAreas.description,
    image: `${SITE_URL}/og/buyer-education.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/flight-nanny-delivery`,
    label: 'OKC Pickup & Flight Nanny Delivery'
  },
  '/nationwide-puppy-delivery': {
    title: SEO_DATA.DeliveryAreas.title,
    description: SEO_DATA.DeliveryAreas.description,
    image: `${SITE_URL}/og/buyer-education.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/flight-nanny-delivery`,
    label: 'OKC Pickup & Flight Nanny Delivery'
  },
  '/reviews': {
    title: SEO_DATA.Reviews.title,
    description: SEO_DATA.Reviews.description,
    image: `${SITE_URL}/og/home.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reviews`,
    label: 'Reviews & Share Your Story'
  },
  '/review': {
    title: SEO_DATA.Reviews.title,
    description: SEO_DATA.Reviews.description,
    image: `${SITE_URL}/og/home.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reviews`,
    label: 'Reviews & Share Your Story'
  },
  '/leave-a-review': {
    title: SEO_DATA.Reviews.title,
    description: SEO_DATA.Reviews.description,
    image: `${SITE_URL}/og/home.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/reviews`,
    label: 'Reviews & Share Your Story'
  },
  '/puppy-inquiry-form': {
    title: SEO_DATA.Inquiry.title,
    description: SEO_DATA.Inquiry.description,
    image: `${SITE_URL}/og/inquiry.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/puppy-inquiry-form`,
    label: 'Inquire About a Puppy'
  },
  '/inquiry': {
    title: SEO_DATA.Inquiry.title,
    description: SEO_DATA.Inquiry.description,
    image: `${SITE_URL}/og/inquiry.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/puppy-inquiry-form`,
    label: 'Inquire About a Puppy'
  },
  '/application': {
    title: SEO_DATA.Application.title,
    description: SEO_DATA.Application.description,
    image: `${SITE_URL}/og/application.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/application`,
    label: 'Puppy Application'
  },
  '/admin/social-studio': {
    title: 'OKC Frenchies Card Studio | Social Media Creator',
    description:
      'Create custom Instagram feed posts, stories, and carousels with Botanical Arch, Oval Cameo & Polaroid templates for OKC Frenchies.',
    image: `${SITE_URL}/og/studio.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/admin/social-studio`,
    label: 'Social Studio'
  },
  '/social-studio': {
    title: 'OKC Frenchies Card Studio | Social Media Creator',
    description:
      'Create custom Instagram feed posts, stories, and carousels with Botanical Arch, Oval Cameo & Polaroid templates for OKC Frenchies.',
    image: `${SITE_URL}/og/studio.jpg?${OG_VER}`,
    canonical: `${SITE_URL}/admin/social-studio`,
    label: 'Social Studio'
  }
};

const buildJsonLd = ({ pathname, canonical, title, description, matchedDog, matchedPost, meta }) => {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'OKC Frenchies',
      url: SITE_URL,
      logo: `${SITE_URL}/IMG_3894.png`,
      sameAs: ['https://www.instagram.com/okcfrenchies'],
      founder: ['Lindsey Steward', 'Eric Steward'].map((name) => ({
        '@type': 'Person',
        '@id': `https://okieestates.com/#${name.toLowerCase().replace(' ', '-')}`,
        name,
        worksFor: [
          { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'OKC Frenchies', url: SITE_URL },
          { '@type': 'Organization', '@id': 'https://rawandpawco.com/#organization', name: 'Raw & Paw Co.', url: 'https://rawandpawco.com' },
          { '@type': 'RealEstateAgent', '@id': 'https://okieestates.com/#organization', name: 'Okie Estates Group', url: 'https://okieestates.com' }
        ]
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'OKC Frenchies',
      description:
        '6-panel health-tested French Bulldog puppies & stud service plus AKC-registered Mini English Bulldog puppies raised underfoot in Oklahoma City on a raw diet + bovine plasma with holistic vet care.',
      image: `${SITE_URL}/IMG_3894.png`,
      url: SITE_URL,
      telephone: '+1-405-300-8482',
      email: 'info@okcfrenchies.com',
      priceRange: '$$$',
      areaServed: [
        'Oklahoma City, OK',
        'Edmond, OK',
        'Norman, OK',
        'Tulsa, OK',
        'Dallas-Fort Worth, TX',
        'United States'
      ],
      sameAs: ['https://www.instagram.com/okcfrenchies'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Oklahoma City',
        addressRegion: 'OK',
        addressCountry: 'US'
      }
    }
  ];

  const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
  if (matchedDog) {
    const isStud = String(matchedDog.type || '').toLowerCase() === 'stud';
    const isMini = String(matchedDog.breed || '').toLowerCase().includes('mini');
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: isStud ? 'Stud Service' : isMini ? 'Mini English Bulldog Puppies' : 'French Bulldog Puppies',
      item: isStud
        ? `${SITE_URL}/french-bulldog-stud-service`
        : isMini
          ? `${SITE_URL}/mini-english-bulldog-puppies-for-sale`
          : `${SITE_URL}/french-bulldog-puppies-for-sale`
    });
    breadcrumbs.push({ '@type': 'ListItem', position: 3, name: matchedDog.name, item: canonical });
  } else if (matchedPost) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Breeder Journal',
      item: `${SITE_URL}/french-bulldog-breeding-blog`
    });
    breadcrumbs.push({ '@type': 'ListItem', position: 3, name: matchedPost.title, item: canonical });
  } else if (pathname !== '/') {
    breadcrumbs.push({ '@type': 'ListItem', position: 2, name: meta.label || title, item: canonical });
  }
  schemas.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbs });

  if (matchedDog) {
    const productSchema = buildDogProductSchema(
      matchedDog,
      canonical,
      matchedDog.description || description,
      `${matchedDog.name} — ${matchedDog.breed || 'French Bulldog'}`
    );
    if (productSchema) {
      schemas.push({
        '@context': 'https://schema.org',
        ...productSchema,
        image: [toAbsoluteUrl(matchedDog.image)]
      });
    }
  } else if (matchedPost) {
    const isoDate = toIsoDate(matchedPost.date);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: matchedPost.title,
      description: matchedPost.summary || description,
      image: toAbsoluteUrl(matchedPost.image || `/og/blog.jpg?${OG_VER}`),
      datePublished: isoDate,
      dateModified: isoDate,
      mainEntityOfPage: canonical,
      author: { '@type': 'Person', name: 'Lindsey Steward' },
      publisher: { '@type': 'Organization', name: 'OKC Frenchies', url: SITE_URL }
    });
  } else if (
    pathname === '/' ||
    pathname.includes('puppies') ||
    pathname.includes('french') ||
    pathname.includes('english') ||
    pathname.includes('stud')
  ) {
    const isStudRoute = pathname.includes('stud');
    const isMiniRoute = pathname.includes('mini-english') || pathname.includes('english-bulldog');
    const isFrenchRoute = pathname === '/french-bulldogs' || pathname === '/frenchies';
    const items = isStudRoute
      ? STUDS_DATA
      : PUPPIES_DATA.filter((d) => {
          if (isMiniRoute) return String(d.breed || '').toLowerCase().includes('mini');
          if (isFrenchRoute) return String(d.breed || '').toLowerCase() === 'french bulldog';
          return true;
        });

    const productItems = items
      .map((dog) => buildDogProductSchema(dog, dogCanonicalUrl(dog), `${dog.breed} — ${dog.dna}`))
      .filter(Boolean);

    if (productItems.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: productItems.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item
        }))
      });
    }
  }

  return schemas;
};

const buildSsrRootHtml = ({ title, description, matchedDog, matchedPost, pathname }) => {
  const navHtml = `
    <header>
      <a href="/">OKC Frenchies</a>
      <nav aria-label="Primary navigation">
        <a href="/french-bulldog-puppies-for-sale">French Bulldog Puppies</a>
        <a href="/mini-english-bulldog-puppies-for-sale">Mini English Bulldog Puppies</a>
        <a href="/french-bulldog-stud-service">Stud Service</a>
        <a href="/french-bulldog-coat-color-genetics">DNA &amp; Genetics</a>
        <a href="/french-bulldog-breeding-protocol">Health &amp; Raw Protocol</a>
        <a href="/reproduction">Reproduction Lab</a>
        <a href="/buyer-education">Buyer Guide</a>
        <a href="/french-bulldog-vs-mini-english-bulldog">French vs. Mini English Bulldog</a>
        <a href="/flight-nanny-delivery">Flight Nanny Delivery</a>
        <a href="/reviews">Reviews</a>
        <a href="/french-bulldog-breeding-blog">Breeder Journal</a>
        <a href="/puppy-inquiry-form">Inquire (405.300.8482)</a>
      </nav>
    </header>`;

  if (matchedDog) {
    const imgAlt = escapeHtml(matchedDog.altText || `${matchedDog.name} - ${matchedDog.breed}`);
    return `<div class="ssr-seo-fallback">${navHtml}<main>
      <h1>${escapeHtml(matchedDog.name)} — ${escapeHtml(matchedDog.breed || 'Bulldog')}</h1>
      <p>Status: ${escapeHtml(matchedDog.status)} | Price: ${escapeHtml(matchedDog.price)} | DNA: ${escapeHtml(matchedDog.dna)}</p>
      <p>${escapeHtml(matchedDog.description || description)}</p>
      ${matchedDog.image ? `<img src="${escapeHtml(matchedDog.image)}" alt="${imgAlt}" />` : ''}
      <p><a href="/puppy-inquiry-form?dog=${encodeURIComponent(matchedDog.name)}">Inquire about ${escapeHtml(matchedDog.name)}</a> or text Lindsey &amp; Eric at 405.300.8482.</p>
    </main></div>`;
  }

  if (matchedPost) {
    return `<div class="ssr-seo-fallback">${navHtml}<main><article>
      <h1>${escapeHtml(matchedPost.title)}</h1>
      <p>${escapeHtml(matchedPost.category)} • ${escapeHtml(matchedPost.date)}</p>
      <p>${escapeHtml(matchedPost.summary)}</p>
      ${matchedPost.content || ''}
      <p><a href="/french-bulldog-breeding-blog">Back to OKC Frenchies Journal</a></p>
    </article></main></div>`;
  }

  const availablePups = PUPPIES_DATA.filter((d) => {
    const s = String(d.status || '').toLowerCase();
    return s === 'available' || s === 'pending' || s.includes('retained') || s.includes('co-own');
  });

  return `<div class="ssr-seo-fallback">${navHtml}<main>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(description)}</p>
    ${pathname.includes('stud') ? '' : `<section>
      <h2>Available French Bulldog &amp; Mini English Bulldog Puppies</h2>
      <ul>
        ${availablePups
          .map(
            (dog) =>
              `<li><a href="${escapeHtml(dogCanonicalUrl(dog).replace(SITE_URL, ''))}">${escapeHtml(dog.name)}</a> — ${escapeHtml(dog.breed)} (${escapeHtml(dog.gender)}, ${escapeHtml(dog.status)}): ${escapeHtml(dog.description || dog.dna)}</li>`
          )
          .join('')}
      </ul>
    </section>`}
    <section>
      <h2>Proven French Bulldog Stud Service</h2>
      <ul>
        ${STUDS_DATA.map(
          (stud) =>
            `<li><a href="/french-bulldog-stud-service/${escapeHtml(slugify(stud.name))}">${escapeHtml(stud.name)}</a> — ${escapeHtml(stud.description || stud.dna)}</li>`
        ).join('')}
      </ul>
    </section>
    <section>
      <h2>Breeder Genetics &amp; Care Guides</h2>
      <ul>
        ${BLOG_DATA.map(
          (post) =>
            `<li><a href="/french-bulldog-breeding-blog/${escapeHtml(post.id)}">${escapeHtml(post.title)}</a> — ${escapeHtml(post.summary)}</li>`
        ).join('')}
      </ul>
    </section>
  </main></div>`;
};

export default function handler(req, res) {
  try {
    const rawUrl = req.url || '/';
    const parsed = new URL(rawUrl, SITE_URL);
    const rewrittenPath =
      parsed.searchParams.get('__path') ||
      req.headers?.['x-matched-path'] ||
      req.headers?.['x-invoke-path'] ||
      parsed.pathname;
    const pathname = String(rewrittenPath || '/').replace(/\/+$/, '') || '/';

    const cleanSearchParams = new URLSearchParams(parsed.searchParams);
    cleanSearchParams.delete('__path');
    const cleanSearch = cleanSearchParams.toString() ? `?${cleanSearchParams.toString()}` : '';

    const isAdminStudio = pathname === '/social-studio' || pathname === '/admin/social-studio';
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    let title = meta.title;
    let description = meta.description;
    let image = meta.image;
    let canonical = meta.canonical || `${SITE_URL}${pathname}`;
    const pageUrl = `${SITE_URL}${pathname}${cleanSearch}`;

    // Support clean slug paths + legacy ?dog=Name
    const pathDogMatch = pathname.match(
      /^\/(?:puppies|studs|french-bulldog-puppies-for-sale|mini-english-bulldog-puppies-for-sale|mini-english-bulldogs|english-bulldog-puppies|french-bulldog-stud-service)\/([^/]+)$/i
    );
    const dogQuery = pathDogMatch ? decodeURIComponent(pathDogMatch[1]) : parsed.searchParams.get('dog');

    let matchedDog = null;
    if (dogQuery) {
      const q = dogQuery.toLowerCase();
      const allDogs = [...PUPPIES_DATA, ...STUDS_DATA];
      matchedDog =
        allDogs.find(
          (d) =>
            String(d.name || '').toLowerCase() === q ||
            slugify(d.name) === q ||
            String(d.id || '').toLowerCase() === q
        ) || null;
      if (matchedDog) {
        title = `Meet ${matchedDog.name} (${matchedDog.breed}) | OKC Frenchies`;
        description = `${matchedDog.status || matchedDog.type} • ${matchedDog.gender || ''} • ${matchedDog.dna}. ${matchedDog.description || 'Raised in-home in Oklahoma City. Text 405.300.8482.'}`.trim();
        image = `${SITE_URL}/og/dogs/${slugify(matchedDog.name)}.jpg?${OG_VER}`;
        canonical = dogCanonicalUrl(matchedDog);
      }
    }

    // Support clean blog slug paths + legacy ?post=id
    const pathPostMatch = pathname.match(/^\/(?:french-bulldog-breeding-blog|blog|journal)\/([^/]+)$/i);
    const postQuery = pathPostMatch ? decodeURIComponent(pathPostMatch[1]) : parsed.searchParams.get('post');

    let matchedPost = null;
    if (postQuery) {
      const q = postQuery.toLowerCase();
      matchedPost =
        BLOG_DATA.find(
          (p) =>
            String(p.id || '').toLowerCase() === q ||
            String(p.title || '').toLowerCase() === q
        ) || null;
      if (matchedPost) {
        title = `${matchedPost.title} | OKC Frenchies Journal`;
        description = matchedPost.summary || description;
        canonical = `${SITE_URL}/french-bulldog-breeding-blog/${String(matchedPost.id).toLowerCase()}`;
        if (matchedPost.image) {
          image = toAbsoluteUrl(matchedPost.image);
        }
      }
    }

    let html = INDEX_HTML;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonical)}">`);
    html = html.replace(/<meta name="title" content="[^"]*">/, `<meta name="title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(pageUrl)}">`);
    if (matchedPost) {
      html = html.replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">');
    }
    html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${escapeHtml(image)}">`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${escapeHtml(image)}">`);

    if (isAdminStudio) {
      html = html.replace(
        /<meta name="robots" content="[^"]*">/,
        '<meta name="robots" content="noindex, nofollow">'
      );
      html = html.replace(
        /<link rel="icon"[^>]*>/,
        '<link rel="icon" type="image/png" href="/studio-touch-icon.png?v=2">'
      );
      html = html.replace(
        /<link rel="apple-touch-icon"[^>]*>/,
        '<link rel="apple-touch-icon" sizes="180x180" href="/studio-touch-icon.png?v=2">'
      );
      html = html.replace(
        /<link rel="manifest"[^>]*>/,
        '<link rel="manifest" href="/studio.webmanifest">'
      );
      html = html.replace(
        /<meta name="apple-mobile-web-app-title"[^>]*>/,
        '<meta name="apple-mobile-web-app-title" content="OKC Studio">'
      );
    } else {
      const jsonLdTag = safeJsonLdScript(
        buildJsonLd({ pathname, canonical, title, description, matchedDog, matchedPost, meta })
      );
      html = html.replace('</head>', `${jsonLdTag}\n</head>`);

      const ssrHtml = buildSsrRootHtml({ title, description, matchedDog, matchedPost, pathname });
      html = html.replace('<div id="root"></div>', `<div id="root">${ssrHtml}</div>`);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).send(html);
  } catch (err) {
    console.error('api/page error:', err);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(INDEX_HTML);
  }
}
