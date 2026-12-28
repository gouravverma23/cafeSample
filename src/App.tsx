import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { StorySection } from './components/StorySection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#FDFBF7] text-[#21130D] flex flex-col font-sans selection:bg-[#BC5A36] selection:text-white">
        {/* Fixed Navigation */}
        <Navbar />

        {/* Main Page Landmark */}
        <main className="flex-1">
          <Hero />
          <MenuSection />
          <StorySection />
          <GallerySection />
          <ReviewsSection />
          <LocationContactSection />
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
