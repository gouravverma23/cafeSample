import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  forceLight?: boolean;
  onNavigateHome?: (sectionId?: string) => void;
  onOpenFullMenu?: () => void;
}

export function Navbar({
  forceLight = false,
  onNavigateHome,
  onOpenFullMenu,
}: NavbarProps) {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDarkHero, setIsOverDarkHero] = useState(!forceLight);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (forceLight) {
        setIsOverDarkHero(false);
        return;
      }
      const heroElem = document.getElementById('hero');
      if (heroElem) {
        const rect = heroElem.getBoundingClientRect();
        setIsOverDarkHero(rect.bottom > 80);
      } else {
        setIsOverDarkHero(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [forceLight]);

  const navLinks = [
    { label: 'Menu', href: '#menu', isMenuPage: true },
    { label: 'Philosophy', href: '#story', isMenuPage: false },
    { label: 'Atmosphere', href: '#gallery', isMenuPage: false },
    { label: 'Reviews', href: '#reviews', isMenuPage: false },
    { label: 'Location', href: '#location', isMenuPage: false },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof navLinks)[number]
  ) => {
    setMobileMenuOpen(false);
    if (link.isMenuPage && onOpenFullMenu) {
      e.preventDefault();
      onOpenFullMenu();
      return;
    }
    if (forceLight && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(link.href.replace('#', ''));
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (forceLight && onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const headerBgClass = isOverDarkHero
    ? isScrolled
      ? 'bg-[#1A0E0A]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-md'
      : 'bg-[#1A0E0A]/40 backdrop-blur-xs border-b border-white/5 py-4 sm:py-5'
    : isScrolled
      ? 'bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#E6DEC8] py-3 shadow-xs'
      : 'bg-[#F6F1E7]/85 backdrop-blur-xs border-b border-transparent py-4 sm:py-5';

  const logoColorClass = isOverDarkHero
    ? 'text-white hover:text-[#E5B778]'
    : 'text-[#223826] hover:text-[#C68E47]';

  const navLinkColorClass = isOverDarkHero
    ? 'text-white/80 hover:text-white'
    : 'text-[#1D241E]/80 hover:text-[#223826]';

  const underlineColorClass = isOverDarkHero ? 'bg-[#E5B778]' : 'bg-[#223826]';

  const buttonClass = isOverDarkHero
    ? 'bg-[#BC5A36] text-white hover:bg-[#9E4524]'
    : 'bg-[#223826] text-white hover:bg-[#18291B]';

  const hamburgerColorClass = isOverDarkHero ? 'text-white' : 'text-[#223826]';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <a
          href="#"
          onClick={handleLogoClick}
          className={`inline-flex items-center gap-2 font-serif text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors ${logoColorClass}`}
        >
          <BrandMark className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
          <span>{siteConfig.name}</span>
        </a>

        {/* Zone 2: Navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 group ${navLinkColorClass}`}
            >
              {link.label}
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 rounded-full transition-all duration-200 group-hover:w-full ${underlineColorClass}`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full border transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isOverDarkHero
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-[#E6DEC8] bg-[#FFFDF9] text-[#223826] hover:bg-[#EFE9DC]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span
                className={`ml-0.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full text-white text-[10px] font-bold tabular-nums leading-none ${
                  isOverDarkHero ? 'bg-[#BC5A36]' : 'bg-[#C68E47]'
                }`}
              >
                {totalItems}
              </span>
            )}
          </button>
          <a
            href={siteConfig.contact.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs ${buttonClass}`}
          >
            <span>Find Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            className={`relative p-2 rounded-full transition-colors ${hamburgerColorClass}`}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span
                className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full text-white text-[10px] font-bold tabular-nums leading-none ${
                  isOverDarkHero ? 'bg-[#BC5A36]' : 'bg-[#C68E47]'
                }`}
              >
                {totalItems}
              </span>
            )}
          </button>
          <a
            href={siteConfig.contact.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors ${buttonClass}`}
          >
            Find Us
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 transition-colors ${hamburgerColorClass}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-6 py-6 shadow-xl ${
            isOverDarkHero
              ? 'bg-[#1A0E0A] border-white/10 text-white'
              : 'bg-[#F6F1E7] border-[#E6DEC8] text-[#1D241E]'
          }`}
        >
          <nav className="flex flex-col gap-4 text-base font-serif">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`py-2 border-b transition-colors ${
                  isOverDarkHero
                    ? 'border-white/10 hover:text-[#E5B778]'
                    : 'border-[#E6DEC8] hover:text-[#223826]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 pt-4 flex flex-col gap-3">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                siteConfig.contact.whatsappPrefilledMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-center py-3 text-xs font-semibold uppercase tracking-widest text-white rounded-full transition-colors ${buttonClass}`}
            >
              Order on WhatsApp
            </a>
            <div
              className={`text-xs text-center pt-2 ${
                isOverDarkHero ? 'text-white/60' : 'text-[#686459]'
              }`}
            >
              Open Today: 08:00 AM – 09:30 PM
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
