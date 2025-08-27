import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { toPng } from "html-to-image";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ExportButton = () => {
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const triggerConfetti = () => {
    // Multi-burst confetti effect
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#a855f7', '#ec4899', '#06b6d4', '#3b82f6', '#10b981']
      });

      confetti({
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#a855f7', '#ec4899', '#06b6d4', '#3b82f6', '#10b981']
      });
    }, 250);
  };

  const exportCard = async () => {
    setIsExporting(true);
    
    try {
      const cardElement = document.getElementById('profile-card');
      
      if (!cardElement) {
        throw new Error('Profile card not found');
      }

      // Create PNG with high quality
      const dataUrl = await toPng(cardElement, {
        quality: 1.0,
        pixelRatio: 2,
        backgroundColor: 'transparent',
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });

      // Create download link
      const link = document.createElement('a');
      link.download = 'profile-card.png';
      link.href = dataUrl;
      link.click();

      // Celebration effects
      triggerConfetti();
      
      toast({
        title: "🎉 Card Exported Successfully!",
        description: "Your beautiful profile card has been downloaded.",
      });

    } catch (error) {
      console.error('Export failed:', error);
      toast({
        title: "Export Failed",
        description: "There was an error exporting your card. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
    >
      <Button
        onClick={exportCard}
        disabled={isExporting}
        className="group relative overflow-hidden bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium px-8 py-3 rounded-xl shadow-glow transition-all duration-300 hover:shadow-aurora"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
        
        <div className="relative flex items-center gap-2">
          {isExporting ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 group-hover:animate-bounce" />
              <span>Export Card</span>
            </>
          )}
        </div>
      </Button>

      <motion.p
        className="text-xs text-muted-foreground text-center mt-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Click to download your card as PNG
      </motion.p>
    </motion.div>
  );
};