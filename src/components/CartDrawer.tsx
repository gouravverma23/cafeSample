import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../config/site';
import { ImageWithFallback } from './ImageWithFallback';

type OrderType = 'Dine-In' | 'Takeaway' | 'Delivery';

export function CartDrawer() {
  const {
    entries,
    isOpen,
    totalItems,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
    closeCart,
  } = useCart();

  const [orderType, setOrderType] = useState<OrderType>('Takeaway');
  const [customerName, setCustomerName] = useState('');
  const [detailNote, setDetailNote] = useState('');
  const [instructions, setInstructions] = useState('');

  // Close drawer with Escape key & lock background scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  const handleSendWhatsApp = () => {
    if (entries.length === 0) return;

    const itemLines = entries
      .map(
        (entry, index) =>
          `${index + 1}. *${entry.item.name}* × ${entry.quantity} — ₹${entry.item.price * entry.quantity}`
      )
      .join('\n');

    const lines: string[] = [
      `Hello *${siteConfig.name}*!`,
      `I'd like to place an order:`,
      '',
      itemLines,
      '',
      `*Total Items:* ${totalItems}`,
      `*Total Amount:* ₹${subtotal} (incl. taxes)`,
      '',
      `*Order Type:* ${orderType}`,
    ];

    if (customerName.trim()) {
      lines.push(`*Name:* ${customerName.trim()}`);
    }
    if (detailNote.trim()) {
      const label =
        orderType === 'Dine-In'
          ? 'Table No.'
          : orderType === 'Delivery'
            ? 'Delivery Address'
            : 'Pickup Time';
      lines.push(`*${label}:* ${detailNote.trim()}`);
    }
    if (instructions.trim()) {
      lines.push(`*Special Notes:* ${instructions.trim()}`);
    }

    lines.push('', 'Thank you!');

    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const detailPlaceholder =
    orderType === 'Dine-In'
      ? 'Table number (optional)'
      : orderType === 'Delivery'
        ? 'Your delivery address'
        : 'Preferred pickup time (e.g. 5:30 PM)';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Your order cart">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#21130D]/60 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 w-full max-w-md h-full bg-[#F6F1E7] text-[#1D241E] shadow-2xl border-l border-[#E6DEC8] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E6DEC8] flex items-center justify-between bg-[#EFE9DC]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#223826]" />
                <div>
                  <h2 className="font-serif text-xl font-bold leading-none text-[#1D241E]">
                    Your Order
                  </h2>
                  <p className="text-xs text-[#686459] mt-1 tabular-nums">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="p-2 text-[#686459] hover:text-[#1D241E] hover:bg-[#E6DEC8]/70 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-[#EFE9DC] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#223826]/70" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1D241E] mb-1">
                    Your cart is empty
                  </h3>
                  <p className="text-xs text-[#686459] max-w-xs mb-6 leading-relaxed">
                    Browse our seasonal menu and add your favorite coffees, teas, or fresh pastries to send your order on WhatsApp.
                  </p>
                  <a
                    href="#/menu"
                    onClick={closeCart}
                    className="px-6 py-2.5 bg-[#223826] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#18291B] transition-colors"
                  >
                    Explore Menu
                  </a>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-3">
                    {entries.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] flex gap-3.5 items-start shadow-2xs"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EFE9DC] shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-sm font-bold text-[#1D241E] leading-snug">
                              {item.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#686459]/70 hover:text-[#C68E47] transition-colors p-0.5 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-xs text-[#686459] mt-0.5 tabular-nums">
                            ₹{item.price} each
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            {/* Quantity Stepper */}
                            <div className="inline-flex items-center border border-[#E6DEC8] rounded-full bg-[#F6F1E7] overflow-hidden">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-[#223826] hover:bg-[#E6DEC8] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-[#223826] hover:bg-[#E6DEC8] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif text-sm font-bold text-[#223826] tabular-nums">
                              ₹{item.price * quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Details for WhatsApp Message */}
                  <div className="pt-4 border-t border-[#E6DEC8] space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#686459]">
                      Order Details
                    </div>

                    {/* Order Type Segmented Control */}
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFE9DC] rounded-full">
                      {(['Takeaway', 'Dine-In', 'Delivery'] as OrderType[]).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          className={`py-2 text-xs font-semibold rounded-full transition-colors ${
                            orderType === type
                              ? 'bg-[#223826] text-white shadow-xs'
                              : 'text-[#1D241E] hover:bg-[#E6DEC8]/70'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      placeholder="Your name (optional)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#FFFDF9] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    />

                    <input
                      type="text"
                      placeholder={detailPlaceholder}
                      value={detailNote}
                      onChange={(e) => setDetailNote(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#FFFDF9] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    />

                    <textarea
                      rows={2}
                      placeholder="Special instructions (e.g. oat milk, less sweet)"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#FFFDF9] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826] resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary & WhatsApp Checkout */}
            {entries.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E6DEC8] bg-[#EFE9DC] space-y-3.5">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#686459]">
                      Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#223826] tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#686459]">
                    Inclusive of all local taxes. You’ll confirm your order directly on WhatsApp.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full py-3.5 px-5 bg-[#223826] hover:bg-[#18291B] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Send Order on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-[11px] font-medium text-[#686459] hover:text-[#223826] transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
