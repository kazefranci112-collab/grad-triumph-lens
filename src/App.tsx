import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Camera,
  CalendarBlank,
  CheckCircle,
  MusicNote,
  Clock,
  Book,
  Sparkle,
  Confetti,
} from "@phosphor-icons/react";
import { Toaster } from "sonner";
import FlyerCarousel from "./components/FlyerCarousel";
import PhotoCustomizer from "./components/PhotoCustomizer";
import BookingDetails from "./components/BookingDetails";

function App() {
  const [selectedFrame, setSelectedFrame] = useState("gold");
  const [selectedAvatar, setSelectedAvatar] = useState("cap1");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleUploadImage = useCallback((dataUrl: string) => {
    setUploadedImage(dataUrl);
  }, []);

  const slides = [
    // Slide 1: Cinematic Splash / Cover
    <div key="splash" className="flex flex-col items-center justify-center h-full px-6 py-12 text-center relative overflow-hidden">
      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 text-primary/10"
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <GraduationCap size={60} weight="thin" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 text-primary/10"
          animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Book size={50} weight="thin" />
        </motion.div>
        <motion.div
          className="absolute top-20 right-16 text-amber-500/10"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkle size={40} weight="fill" />
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-8 text-amber-500/10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Sparkle size={32} weight="fill" />
        </motion.div>
      </div>

      {/* Badge */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest mb-6"
      >
        <Camera size={14} weight="fill" />
        Class of 2026
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.3 }}
        className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground max-w-lg leading-tight"
      >
        Furaka Community School
        <span className="block text-primary mt-1">Graduation Photo Booth 2026</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-4 text-sm text-muted-foreground max-w-sm"
      >
        Preserve your graduation memories with premium photography packages, custom frames, and professional printing.
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        className="mt-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Swipe to explore</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center pt-1.5"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-primary"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </div>,

    // Slide 2: Interactive Packages & Live Receipt
    <div key="packages" className="h-full overflow-y-auto">
      <BookingDetails slide="packages" />
    </div>,

    // Slide 3: Memory Frame Customizer
    <div key="customizer" className="h-full overflow-y-auto">
      <div className="text-center pt-4 px-4">
        <h2 className="text-xl font-serif font-bold text-foreground">Memory Frame Customizer</h2>
        <p className="text-xs text-muted-foreground mt-1">Preview your graduation photo in a premium frame</p>
      </div>
      <PhotoCustomizer
        selectedFrame={selectedFrame}
        onFrameChange={setSelectedFrame}
        selectedAvatar={selectedAvatar}
        onAvatarChange={setSelectedAvatar}
        uploadedImage={uploadedImage}
        onUploadImage={handleUploadImage}
      />
    </div>,

    // Slide 4: Slot Availability & Booking Info
    <div key="booking" className="h-full overflow-y-auto">
      <BookingDetails slide="booking" />
    </div>,

    // Slide 5: Direct Contact & Handoff
    <div key="contact" className="h-full overflow-y-auto">
      <BookingDetails slide="contact" />
    </div>,
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Toaster
        position="top-center"
        richColors
        toastOptions={{
          style: {
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))",
          },
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Camera size={16} className="text-primary-foreground" weight="fill" />
            </div>
            <span className="text-sm font-bold font-serif text-foreground hidden sm:block">
              Furaka Grad 2026
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:flex items-center gap-1">
              <Clock size={12} />
              Limited Edition
            </span>
            <span className="flex items-center gap-1 text-primary">
              <CheckCircle size={12} weight="fill" />
              Book Now
            </span>
          </div>
        </div>
      </header>

      {/* Main carousel */}
      <main className="flex-1 max-w-4xl mx-auto w-full">
        <FlyerCarousel slides={slides} className="h-full" />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-3 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-[10px] text-muted-foreground">
          <span>&copy; 2026 Furaka Community School</span>
          <span className="flex items-center gap-1">
            <Confetti size={10} className="text-primary" />
            Celebrate your journey
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;