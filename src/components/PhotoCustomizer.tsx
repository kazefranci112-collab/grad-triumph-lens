import { useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Images,
  User,
  Star,
  Check,
  Sparkle,
  FrameCorners,
  ArrowClockwise,
} from "@phosphor-icons/react";

const FRAME_STYLES = [
  { id: "classic", label: "Classic", border: "border-4 border-primary" },
  { id: "gold", label: "Gold Luxe", border: "border-4 border-[#d4a843] shadow-[0_0_20px_rgba(212,168,67,0.3)]" },
  { id: "double", label: "Double Line", border: "border-2 border-primary border-double p-1 bg-transparent" },
  { id: "minimal", label: "Minimal", border: "border border-white/20" },
  { id: "vintage", label: "Vintage", border: "border-4 border-amber-800/60 sepia-[0.2]" },
  { id: "premium", label: "Premium", border: "border-[3px] border-primary glow-gold rounded-none" },
];

const AVATAR_PRESETS = [
  { id: "cap1", label: "Cap & Gown", emoji: "🎓" },
  { id: "cap2", label: "Diploma", emoji: "📜" },
  { id: "cap3", label: "Confetti", emoji: "🎉" },
  { id: "cap4", label: "Class Ring", emoji: "💍" },
  { id: "cap5", label: "Grad Cap", emoji: "🧑‍🎓" },
  { id: "cap6", label: "Star Grad", emoji: "⭐" },
];

interface PhotoCustomizerProps {
  selectedFrame: string;
  onFrameChange: (id: string) => void;
  selectedAvatar: string;
  onAvatarChange: (id: string) => void;
  uploadedImage: string | null;
  onUploadImage: (dataUrl: string) => void;
}

export default function PhotoCustomizer({
  selectedFrame,
  onFrameChange,
  selectedAvatar,
  onAvatarChange,
  uploadedImage,
  onUploadImage,
}: PhotoCustomizerProps) {
  const [activeTab, setActiveTab] = useState<"frame" | "avatar">("frame");

  const handleUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) onUploadImage(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const frame = FRAME_STYLES.find((f) => f.id === selectedFrame) || FRAME_STYLES[0];

  return (
    <div className="flex flex-col gap-6 h-full px-4 py-6">
      {/* Preview */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          layout
          className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-muted flex items-center justify-center"
        >
          <div className={`absolute inset-3 rounded-xl ${frame.border} z-10`} />
          {uploadedImage ? (
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center text-muted-foreground">
              <Images size={56} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">Upload your photo</p>
              <p className="text-xs mt-1">or choose an emoji avatar</p>
            </div>
          )}
          <div className="absolute top-3 right-3 z-20 flex gap-1">
            <span className="text-xs bg-background/70 backdrop-blur-sm px-2 py-0.5 rounded-full text-primary font-medium">
              2026
            </span>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-secondary/50 rounded-xl p-1">
        <button
          onClick={() => setActiveTab("frame")}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "frame"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FrameCorners size={16} className="inline mr-1.5 -mt-0.5" />
          Frame
        </button>
        <button
          onClick={() => setActiveTab("avatar")}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "avatar"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <User size={16} className="inline mr-1.5 -mt-0.5" />
          Avatar
        </button>
      </div>

      {/* Frame Options */}
      {activeTab === "frame" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-2"
        >
          {FRAME_STYLES.map((f) => (
            <button
              key={f.id}
              onClick={() => onFrameChange(f.id)}
              className={`relative py-3 px-2 rounded-xl text-xs font-medium transition-all border ${
                selectedFrame === f.id
                  ? "border-primary bg-primary/10 text-primary shadow-sm"
                  : "border-border text-muted-foreground hover:border-muted-foreground/50"
              }`}
            >
              {selectedFrame === f.id && (
                <Check
                  size={12}
                  weight="bold"
                  className="absolute top-1 right-1 text-primary"
                />
              )}
              {f.label}
            </button>
          ))}
        </motion.div>
      )}

      {/* Avatar Options */}
      {activeTab === "avatar" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-2"
        >
          {AVATAR_PRESETS.map((a) => (
            <button
              key={a.id}
              onClick={() => onAvatarChange(a.id)}
              className={`relative py-3 px-2 rounded-xl text-center transition-all border ${
                selectedAvatar === a.id
                  ? "border-primary bg-primary/10 text-primary shadow-sm"
                  : "border-border text-muted-foreground hover:border-muted-foreground/50"
              }`}
            >
              <span className="text-2xl block mb-1">{a.emoji}</span>
              <span className="text-[10px] font-medium">{a.label}</span>
              {selectedAvatar === a.id && (
                <Check
                  size={12}
                  weight="bold"
                  className="absolute top-1 right-1 text-primary"
                />
              )}
            </button>
          ))}
          <button
            onClick={handleUpload}
            className="py-3 px-2 rounded-xl border border-dashed border-border text-muted-foreground hover:border-primary/50 hover:text-primary transition-all text-center"
          >
            <Upload size={20} className="mx-auto mb-1" />
            <span className="text-[10px] font-medium">Upload</span>
          </button>
        </motion.div>
      )}

      {/* Upload button for frames tab */}
      {activeTab === "frame" && (
        <button
          onClick={handleUpload}
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-muted-foreground/30 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all text-sm"
        >
          <Upload size={18} />
          Upload your photo
        </button>
      )}
    </div>
  );
}