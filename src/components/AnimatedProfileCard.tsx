import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface ProfileData {
  name: string;
  tagline: string;
  avatar: string;
}

interface AnimatedProfileCardProps {
  data: ProfileData;
}

export const AnimatedProfileCard = ({ data }: AnimatedProfileCardProps) => {
  const [displayedTagline, setDisplayedTagline] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);

  // Typewriter effect for tagline
  useEffect(() => {
    if (data.tagline && taglineIndex < data.tagline.length) {
      const timeout = setTimeout(() => {
        setDisplayedTagline(data.tagline.slice(0, taglineIndex + 1));
        setTaglineIndex(taglineIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (!data.tagline) {
      setDisplayedTagline("");
      setTaglineIndex(0);
    }
  }, [data.tagline, taglineIndex]);

  // Reset typewriter when tagline changes
  useEffect(() => {
    setDisplayedTagline("");
    setTaglineIndex(0);
  }, [data.tagline]);

  return (
    <motion.div
      id="profile-card"
      className="relative w-80 h-96 glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center overflow-hidden"
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 60px hsl(var(--primary) / 0.8)"
      }}
    >
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-3xl border-2 border-primary/30 animate-glow-pulse" />
      
      {/* Floating particles inside card */}
      <div className="absolute inset-0">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-accent/50 rounded-full"
            style={{
              left: `${20 + i * 12}%`,
              top: `${30 + (i % 3) * 20}%`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      {/* Avatar */}
      <motion.div
        className="relative mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/50 shadow-glow">
          {data.avatar ? (
            <img
              src={data.avatar}
              alt={data.name || "Avatar"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">
                {data.name ? data.name[0].toUpperCase() : "?"}
              </span>
            </div>
          )}
        </div>
        
        {/* Avatar glow ring */}
        <div className="absolute inset-0 rounded-full border-2 border-accent/40 animate-pulse" />
      </motion.div>

      {/* Name */}
      <motion.h2
        className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {data.name || "Your Name"}
      </motion.h2>

      {/* Tagline with typewriter effect */}
      <motion.div
        className="text-muted-foreground min-h-[3rem] flex items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span className="text-sm leading-relaxed">
          {displayedTagline || (data.tagline ? "" : "Your amazing tagline here...")}
          {data.tagline && displayedTagline.length < data.tagline.length && (
            <span className="animate-pulse">|</span>
          )}
        </span>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-accent/30"
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{
          rotate: { duration: 10, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity }
        }}
      />

      <motion.div
        className="absolute bottom-4 left-4 w-6 h-6 rounded-full bg-primary/20"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 1
        }}
      />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>
    </motion.div>
  );
};