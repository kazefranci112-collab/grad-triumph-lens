import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Crown, Star, Sparkle, Wallet, Gift, WhatsappLogo, Phone, ArrowRight } from "@phosphor-icons/react";

const PACKAGES = [
  {
    id: "p1",
    name: "Digital Pass",
    price: 1200,
    originalPrice: 2500,
    icon: Star,
    color: "from-blue-400/20 to-blue-600/10",
    features: [
      "1 digital photo (high-res)",
      "Online gallery access",
      "Social media share link",
      "Class of 2026 digital stamp",
    ],
    popular: false,
  },
  {
    id: "p2",
    name: "Premium Print",
    price: 2000,
    originalPrice: 4000,
    icon: Crown,
    color: "from-primary/20 to-amber-700/10",
    features: [
      "2 printed 6x8 photos",
      "1 digital copy (high-res)",
      "Custom frame overlay",
      "Gold foil stamping",
      "Online gallery access",
    ],
    popular: true,
  },
  {
    id: "p3",
    name: "Elite Package",
    price: 12000,
    originalPrice: 18000,
    icon: Sparkle,
    color: "from-primary/30 to-amber-800/20",
    features: [
      "5 printed 8x10 photos",
      "3 digital copies (high-res)",
      "Premium 8x10 framed portrait",
      "Custom gold foil seal",
      "Class of 2026 commemorative card",
      "Priority booking & express service",
      "Online gallery with private link",
    ],
    popular: false,
  },
];

const ADDONS = [
  { id: "extra-digital", label: "Extra digital copy", price: 1000 },
  { id: "extra-print", label: "Extra printed copy", price: 400 },
  { id: "extra-frame", label: "Additional framed 8x10", price: 2500 },
  { id: "gold-foil", label: "Gold foil seal upgrade", price: 800 },
];

const TIME_SLOTS = [
  { id: "morning", label: "Morning Session", time: "8:00 AM - 10:30 AM" },
  { id: "midday", label: "Midday Session", time: "11:00 AM - 1:30 PM" },
  { id: "afternoon", label: "Afternoon Session", time: "2:00 PM - 4:30 PM" },
  { id: "evening", label: "Evening Session", time: "5:00 PM - 7:00 PM" },
];

interface BookingDetailsProps {
  slide: "packages" | "booking" | "contact";
}

export default function BookingDetails({ slide }: BookingDetailsProps) {
  const [selectedPackage, setSelectedPackage] = useState<string>("p2");
  const [quantities, setQuantities] = useState<Record<string, number>>({
    "extra-digital": 0,
    "extra-print": 0,
    "extra-frame": 0,
    "gold-foil": 0,
  });
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const pkg = PACKAGES.find((p) => p.id === selectedPackage)!;

  const addonTotal = useMemo(
    () =>
      ADDONS.reduce((sum, addon) => sum + addon.price * (quantities[addon.id] || 0), 0),
    [quantities]
  );

  const totalPrice = useMemo(() => pkg.price + addonTotal, [pkg.price, addonTotal]);

  const handleQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const formatPrice = (n: number) => `₦${n.toLocaleString()}`;

  const whatsappMessage = useMemo(() => {
    const lines = [
      "\u{1F393} *Furaka Community School - Graduation Photo Booth 2026*",
      "",
      `*Package:* ${pkg.name} (${formatPrice(pkg.price)})`,
    ];
    ADDONS.forEach((addon) => {
      if (quantities[addon.id] > 0) {
        lines.push(`*${addon.label}*: ${quantities[addon.id]} x ${formatPrice(addon.price)}`);
      }
    });
    if (addonTotal > 0) lines.push(`*Add-ons Total:* ${formatPrice(addonTotal)}`);
    lines.push(`*Total Price:* ${formatPrice(totalPrice)}`);
    if (selectedSlot) {
      const slot = TIME_SLOTS.find((s) => s.id === selectedSlot);
      if (slot) lines.push(`*Preferred Slot:* ${slot.label} (${slot.time})`);
    }
    if (name) lines.push(`*Name:* ${name}`);
    if (email) lines.push(`*Email:* ${email}`);
    lines.push("", "I'd like to book this package! \u{1F389}");
    const msg = lines.join(String.fromCharCode(10));
    return encodeURIComponent(msg);
  }, [pkg, quantities, addonTotal, totalPrice, selectedSlot, name, email]);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/2349077815393?text=${whatsappMessage}`, "_blank");
  };

  const handleCall = () => {
    window.open("tel:09077815393", "_blank");
  };

  if (slide === "packages") {
    return (
      <div className="flex flex-col gap-4 px-4 py-6 overflow-y-auto max-h-full">
        <div className="text-center mb-2">
          <h2 className="text-xl font-serif font-bold text-foreground">Choose Your Package</h2>
          <p className="text-xs text-muted-foreground mt-1">Graduation memories, beautifully preserved</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PACKAGES.map((p) => {
            const Icon = p.icon;
            const isSelected = selectedPackage === p.id;
            return (
              <motion.button
                key={p.id}
                layout
                onClick={() => setSelectedPackage(p.id)}
                className={`relative text-left p-4 rounded-xl border transition-all ${
                  isSelected
                    ? "border-primary bg-gradient-to-br " + p.color + " shadow-lg shadow-primary/10"
                    : "border-border bg-card/50 hover:border-muted-foreground/40"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {p.popular && (
                  <span className="absolute -top-2.5 right-3 bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Popular
                  </span>
                )}
                <Icon size={22} className="text-primary mb-2" weight={isSelected ? "fill" : "regular"} />
                <h3 className="text-sm font-bold">{p.name}</h3>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-lg font-serif font-bold text-primary">{formatPrice(p.price)}</span>
                  <span className="text-xs text-muted-foreground line-through">{formatPrice(p.originalPrice)}</span>
                </div>
                <ul className="mt-3 space-y-1">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                      <Check size={10} weight="bold" className="text-primary mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {isSelected && (
                  <div className="mt-3 pt-3 border-t border-primary/20 flex items-center gap-1 text-primary text-[10px] font-semibold">
                    <Check size={12} weight="bold" />
                    Selected
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Selected Package Add-ons */}
        <motion.div
          layout
          className="rounded-xl border border-border bg-card/50 p-4"
        >
          <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
            <Gift size={16} className="text-primary" />
            Customize Your {pkg.name}
          </h3>
          <div className="space-y-2">
            {ADDONS.map((addon) => (
              <div key={addon.id} className="flex items-center justify-between py-1.5">
                <div className="flex-1">
                  <p className="text-xs font-medium">{addon.label}</p>
                  <p className="text-[10px] text-muted-foreground">{formatPrice(addon.price)} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQty(addon.id, -1)}
                    disabled={!quantities[addon.id]}
                    className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-xs text-muted-foreground hover:border-primary hover:text-primary transition-all disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="w-5 text-center text-xs font-semibold">{quantities[addon.id]}</span>
                  <button
                    onClick={() => handleQty(addon.id, 1)}
                    className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-xs text-muted-foreground hover:border-primary hover:text-primary transition-all"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live Receipt */}
        <motion.div
          layout
          className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-4"
        >
          <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
            <Wallet size={16} className="text-primary" />
            Receipt Summary
          </h3>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{pkg.name}</span>
              <span className="font-medium">{formatPrice(pkg.price)}</span>
            </div>
            {ADDONS.map((addon) =>
              quantities[addon.id] > 0 ? (
                <div key={addon.id} className="flex justify-between text-muted-foreground">
                  <span>{addon.label} x{quantities[addon.id]}</span>
                  <span>{formatPrice(addon.price * quantities[addon.id])}</span>
                </div>
              ) : null
            )}
            <div className="flex justify-between pt-2 mt-2 border-t border-primary/20 font-bold text-sm">
              <span>Total</span>
              <span className="text-primary">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (slide === "booking") {
    return (
      <div className="flex flex-col gap-5 px-4 py-6 overflow-y-auto max-h-full">
        <div className="text-center mb-2">
          <h2 className="text-xl font-serif font-bold text-foreground">Book Your Session</h2>
          <p className="text-xs text-muted-foreground mt-1">Limited slots available - reserve yours now</p>
        </div>

        {/* Personal Info */}
        <div className="rounded-xl border border-border bg-card/50 p-4">
          <h3 className="text-sm font-bold mb-3">Your Details</h3>
          <div className="space-y-3">
            <div>
              <label className="text-[11px] font-medium text-muted-foreground mb-1 block">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-muted-foreground mb-1 block">Email (optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Time Slots */}
        <div className="rounded-xl border border-border bg-card/50 p-4">
          <h3 className="text-sm font-bold mb-3">Available Time Slots</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {TIME_SLOTS.map((slot) => {
              const isSelected = selectedSlot === slot.id;
              const isBooked = false;
              return (
                <button
                  key={slot.id}
                  disabled={isBooked}
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-muted-foreground/40"
                  } ${isBooked ? "opacity-40 line-through cursor-not-allowed" : ""}`}
                >
                  <span className="text-xs font-semibold">{slot.label}</span>
                  <span className="text-[10px] text-muted-foreground block mt-0.5">{slot.time}</span>
                  {isSelected && (
                    <span className="text-[10px] text-primary font-semibold mt-1 block">
                      <Check size={10} weight="bold" className="inline mr-1" />
                      Selected
                    </span>
                  )}
                  {isBooked && <span className="text-[10px] text-destructive font-medium mt-1 block">Booked</span>}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-muted-foreground mt-3 flex items-center gap-1">
            <Star size={10} className="text-primary" weight="fill" />
            Early booking recommended - popular slots fill quickly
          </p>
        </div>

        {/* Quick Summary */}
        <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-4">
          <h3 className="text-sm font-bold mb-2">Booking Summary</h3>
          <div className="text-xs space-y-1 text-muted-foreground">
            <p>Package: <span className="text-foreground font-medium">{pkg.name}</span></p>
            <p>Total: <span className="text-primary font-bold">{formatPrice(totalPrice)}</span></p>
            {selectedSlot && (
              <p>Slot: <span className="text-foreground">{TIME_SLOTS.find((s) => s.id === selectedSlot)?.label}</span></p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slide === "contact") {
    return (
      <div className="flex flex-col gap-5 px-4 py-6 justify-center items-center h-full">
        <div className="text-center mb-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center mx-auto mb-4">
            <Sparkle size={28} className="text-primary" weight="fill" />
          </div>
          <h2 className="text-xl font-serif font-bold text-foreground">Let's Capture Your Moment</h2>
          <p className="text-xs text-muted-foreground mt-2 max-w-sm mx-auto">
            Every graduation marks the beginning of a new journey. Let us preserve the memories beautifully.
          </p>
        </div>

        {/* Receipt Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-card/50 p-5"
        >
          <div className="text-center border-b border-border pb-3 mb-3">
            <h3 className="text-sm font-serif font-bold">Furaka Community School</h3>
            <p className="text-[10px] text-muted-foreground">Graduation Photo Booth 2026</p>
          </div>
          <div className="text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Package</span>
              <span className="font-medium">{pkg.name}</span>
            </div>
            {ADDONS.filter((a) => quantities[a.id] > 0).map((a) => (
              <div key={a.id} className="flex justify-between text-muted-foreground">
                <span>{a.label} x{quantities[a.id]}</span>
                <span>{formatPrice(a.price * quantities[a.id])}</span>
              </div>
            ))}
            {selectedSlot && (
              <div className="flex justify-between text-muted-foreground">
                <span>Time Slot</span>
                <span>{TIME_SLOTS.find((s) => s.id === selectedSlot)?.label}</span>
              </div>
            )}
            {name && (
              <div className="flex justify-between text-muted-foreground">
                <span>Name</span>
                <span>{name}</span>
              </div>
            )}
          </div>
          <div className="flex justify-between mt-3 pt-3 border-t border-border font-bold text-sm">
            <span>Total Due</span>
            <span className="text-primary">{formatPrice(totalPrice)}</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <div className="w-full max-w-sm space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsApp}
            className="w-full py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-all shadow-lg shadow-[#25D366]/20"
          >
            <WhatsappLogo size={20} weight="fill" />
            Book via WhatsApp
            <ArrowRight size={16} weight="bold" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCall}
            className="w-full py-3 rounded-xl border border-border text-foreground font-medium text-sm flex items-center justify-center gap-2 hover:border-primary/50 transition-all"
          >
            <Phone size={16} />
            Call 09077815393
          </motion.button>

          <p className="text-[10px] text-muted-foreground text-center">
            Your selections will be pre-filled in the WhatsApp message
          </p>
        </div>
      </div>
    );
  }

  return null;
}