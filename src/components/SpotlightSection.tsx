import { ArrowRight, Coffee, Compass, MapPin, BookOpen, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/site';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './ImageWithFallback';

interface SpotlightSectionProps {
  onOpenFullMenu: () => void;
}

export function SpotlightSection({ onOpenFullMenu }: SpotlightSectionProps) {
  const { addItem, openCart } = useCart();

  // Pull signature items from siteConfig so they stay in sync with data
  const coffeeOfTheDay =
    siteConfig.menu.find((item) => item.id === 'c2') ?? siteConfig.menu[0];
  const featuredItem =
    siteConfig.menu.find((item) => item.id === 'c1') ?? siteConfig.menu[0];

  const quickActions = [
    {
      label: 'Order Coffee',
      icon: Coffee,
      onClick: onOpenFullMenu,
      href: undefined as string | undefined,
    },
    {
      label: 'Philosophy',
      icon: BookOpen,
      onClick: undefined as (() => void) | undefined,
      href: '#story',
    },
    {
      label: 'Atmosphere',
      icon: Compass,
      onClick: undefined as (() => void) | undefined,
      href: '#gallery',
    },
    {
      label: 'Visit Us',
      icon: MapPin,
      onClick: undefined as (() => void) | undefined,
      href: '#location',
    },
  ];

  return (
    <section className="py-14 md:py-20 bg-[#F6F1E7]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-6">
        {/* Top Row: Coffee of the Day + Featured Forest Green Card */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Coffee of the Day Card (Left) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#FFFDF9] border border-[#E6DEC8] rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 h-full">
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C68E47] mb-2">
                    Coffee of the Day
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1D241E] leading-tight mb-2">
                    {coffeeOfTheDay.name}
                  </h2>
                  <p className="text-sm text-[#686459] leading-relaxed line-clamp-3">
                    {coffeeOfTheDay.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="font-serif text-xl font-bold text-[#223826] tabular-nums">
                    ₹{coffeeOfTheDay.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      addItem(coffeeOfTheDay);
                      openCart();
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#223826] hover:text-[#C68E47] transition-colors group"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="w-full sm:w-44 aspect-[4/3] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFE9DC] shrink-0 border border-[#E6DEC8]/70">
                <ImageWithFallback
                  src={coffeeOfTheDay.image}
                  alt={coffeeOfTheDay.name}
                  fallbackTitle={coffeeOfTheDay.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Featured Forest Green Card (Right) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#223826] text-[#F6F1E7] rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            {/* Soft radial highlight */}
            <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#C68E47]/15 blur-2xl" />

            <div className="relative z-10 flex-1 flex flex-col justify-between h-full">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5B778] mb-2">
                  Featured Signature
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
                  {featuredItem.name}
                </h2>
                <p className="text-sm text-[#E9E2D4]/85 leading-relaxed line-clamp-2 mb-4">
                  Balanced. Smooth. Crafted for every slow morning.
                </p>
                <div className="font-serif text-2xl font-bold text-white tabular-nums mb-5">
                  ₹{featuredItem.price}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addItem(featuredItem);
                    openCart();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FFFDF9] text-[#223826] hover:bg-[#EFE9DC] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors shadow-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Order</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenFullMenu}
                  className="text-xs font-semibold text-[#E5B778] hover:text-white transition-colors px-2 py-1"
                >
                  See Full Menu →
                </button>
              </div>
            </div>

            <div className="relative z-10 w-full sm:w-44 aspect-[4/3] sm:aspect-[4/5] rounded-2xl overflow-hidden shrink-0 border border-white/10 shadow-lg">
              <ImageWithFallback
                src={featuredItem.image}
                alt={featuredItem.name}
                fallbackTitle={featuredItem.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 4 Quick-Action Rounded Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const tileClasses =
              'bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#223826]/30 rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-2xs hover:shadow-sm transition-all duration-200 group';

            const inner = (
              <>
                <div className="w-11 h-11 rounded-2xl bg-[#EFE9DC] text-[#223826] group-hover:bg-[#223826] group-hover:text-white transition-colors flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#1D241E]">
                  {action.label}
                </span>
              </>
            );

            if (action.onClick) {
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={action.onClick}
                  className={tileClasses}
                >
                  {inner}
                </button>
              );
            }

            return (
              <a key={action.label} href={action.href} className={tileClasses}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
