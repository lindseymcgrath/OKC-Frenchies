const SITE_URL = 'https://okcfrenchies.com';

export interface DogSchemaInput {
  id?: string;
  name: string;
  status?: string;
  price?: string;
  description?: string;
  breed?: string;
  type?: string;
  dna?: string;
  image?: string;
}

export const slugifyDogName = (name: string): string =>
  String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const parseNumericPrice = (price?: string): number => {
  const num = Number(String(price || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 0;
};

export const toAbsoluteSchemaImageUrl = (
  pathOrUrl?: string,
  fallback = `${SITE_URL}/og/puppies.jpg?v=6`
): string => {
  if (!pathOrUrl) return fallback;
  return pathOrUrl.startsWith('http')
    ? pathOrUrl
    : `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
};

export const toSchemaAvailability = (status?: string): string => {
  const s = String(status || '').toLowerCase();
  if (s === 'available' || s === 'stud') return 'https://schema.org/InStock';
  if (s === 'pending') return 'https://schema.org/PreOrder';
  return 'https://schema.org/SoldOut';
};

export const getDogCanonicalUrl = (dog: DogSchemaInput): string => {
  const slug = slugifyDogName(dog.name);
  if (String(dog.type || '').toLowerCase() === 'stud') {
    return `${SITE_URL}/french-bulldog-stud-service/${slug}`;
  }
  const isMini = String(dog.breed || '').toLowerCase().includes('mini');
  const base = isMini
    ? `${SITE_URL}/mini-english-bulldog-puppies-for-sale`
    : `${SITE_URL}/french-bulldog-puppies-for-sale`;
  return `${base}/${slug}`;
};

export const buildDogProductSchema = (
  dog: DogSchemaInput,
  options?: {
    url?: string;
    name?: string;
    description?: string;
    includeContext?: boolean;
    fallbackImage?: string;
  }
): Record<string, any> | null => {
  const numericPrice = parseNumericPrice(dog.price);
  if (numericPrice <= 0) return null;

  const dogUrl = options?.url || getDogCanonicalUrl(dog);
  const slug = slugifyDogName(dog.name);
  const identifier = dog.id || slug;
  const fallbackDesc = `${dog.breed || 'French Bulldog'} ${dog.type || 'Puppy'} named ${dog.name}`;

  return {
    ...(options?.includeContext !== false ? { '@context': 'https://schema.org' } : {}),
    '@type': 'Product',
    name: options?.name || dog.name,
    url: dogUrl,
    image: toAbsoluteSchemaImageUrl(dog.image, options?.fallbackImage),
    description: options?.description || dog.description || fallbackDesc,
    sku: identifier,
    mpn: identifier,
    brand: {
      '@type': 'Brand',
      name: 'OKC Frenchies'
    },
    offers: {
      '@type': 'Offer',
      url: dogUrl,
      priceCurrency: 'USD',
      price: String(numericPrice),
      availability: toSchemaAvailability(dog.status),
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
