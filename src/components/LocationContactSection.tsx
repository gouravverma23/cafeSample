import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, MessageCircle, Send, Check } from 'lucide-react';
import { siteConfig } from '../config/site';

export function LocationContactSection() {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryGuests, setInquiryGuests] = useState('2');
  const [inquiryNote, setInquiryNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi ${siteConfig.name}! Table / Visit inquiry from *${inquiryName || 'Guest'}* for *${inquiryGuests} guests* on *${inquiryDate || 'Today'}*. Note: ${inquiryNote || 'None'}`;
    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="location" className="py-20 md:py-28 bg-[#EFE9DC]/65 border-t border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.14em] text-[#C68E47] font-semibold mb-2">
            Visit & Connect
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1D241E]">
            Pull up a chair. Stay a while.
          </h2>
          <p className="text-[#686459] text-sm sm:text-base mt-3 leading-relaxed">
            {siteConfig.location.description}
          </p>
        </div>

        {/* 2-Column Split: Info & Table Inquiry on Left, Google Maps on Right */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Details & Booking form */}
          <div className="lg:col-span-6 space-y-6">
            {/* Contact details cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Address */}
              <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-2xl p-5 flex gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-[#EFE9DC] text-[#223826] rounded-xl shrink-0 h-fit">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#1D241E] text-sm mb-1">
                    Our Address
                  </h4>
                  <p className="text-[#686459] text-xs leading-relaxed mb-2">
                    {siteConfig.contact.address}
                  </p>
                  <a
                    href={siteConfig.contact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#223826] hover:text-[#C68E47] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-2xl p-5 flex gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-[#EFE9DC] text-[#223826] rounded-xl shrink-0 h-fit">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#1D241E] text-sm mb-1">
                    Service Hours
                  </h4>
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="text-xs text-[#686459] mb-1.5 last:mb-0">
                      <div className="font-semibold text-[#1D241E]">{h.days}</div>
                      <div className="tabular-nums">{h.hours}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phone */}
              <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-2xl p-5 flex gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-[#EFE9DC] text-[#223826] rounded-xl shrink-0 h-fit">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#1D241E] text-sm mb-1">
                    Call Directly
                  </h4>
                  <p className="text-[#686459] text-xs mb-1.5">
                    For private cuppings or reservations.
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="text-xs font-semibold text-[#223826] hover:text-[#C68E47] transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-2xl p-5 flex gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-[#EFE9DC] text-[#223826] rounded-xl shrink-0 h-fit">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-serif font-bold text-[#1D241E] text-sm mb-1">
                    Concierge Desk
                  </h4>
                  <p className="text-[#686459] text-xs mb-1.5">
                    Events, media & catering inquiries.
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-xs font-semibold text-[#223826] hover:text-[#C68E47] transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Table / Reservation WhatsApp Messenger Box */}
            <div className="bg-[#FFFDF9] p-6 sm:p-8 rounded-3xl border border-[#E6DEC8] shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1D241E]">
                    Inquire About a Table or Event
                  </h4>
                  <p className="text-xs text-[#686459] mt-0.5">
                    Sends directly to our concierge team on WhatsApp for prompt response.
                  </p>
                </div>
                <MessageCircle className="w-6 h-6 text-[#25D366] shrink-0" />
              </div>

              <form onSubmit={handleQuickInquiry} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#686459] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#F6F1E7] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#686459] mb-1">
                      Number of Guests
                    </label>
                    <select
                      value={inquiryGuests}
                      onChange={(e) => setInquiryGuests(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#F6F1E7] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    >
                      <option value="1">1 person (Solo Coffee / Work)</option>
                      <option value="2">2 guests</option>
                      <option value="3-4">3–4 guests</option>
                      <option value="5+">5+ guests (Group table)</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#686459] mb-1">
                      Preferred Date & Time
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Tomorrow at 5:00 PM"
                      value={inquiryDate}
                      onChange={(e) => setInquiryDate(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#F6F1E7] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#686459] mb-1">
                      Any Note or Preferences
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Outdoor patio / Tasting flight"
                      value={inquiryNote}
                      onChange={(e) => setInquiryNote(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#F6F1E7] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#223826]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-[#223826] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#18291B] transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  {isSubmitted ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Inquiry Sent! Opening Chat...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#E5B778]" />
                      <span>Send Instant Inquiry via WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Google Maps Embed with Clean Rounded Framing */}
          <div className="lg:col-span-6 flex flex-col h-full">
            <div className="bg-[#FFFDF9] p-2.5 rounded-3xl border border-[#E6DEC8] shadow-sm">
              <div className="relative w-full h-[460px] rounded-2xl overflow-hidden bg-[#EFE9DC]">
                <iframe
                  title={`${siteConfig.name} Google Map Location`}
                  src={siteConfig.contact.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#686459] px-1">
              <span>GPS: {siteConfig.location.gps} ({siteConfig.location.shortLabel})</span>
              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#223826] hover:text-[#C68E47] hover:underline flex items-center gap-1"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
