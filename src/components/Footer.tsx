import { Instagram, Facebook, Star, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { siteConfig } from '../config/site';
import { BrandMark } from './BrandMark';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E3323] text-[#F6F1E7] pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand & Manifesto (4 cols) */}
          <div className="lg:col-span-4">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 font-serif text-2xl font-bold tracking-tight text-white mb-4 hover:text-[#E5B778] transition-colors"
            >
              <BrandMark className="w-7 h-7 text-[#E5B778]" />
              <span>{siteConfig.name}</span>
            </a>
            <p className="text-sm text-[#E9E2D4]/80 leading-relaxed max-w-sm mb-6">
              An artisanal specialty coffee house and micro-roastery celebrating single-origin shade-grown Indian beans, hand-laminated viennoiserie, and the quiet pleasure of slow mornings.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#C68E47] text-white transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#C68E47] text-white transition-colors"
                aria-label="Facebook page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#C68E47] text-white transition-colors"
                aria-label="Google reviews"
                title="Google Reviews"
              >
                <Star className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5B778] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider">
              <li>
                <a href="#hero" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#/menu" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Full Menu</a>
              </li>
              <li>
                <a href="#story" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Our Philosophy</a>
              </li>
              <li>
                <a href="#gallery" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Atmosphere</a>
              </li>
              <li>
                <a href="#reviews" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Guest Reviews</a>
              </li>
              <li>
                <a href="#location" className="text-[#E9E2D4]/80 hover:text-white transition-colors">Find Location</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5B778] mb-4">
              Service Hours
            </h4>
            <div className="space-y-3 text-xs text-[#E9E2D4]/85">
              {siteConfig.hours.map((h, i) => (
                <div key={i}>
                  <div className="font-semibold text-white">{h.days}</div>
                  <div className="tabular-nums text-[#E9E2D4]/75">{h.hours}</div>
                  <div className="text-[11px] text-[#E9E2D4]/60 italic">{h.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact & Directions (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5B778] mb-4">
              Concierge
            </h4>
            <div className="space-y-3 text-xs text-[#E9E2D4]/85">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-[#E5B778] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-[#E5B778] shrink-0" />
                <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-[#E5B778] shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors break-all">
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9E2D4]/70">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. Designed as an agency portfolio demonstration.
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
