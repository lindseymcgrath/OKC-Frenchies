import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

const TRACKING_ID = "G-16ZND7ECLT";
ReactGA.initialize(TRACKING_ID);

const AnalyticsTracker = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname + location.search });
  }, [location.pathname, location.search]);
  return null;
};
// These remain './' because the folders moved WITH App.tsx into /src
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Puppies from './pages/Puppies';
import Studs from './pages/Studs';
import Blog from './pages/Blog';
import Inquiry from './pages/Inquiry';
import Protocol from './pages/Protocol';
import Genetics from './pages/Genetics';
import Footer from './components/Footer';
import KennelKingPrivacy from './pages/KennelKingPrivacy';
import KennelKingSupport from './pages/KennelKingSupport';
import KennelKingDataDeletion from './pages/KennelKingDataDeletion';
import Application from './pages/Application';
import BuyerEducation from './pages/BuyerEducation';
import BreedComparison from './pages/BreedComparison';
import DeliveryAreas from './pages/DeliveryAreas';
import LeaveReview from './pages/LeaveReview';
import NurseryFeed from './pages/NurseryFeed';

const SocialStudio = lazy(() => import('./pages/SocialStudio'));
const ReproductionLab = lazy(() => import('./pages/ReproductionLab'));

const AppShell: React.FC = () => {
  const location = useLocation();
  const isStudioRoute =
    location.pathname.startsWith('/social-studio') ||
    location.pathname.startsWith('/admin/social-studio');

  return (
    <div
      className={
        isStudioRoute
          ? 'h-[100dvh] overflow-hidden bg-[#EFECE3] text-[#1C2621] selection:bg-[#2E5A44] selection:text-white font-sans'
          : 'min-h-screen bg-[#F6F4EE] text-[#1C2621] selection:bg-[#2E5A44] selection:text-white font-sans'
      }
    >
      {!isStudioRoute && <Navbar />}
      <main className={isStudioRoute ? 'h-full overflow-hidden' : 'min-h-screen'}>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#F6F4EE] text-[#2E5A44] font-sans font-bold text-sm">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />

            {/* 🍎 App Store Mandatory Pages (Orphan pages) */}
            <Route path="/kennel-king-privacy" element={<KennelKingPrivacy />} />
            <Route path="/kennel-king-support" element={<KennelKingSupport />} />
            <Route path="/kennel-king-data-deletion" element={<KennelKingDataDeletion />} />

            {/* 🎯 SEO Long-Tail Slugs - Keep these for Vercel/Google indexing */}
            <Route path="/french-bulldog-puppies-for-sale" element={<Puppies />} />
            <Route path="/mini-english-bulldog-puppies-for-sale" element={<Puppies initialBreed="Mini English Bulldog" />} />
            <Route path="/mini-english-bulldog-puppies-for-sale/:dogSlug" element={<Puppies initialBreed="Mini English Bulldog" />} />
            <Route path="/mini-english-bulldogs" element={<Puppies initialBreed="Mini English Bulldog" />} />
            <Route path="/english-bulldog-puppies" element={<Puppies initialBreed="Mini English Bulldog" />} />
            <Route path="/french-bulldogs" element={<Puppies initialBreed="French Bulldog" />} />
            <Route path="/frenchies" element={<Puppies initialBreed="French Bulldog" />} />
            <Route path="/french-bulldog-stud-service" element={<Studs />} />
            <Route path="/french-bulldog-breeding-blog" element={<Blog />} />
            <Route path="/french-bulldog-breeding-blog/:postSlug" element={<Blog />} />
            <Route path="/french-bulldog-coat-color-genetics" element={<Genetics />} />
            <Route path="/french-bulldog-breeding-protocol" element={<Protocol />} />
            <Route path="/reproduction" element={<ReproductionLab />} />
            <Route path="/breeder-lab" element={<ReproductionLab />} />
            <Route path="/theriogenology" element={<ReproductionLab />} />
            <Route path="/buyer-education" element={<BuyerEducation />} />
            <Route path="/scam-prevention-checklist" element={<BuyerEducation initialSection="scam-prevention" />} />
            <Route path="/french-bulldog-vs-mini-english-bulldog" element={<BreedComparison />} />
            <Route path="/english-bulldog-vs-french-bulldog" element={<BreedComparison />} />
            <Route path="/flight-nanny-delivery" element={<DeliveryAreas />} />
            <Route path="/oklahoma-city-bulldog-breeder" element={<DeliveryAreas />} />
            <Route path="/nationwide-puppy-delivery" element={<DeliveryAreas />} />
            <Route path="/reviews" element={<LeaveReview />} />
            <Route path="/review" element={<LeaveReview />} />
            <Route path="/leave-a-review" element={<LeaveReview />} />
            <Route path="/nursery-feed" element={<NurseryFeed />} />
            <Route path="/instagram" element={<NurseryFeed />} />
            <Route path="/social-feed" element={<NurseryFeed />} />
            <Route path="/application" element={<Application />} />
            <Route path="/puppy-inquiry-form" element={<Inquiry />} />
            <Route path="/social-studio" element={<SocialStudio />} />
            <Route path="/admin/social-studio" element={<SocialStudio />} />

            {/* 🔗 Legacy Redirects & Direct Dog Modal Links */}
            <Route path="/puppies" element={<Puppies />} />
            <Route path="/puppies-for-sale" element={<Puppies />} />
            <Route path="/puppies/:dogSlug" element={<Puppies />} />
            <Route path="/french-bulldog-puppies-for-sale/:dogSlug" element={<Puppies />} />
            <Route path="/studs" element={<Studs />} />
            <Route path="/studs/:dogSlug" element={<Studs />} />
            <Route path="/french-bulldog-stud-service/:dogSlug" element={<Studs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:postSlug" element={<Blog />} />
            <Route path="/journal" element={<Blog />} />
            <Route path="/protocol" element={<Protocol />} />
            <Route path="/genetics" element={<Genetics />} />
            <Route path="/inquiry" element={<Inquiry />} />
          </Routes>
        </Suspense>
      </main>
      {!isStudioRoute && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AnalyticsTracker />
      {/* 🖨️ Print Styles Preserved */}
      <style>{`
        @media print {
          nav, footer, button, input, .print\\:hidden, .no-scrollbar { display: none !important; }
          body, html, main { background: white !important; color: #0f172a !important; margin: 0 !important; padding: 0 !important; }
          .max-w-6xl { max-width: 100% !important; padding: 0 !important; margin: 0 !important; border: none !important; }
          .space-y-2 > div { background: #f8fafc !important; border: 1px solid #e2e8f0 !important; page-break-inside: avoid !important; break-inside: avoid !important; margin-bottom: 12px !important; display: flex !important; flex-direction: row !important; color: black !important; }
          img { max-width: 100px !important; }
          h2, h4 { color: #0f172a !important; }
          .text-luxury-teal { color: #0d9488 !important; font-weight: 700 !important; }
          .max-w-6xl::after { content: "Genetic Analysis provided by OKC Frenchies Analysis Pro. Theoretical estimates only."; display: block; text-align: center; font-size: 8pt; color: #94a3b8; margin-top: 20px; }
        }
      `}</style>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;