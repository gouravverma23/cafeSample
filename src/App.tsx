import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SpotlightSection } from './components/SpotlightSection';
import { MenuSection } from './components/MenuSection';
import { MenuPage } from './components/MenuPage';
import { StorySection } from './components/StorySection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'menu'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#/menu' ? 'menu' : 'home'
  );

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(window.location.hash === '#/menu' ? 'menu' : 'home');
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openFullMenu = useCallback(() => {
    if (window.location.hash !== '#/menu') {
      window.location.hash = '#/menu';
    }
    setActivePage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback((sectionId?: string) => {
    if (window.location.hash === '#/menu') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActivePage('home');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#F6F1E7] text-[#1D241E] flex flex-col font-sans selection:bg-[#223826] selection:text-white">
        {/* Fixed Navigation */}
        <Navbar
          forceLight={activePage === 'menu'}
          onNavigateHome={goHome}
          onOpenFullMenu={openFullMenu}
        />

        {/* Main Page Landmark */}
        <main className="flex-1">
          {activePage === 'menu' ? (
            <MenuPage onBack={() => goHome()} />
          ) : (
            <>
              <Hero />
              <SpotlightSection onOpenFullMenu={openFullMenu} />
              <MenuSection onOpenFullMenu={openFullMenu} />
              <StorySection />
              <GallerySection />
              <ReviewsSection />
              <LocationContactSection />
            </>
          )}
        </main>

        {/* Footer */}
        <Footer />

        {/* Cart Drawer */}
        <CartDrawer />

        {/* Floating Customer Desk */}
        <FloatingWhatsApp />
      </div>
    </CartProvider>
  );
}
