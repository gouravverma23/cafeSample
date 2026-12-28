import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  X,
  Plus,
  Minus,
  Sparkles,
  Check,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { siteConfig, MenuItem } from '../config/site';
import { ImageWithFallback } from './ImageWithFallback';
import { useCart } from '../context/CartContext';

type DietaryFilter = 'All' | 'Signature' | 'Vegan' | 'Vegetarian' | 'Contains Nuts';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface MenuPageProps {
  onBack: () => void;
}

export function MenuPage({ onBack }: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const { addItem, updateQuantity, getItemQuantity, openCart, totalItems } = useCart();

  const dietaryOptions: DietaryFilter[] = [
    'All',
    'Signature',
    'Vegan',
    'Vegetarian',
    'Contains Nuts',
  ];

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    activeCategory !== 'All' ||
    dietaryFilter !== 'All' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setDietaryFilter('All');
    setSortBy('featured');
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = siteConfig.menu.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;

      const matchesDietary =
        dietaryFilter === 'All'
          ? true
          : dietaryFilter === 'Signature'
            ? Boolean(item.isSignature)
            : item.dietary === dietaryFilter;

      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.originOrHighlight?.toLowerCase().includes(query) ?? false) ||
        (item.dietary?.toLowerCase().includes(query) ?? false);

      return matchesCategory && matchesDietary && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, activeCategory, dietaryFilter, sortBy]);

  return (
    <section className="min-h-screen bg-[#F6F1E7] pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Navigation & Title Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-[#EFE9DC] hover:bg-[#E6DEC8] text-[#223826] text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
            <div className="text-xs uppercase tracking-[0.14em] text-[#C68E47] font-semibold mb-1.5">
              {siteConfig.name} · Full Catalog
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1D241E]">
              Explore Our Menu
            </h1>
            <p className="text-sm sm:text-base text-[#686459] mt-2 max-w-xl leading-relaxed">
              Search and filter every single-origin brew, cold steep, house-laminated pastry, and artisanal bite.
            </p>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="self-start md:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#223826] hover:bg-[#18291B] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>View Cart</span>
            {totalItems > 0 && (
              <span className="ml-0.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-[#C68E47] text-white text-[10px] font-bold tabular-nums">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Sticky Filter & Search Toolbar */}
        <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-3xl p-4 sm:p-5 shadow-xs mb-8 space-y-4">
          {/* Search + Sort Row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#686459] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, pastries, matcha, sourdough..."
                className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#F6F1E7] border border-[#E6DEC8] text-sm text-[#1D241E] placeholder:text-[#686459]/75 focus:outline-none focus:border-[#223826] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#686459] hover:text-[#1D241E] hover:bg-[#E6DEC8]/60"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#686459] hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort menu items"
                className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#F6F1E7] border border-[#E6DEC8] text-xs font-semibold text-[#1D241E] focus:outline-none focus:border-[#223826] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Category Pill Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#223826] text-white shadow-xs'
                      : 'bg-[#F6F1E7] text-[#1D241E] border border-[#E6DEC8] hover:border-[#223826]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Dietary Chips + Count Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFE9DC]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#686459] mr-1">
                Filter:
              </span>
              {dietaryOptions.map((option) => {
                const isActive = dietaryFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDietaryFilter(option)}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-colors ${
                      isActive
                        ? 'bg-[#C68E47] text-white'
                        : 'bg-[#EFE9DC]/70 text-[#686459] hover:text-[#1D241E] hover:bg-[#EFE9DC]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#686459]">
              <span className="tabular-nums">
                Showing <strong className="text-[#1D241E]">{filteredItems.length}</strong> of{' '}
                {siteConfig.menu.length} items
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#223826] hover:text-[#C68E47] underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-3xl py-16 px-6 text-center shadow-xs">
            <div className="w-14 h-14 rounded-full bg-[#EFE9DC] flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-[#223826]/70" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#1D241E] mb-1">
              No items match your filters
            </h2>
            <p className="text-sm text-[#686459] max-w-sm mx-auto mb-6">
              Try clearing your search term or switching back to all categories and dietary tags.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-[#223826] hover:bg-[#18291B] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);
              return (
                <article
                  key={item.id}
                  className="group bg-[#FFFDF9] border border-[#E6DEC8] rounded-3xl p-4 flex flex-col hover:border-[#223826]/30 hover:shadow-md transition-all duration-300"
                >
                  {/* Rounded Product Image */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFE9DC] mb-4">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {item.isSignature && (
                      <div className="absolute top-3 left-3 bg-[#223826]/90 backdrop-blur-xs text-[#F6F1E7] text-[11px] font-medium px-3 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#E5B778]" />
                        <span>Signature</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="px-1 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#686459] mb-1.5">
                      <span className="font-semibold text-[#C68E47]">{item.category}</span>
                      {item.dietary && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.dietary}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1D241E] group-hover:text-[#223826] transition-colors">
                        {item.name}
                      </h2>
                      <span className="font-serif text-lg font-bold text-[#223826] tabular-nums whitespace-nowrap shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#686459] leading-relaxed mb-5 flex-1">
                      {item.description}
                    </p>

                    {/* Footer Actions */}
                    <div className="pt-3.5 border-t border-[#EFE9DC] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-xs font-semibold text-[#686459] hover:text-[#223826] transition-colors"
                      >
                        View Details
                      </button>

                      {qty > 0 ? (
                        <div className="inline-flex items-center bg-[#223826] text-white rounded-full overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, qty - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#18291B] transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(item)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#18291B] transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addItem(item)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#223826] hover:bg-[#18291B] rounded-full transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center text-xs text-[#686459]">
          Prices are inclusive of all local taxes. Alternative plant milks available on request at no extra charge.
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
