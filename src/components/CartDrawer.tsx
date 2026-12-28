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
            className="relative z-10 w-full max-w-md h-full bg-[#FDFBF7] text-[#21130D] shadow-2xl border-l border-stone-200 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between bg-[#F8F5EE]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#BC5A36]" />
                <div>
                  <h2 className="font-serif text-xl font-bold leading-none">
                    Your Order
                  </h2>
                  <p className="text-xs text-[#6B554B] mt-1 tabular-nums">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="p-2 text-stone-500 hover:text-[#21130D] hover:bg-stone-200/60 rounded-xs transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-[#ECE5DC] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#BC5A36]/70" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#21130D] mb-1">
                    Your cart is empty
                  </h3>
                  <p className="text-xs text-[#6B554B] max-w-xs mb-6 leading-relaxed">
                    Browse our seasonal menu and add your favorite coffees, teas, or fresh pastries to send your order on WhatsApp.
                  </p>
                  <a
                    href="#menu"
                    onClick={closeCart}
                    className="px-5 py-2.5 bg-[#21130D] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#BC5A36] transition-colors"
                  >
                    Explore Menu
                  </a>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="divide-y divide-stone-200/80">
                    {entries.map(({ item, quantity }) => (
                      <div key={item.id} className="py-4 first:pt-0 flex gap-3.5 items-start">
                        <div className="w-16 h-16 rounded-xs overflow-hidden bg-stone-100 shrink-0 border border-stone-200/70">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-sm font-bold text-[#21130D] leading-snug">
                              {item.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-stone-400 hover:text-[#BC5A36] transition-colors p-0.5 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-xs text-[#6B554B] mt-0.5 tabular-nums">
                            ₹{item.price} each
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            {/* Quantity Stepper */}
                            <div className="inline-flex items-center border border-stone-300 rounded-xs bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-[#3D261C] hover:bg-[#F8F5EE] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-[#3D261C] hover:bg-[#F8F5EE] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif text-sm font-bold text-[#21130D] tabular-nums">
                              ₹{item.price * quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Details for WhatsApp Message */}
                  <div className="pt-4 border-t border-stone-200 space-y-3.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B554B]">
                      Order Details
                    </div>

                    {/* Order Type Segmented Control */}
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#ECE5DC]/80 rounded-xs">
                      {(['Takeaway', 'Dine-In', 'Delivery'] as OrderType[]).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          className={`py-2 text-xs font-semibold rounded-xs transition-colors ${
                            orderType === type
                              ? 'bg-[#21130D] text-white shadow-xs'
                              : 'text-[#3D261C] hover:bg-stone-200/70'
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
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F8F5EE] border border-stone-300 rounded-xs focus:outline-none focus:border-[#BC5A36]"
                    />

                    <input
                      type="text"
                      placeholder={detailPlaceholder}
                      value={detailNote}
                      onChange={(e) => setDetailNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F8F5EE] border border-stone-300 rounded-xs focus:outline-none focus:border-[#BC5A36]"
                    />

                    <textarea
                      rows={2}
                      placeholder="Special instructions (e.g. oat milk, less sweet)"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F8F5EE] border border-stone-300 rounded-xs focus:outline-none focus:border-[#BC5A36] resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary & WhatsApp Checkout */}
            {entries.length > 0 && (
              <div className="px-6 py-5 border-t border-stone-200 bg-[#F8F5EE] space-y-4">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#6B554B]">
                      Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#21130D] tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B554B]">
                    Inclusive of all local taxes. You’ll confirm your order directly on WhatsApp.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full py-3.5 px-4 bg-[#21130D] hover:bg-[#BC5A36] text-white text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Send Order on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-[11px] font-medium text-[#6B554B] hover:text-[#BC5A36] transition-colors"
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
