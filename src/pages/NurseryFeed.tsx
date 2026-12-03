import React from 'react';
import InstagramFeedSection from '../components/InstagramFeedSection';
import SEO from '../components/SEO';

const NurseryFeed: React.FC = () => {
  return (
    <>
      <SEO
        title="Live Nursery Feed & Instagram Reels (@okcfrenchies) | OKC Frenchies"
        description="Watch daily French Bulldog and Mini English Bulldog puppy Reels, raw + bovine plasma feedings, and Oklahoma City nursery updates synced live from @okcfrenchies."
        url="https://okcfrenchies.com/nursery-feed"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://okcfrenchies.com/'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Nursery Feed',
              item: 'https://okcfrenchies.com/nursery-feed'
            }
          ]
        }}
      />
      <InstagramFeedSection standalone />
    </>
  );
};

export default NurseryFeed;
