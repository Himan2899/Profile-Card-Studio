import { motion } from "framer-motion";
import { CardTheme, defaultThemes } from "@/types/profile";
import { Check } from "lucide-react";

interface ThemeSelectorProps {
  selectedTheme: CardTheme;
  onThemeChange: (theme: CardTheme) => void;
}

export const ThemeSelector = ({ selectedTheme, onThemeChange }: ThemeSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Card Themes</h3>
      <div className="grid grid-cols-2 gap-3">
        {defaultThemes.map((theme) => (
          <motion.button
            key={theme.id}
            onClick={() => onThemeChange(theme)}
            className={`relative p-3 rounded-xl glass border-2 transition-all ${
              selectedTheme.id === theme.id
                ? 'border-primary/50 bg-primary/10'
                : 'border-primary/20 hover:border-primary/40'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`w-full h-16 rounded-lg mb-2 ${getThemePreviewStyles(theme)}`}>
              <div className="w-full h-full rounded-lg border border-white/20 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-white/30 border border-white/40" />
              </div>
            </div>
            
            <p className="text-xs font-medium text-foreground text-center">
              {theme.name}
            </p>
            
            {selectedTheme.id === theme.id && (
              <motion.div
                className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Check className="w-3 h-3 text-white" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const getThemePreviewStyles = (theme: CardTheme): string => {
  switch (theme.style) {
    case 'modern':
      return 'bg-gradient-to-br from-violet-500/30 to-cyan-500/30';
    case 'classic':
      return 'bg-gradient-to-br from-amber-500/30 to-orange-500/30';
    case 'minimal':
      return 'bg-gradient-to-br from-slate-400/30 to-slate-600/30';
    case 'gradient':
      return 'bg-gradient-to-br from-pink-500/30 to-violet-500/30';
    case 'neon':
      return 'bg-gradient-to-br from-green-400/30 to-blue-500/30';
    case 'retro':
      return 'bg-gradient-to-br from-purple-500/30 to-pink-500/30';
    default:
      return 'bg-gradient-to-br from-primary/30 to-accent/30';
  }
};