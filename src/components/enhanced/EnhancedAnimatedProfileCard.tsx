import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ProfileData } from "@/types/profile";
import { ExternalLink, Github, Linkedin, Twitter, Instagram, Globe } from "lucide-react";

interface EnhancedAnimatedProfileCardProps {
  data: ProfileData;
}

export const EnhancedAnimatedProfileCard = ({ data }: EnhancedAnimatedProfileCardProps) => {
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

  const getCardStyles = () => {
    const { theme, customization } = data;
    
    const baseStyles = "relative w-80 h-96 rounded-3xl p-8 flex flex-col items-center justify-center text-center overflow-hidden";
    
    // Theme-based styles
    let themeStyles = "";
    switch (theme.style) {
      case 'modern':
        themeStyles = "glass-card";
        break;
      case 'classic':
        themeStyles = "bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30";
        break;
      case 'minimal':
        themeStyles = "bg-white/5 border border-white/10";
        break;
      case 'gradient':
        themeStyles = "bg-gradient-to-br from-pink-500/20 to-violet-500/20 border border-pink-500/30";
        break;
      case 'neon':
        themeStyles = "bg-black/20 border-2 border-green-400/50 shadow-[0_0_30px_rgba(34,197,94,0.3)]";
        break;
      case 'retro':
        themeStyles = "bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/40";
        break;
      default:
        themeStyles = "glass-card";
    }

    return `${baseStyles} ${themeStyles}`;
  };

  const getAnimationIntensity = () => {
    switch (data.customization.animationStyle) {
      case 'subtle':
        return { hover: 1.02, duration: 0.3 };
      case 'moderate':
        return { hover: 1.05, duration: 0.2 };
      case 'dynamic':
        return { hover: 1.08, duration: 0.15 };
      case 'extreme':
        return { hover: 1.12, duration: 0.1 };
      default:
        return { hover: 1.05, duration: 0.2 };
    }
  };

  const animationSettings = getAnimationIntensity();

  const getBorderRadius = () => {
    switch (data.customization.borderRadius) {
      case 'none': return 'rounded-none';
      case 'small': return 'rounded-lg';
      case 'medium': return 'rounded-xl';
      case 'large': return 'rounded-3xl';
      case 'full': return 'rounded-full';
      default: return 'rounded-3xl';
    }
  };

  const getFontSize = () => {
    switch (data.customization.fontSize) {
      case 'small': return { name: 'text-xl', tagline: 'text-xs' };
      case 'medium': return { name: 'text-2xl', tagline: 'text-sm' };
      case 'large': return { name: 'text-3xl', tagline: 'text-base' };
      default: return { name: 'text-2xl', tagline: 'text-sm' };
    }
  };

  const fontSizes = getFontSize();

  const socialIcons = {
    website: Globe,
    linkedin: Linkedin,
    twitter: Twitter,
    github: Github,
    instagram: Instagram,
  };

  return (
    <motion.div
      id="profile-card"
      className={getCardStyles()}
      style={{
        fontFamily: data.customization.fontFamily,
        '--primary-color': data.customization.primaryColor,
        '--secondary-color': data.customization.secondaryColor,
        '--bg-color': data.customization.backgroundColor,
      } as any}
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
      whileHover={{
        scale: animationSettings.hover,
        boxShadow: data.customization.showGlow 
          ? `0 0 60px ${data.customization.primaryColor}80`
          : undefined
      }}
    >
      {/* Animated border glow */}
      {data.customization.showGlow && (
        <div 
          className={`absolute inset-0 ${getBorderRadius()} border-2 animate-glow-pulse`}
          style={{ borderColor: `${data.customization.primaryColor}50` }}
        />
      )}
      
      {/* Floating particles inside card */}
      {data.customization.showParticles && (
        <div className="absolute inset-0">
          {Array.from({ length: 6 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: `${data.customization.secondaryColor}80`,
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
      )}

      {/* Avatar */}
      <motion.div
        className="relative mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <div 
          className={`w-24 h-24 ${getBorderRadius()} overflow-hidden border-4 shadow-glow`}
          style={{ borderColor: `${data.customization.primaryColor}80` }}
        >
          {data.avatar ? (
            <img
              src={data.avatar}
              alt={data.name || "Avatar"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div 
              className="w-full h-full flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${data.customization.primaryColor}, ${data.customization.secondaryColor})`
              }}
            >
              <span className="text-2xl font-bold text-white">
                {data.name ? data.name[0].toUpperCase() : "?"}
              </span>
            </div>
          )}
        </div>
        
        {/* Avatar glow ring */}
        {data.customization.showGlow && (
          <div 
            className={`absolute inset-0 ${getBorderRadius()} border-2 animate-pulse`}
            style={{ borderColor: `${data.customization.secondaryColor}60` }}
          />
        )}
      </motion.div>

      {/* Name */}
      <motion.h2
        className={`${fontSizes.name} font-bold mb-4 bg-clip-text text-transparent`}
        style={{
          backgroundImage: `linear-gradient(135deg, ${data.customization.primaryColor}, ${data.customization.secondaryColor})`
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {data.name || "Your Name"}
      </motion.h2>

      {/* Tagline with typewriter effect */}
      <motion.div
        className="text-muted-foreground min-h-[3rem] flex items-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span className={`${fontSizes.tagline} leading-relaxed`}>
          {displayedTagline || (data.tagline ? "" : "Your amazing tagline here...")}
          {data.tagline && displayedTagline.length < data.tagline.length && (
            <span className="animate-pulse">|</span>
          )}
        </span>
      </motion.div>

      {/* Social Links */}
      {data.socialLinks && Object.entries(data.socialLinks).some(([_, url]) => url) && (
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {Object.entries(data.socialLinks).map(([platform, url]) => {
            if (!url) return null;
            const Icon = socialIcons[platform as keyof typeof socialIcons];
            return (
              <motion.a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass border border-primary/20 hover:border-primary/40 transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" style={{ color: data.customization.primaryColor }} />
              </motion.a>
            );
          })}
        </motion.div>
      )}

      {/* Decorative elements */}
      {data.customization.showParticles && (
        <>
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 rounded-full border-2"
            style={{ borderColor: `${data.customization.secondaryColor}50` }}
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
            className="absolute bottom-4 left-4 w-6 h-6 rounded-full"
            style={{ backgroundColor: `${data.customization.primaryColor}30` }}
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
        </>
      )}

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