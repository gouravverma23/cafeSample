import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Check,
  Sparkles,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { siteConfig, MenuItem } from '../config/site';
import { ImageWithFallback } from './ImageWithFallback';
import { useCart } from '../context/CartContext';

interface MenuSectionProps {
  onOpenFullMenu: () => void;
}

interface ParallaxProductCardProps {
  item: MenuItem;
  containerRef: React.RefObject<HTMLDivElement | null>;
  qty: number;
  onAdd: () => void;
  onDecrease: () => void;
  onDetails: () => void;
}

function ParallaxProductCard({
  item,
  containerRef,
  qty,
  onAdd,
  onDecrease,
  onDetails,
}: ParallaxProductCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  // Horizontal parallax: image glides smoothly inside its rounded frame as the card crosses the horizontal viewport
  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: cardRef,
    axis: 'x',
    offset: ['start end', 'end start'],
  });
  const imageX = useTransform(scrollXProgress, [0, 1], ['-18%', '18%']);

  return (
    <article
      ref={cardRef}
      className="snap-start shrink-0 w-[270px] sm:w-[295px] group bg-[#FFFDF9] border border-[#E6DEC8] rounded-3xl p-4 flex flex-col hover:border-[#223826]/30 hover:shadow-md transition-all duration-300"
    >
      {/* Product Imagery with Horizontal Parallax */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFE9DC] mb-4">
        <motion.div
          style={{ x: imageX }}
          className="absolute inset-y-0 -left-[30%] w-[160%] will-change-transform"
        >
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            fallbackTitle={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
        {item.isSignature && (
          <div className="absolute top-2.5 left-2.5 z-10 bg-[#223826]/90 backdrop-blur-xs text-[#F6F1E7] text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#E5B778]" />
            <span>Signature</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="px-1 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-[11px] text-[#686459] mb-1">
          <span className="font-semibold text-[#C68E47]">{item.category}</span>
          {item.dietary && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.dietary}</span>
            </>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3 className="font-serif text-lg font-bold text-[#1D241E] group-hover:text-[#223826] transition-colors line-clamp-1">
            {item.name}
          </h3>
          <span className="font-serif text-base font-bold text-[#223826] tabular-nums whitespace-nowrap shrink-0">
            ₹{item.price}
          </span>
        </div>

        <p className="text-[#686459] text-xs leading-relaxed mb-4 flex-1 line-clamp-2">
          {item.description}
        </p>

        {/* Bottom Cart Action */}
        <div className="pt-3 border-t border-[#EFE9DC] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onDetails}
            className="text-xs font-semibold text-[#686459] hover:text-[#223826] transition-colors"
          >
            Details
          </button>

          {qty > 0 ? (
            <div className="inline-flex items-center bg-[#223826] text-white rounded-full overflow-hidden">
              <button
                type="button"
                onClick={onDecrease}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-7 h-7 flex items-center justify-center hover:bg-[#18291B] transition-colors"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-xs font-semibold tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={onAdd}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-7 h-7 flex items-center justify-center hover:bg-[#18291B] transition-colors"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#223826] hover:bg-[#18291B] rounded-full transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function MenuSection({ onOpenFullMenu }: MenuSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { addItem, updateQuantity, getItemQuantity, openCart } = useCart();

  // Curated horizontal showcase (signature items first, up to 7 cards)
  const featuredItems = [
    ...siteConfig.menu.filter((item) => item.isSignature),
    ...siteConfig.menu.filter((item) => !item.isSignature),
  ].slice(0, 7);

  const scrollStrip = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 360);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="menu"
      className="py-16 md:py-24 bg-[#EFE9DC]/65 border-t border-b border-[#E6DEC8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.14em] text-[#C68E47] font-semibold mb-2">
              Seasonal Offerings
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1D241E] text-balance">
              Crafted for the discerning palate.
            </h2>
            <p className="text-[#686459] text-sm sm:text-base mt-3 leading-relaxed">
              Swipe through guest favorites, or open the full menu to search and filter every brew and bake.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end shrink-0">
            {/* Desktop Scroll Controls */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollStrip('left')}
                aria-label="Scroll products left"
                className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#223826]/40 text-[#223826] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip('right')}
                aria-label="Scroll products right"
                className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#223826]/40 text-[#223826] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenFullMenu}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#223826] hover:text-[#C68E47] transition-colors px-2 py-1 group"
            >
              <span>See all</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Left-to-Right Horizontal Product Card Strip */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-6 px-6 sm:mx-0 sm:px-0"
        >
          {featuredItems.map((item) => {
            const qty = getItemQuantity(item.id);
            return (
              <ParallaxProductCard
                key={item.id}
                item={item}
                containerRef={scrollRef}
                qty={qty}
                onAdd={() => addItem(item)}
                onDecrease={() => updateQuantity(item.id, qty - 1)}
                onDetails={() => setSelectedItem(item)}
              />
            );
          })}

          {/* Trailing "View All Menu" Card inside the strip */}
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="snap-start shrink-0 w-[230px] sm:w-[250px] rounded-3xl bg-[#223826] text-[#F6F1E7] p-6 flex flex-col items-center justify-center text-center gap-4 hover:bg-[#18291B] transition-colors shadow-sm group"
          >
            <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
              <ArrowRight className="w-5 h-5 text-[#E5B778] transition-transform group-hover:translate-x-0.5" />
            </div>
            <div>
              <div className="font-serif text-xl font-bold text-white mb-1">
                See Full Menu
              </div>
              <p className="text-xs text-[#E9E2D4]/80 leading-relaxed">
                Browse all {siteConfig.menu.length} items with search, filters & sorting.
              </p>
            </div>
          </button>
        </div>

        {/* Bottom Primary CTA Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#686459]">
            Prices are inclusive of all local taxes. Plant milks available on request.
          </span>
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#223826] hover:bg-[#18291B] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm shrink-0"
          >
            <span>View All Items & Search Menu</span>
            <ArrowRight className="w-4 h-4 text-[#E5B778]" />
          </button>
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D241E]/70 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#FFFDF9] max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border border-[#E6DEC8]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#EFE9DC]">
              <ImageWithFallback
                src={selectedItem.image}
                alt={selectedItem.name}
                fallbackTitle={selectedItem.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 bg-[#FFFDF9]/90 text-[#1D241E] w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-xs font-bold shadow-xs"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs uppercase tracking-wider text-[#C68E47] font-semibold mb-1">
                {selectedItem.category} {selectedItem.dietary && `· ${selectedItem.dietary}`}
              </div>
              <div className="flex justify-between items-baseline mb-3 gap-3">
                <h3 className="font-serif text-2xl font-bold text-[#1D241E]">
                  {selectedItem.name}
                </h3>
                <span className="font-serif text-2xl font-bold text-[#223826] tabular-nums shrink-0">
                  ₹{selectedItem.price}
                </span>
              </div>
              <p className="text-[#686459] text-sm leading-relaxed mb-5">
                {selectedItem.description}
              </p>
              {selectedItem.originOrHighlight && (
                <div className="bg-[#EFE9DC]/70 p-3.5 rounded-2xl text-xs text-[#1D241E] mb-6 flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#223826] shrink-0" />
                  <span>{selectedItem.originOrHighlight}</span>
                </div>
              )}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addItem(selectedItem);
                    setSelectedItem(null);
                    openCart();
                  }}
                  className="flex-1 py-3 px-5 bg-[#223826] hover:bg-[#18291B] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#E5B778]" />
                  <span>
                    {getItemQuantity(selectedItem.id) > 0
                      ? `Add Another (${getItemQuantity(selectedItem.id)} in cart)`
                      : 'Add to Cart'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="py-3 px-5 border border-[#E6DEC8] text-[#1D241E] text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#EFE9DC]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
