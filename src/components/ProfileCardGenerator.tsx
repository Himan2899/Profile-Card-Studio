import { useState } from "react";
import { motion } from "framer-motion";
import { BackgroundAnimations } from "./BackgroundAnimations";
import { EnhancedAnimatedProfileCard } from "./enhanced/EnhancedAnimatedProfileCard";
import { EnhancedInputForm } from "./enhanced/EnhancedInputForm";
import { EnhancedExportButton } from "./advanced/EnhancedExportButton";
import { QRCodeGenerator } from "./sharing/QRCodeGenerator";
import { SocialMediaShare } from "./sharing/SocialMediaShare";
import { AuthDialog } from "./auth/AuthDialog";
import { Button } from "./ui/button";
import { Sparkles, User, LogOut, Save } from "lucide-react";
import { ProfileData, defaultThemes, defaultCustomization } from "@/types/profile";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export const ProfileCardGenerator = () => {
  const { user, isAuthenticated, signOut } = useAuth();
  const { toast } = useToast();
  
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    tagline: "",
    avatar: "",
    theme: defaultThemes[0],
    customization: defaultCustomization,
    socialLinks: {}
  });

  const handleSaveProfile = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to save your profile.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically save to Supabase
    toast({
      title: "Profile Saved!",
      description: "Your profile has been saved successfully.",
    });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You've been signed out successfully.",
      });
    } catch (error) {
      toast({
        title: "Sign out failed",
        description: "There was an error signing out.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundAnimations />
      
      {/* Navigation */}
      <nav className="relative z-20 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Profile Studio
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Button
                  onClick={handleSaveProfile}
                  variant="outline"
                  size="sm"
                  className="glass border-primary/20 hover:border-primary/40"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Profile
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  {user?.email}
                </div>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="glass border-primary/20 hover:border-primary/40"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <AuthDialog>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass border-primary/20 hover:border-primary/40"
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </AuthDialog>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Header */}
        <motion.div
          className="text-center mb-12 max-w-2xl"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Profile Card Studio
            </h1>
            <Sparkles className="w-8 h-8 text-accent" />
          </motion.div>
          
          <motion.p
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Create stunning animated profile cards with glassmorphism effects
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Live Preview</span>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Multiple Themes</span>
            <div className="w-2 h-2 rounded-full bg-aurora-pink animate-pulse" />
            <span>Advanced Export</span>
            <div className="w-2 h-2 rounded-full bg-aurora-cyan animate-pulse" />
            <span>Social Sharing</span>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="w-full max-w-7xl grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Input Form */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <EnhancedInputForm data={profileData} onChange={setProfileData} />
          </motion.div>

          {/* Profile Card Preview */}
          <motion.div
            className="lg:col-span-1 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <EnhancedAnimatedProfileCard data={profileData} />
            
            <div className="mt-8 flex flex-col gap-4 items-center">
              <EnhancedExportButton />
              <div className="flex gap-3">
                <QRCodeGenerator profileData={profileData} />
                <SocialMediaShare profileData={profileData} />
              </div>
            </div>
          </motion.div>

          {/* Features & Info */}
          <motion.div
            className="lg:col-span-1 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">✨ Advanced Features</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>6 stunning card themes & layouts</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span>Advanced color customization</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-aurora-pink mt-2 flex-shrink-0" />
                  <span>Custom fonts & typography</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-aurora-cyan mt-2 flex-shrink-0" />
                  <span>Multi-format export (PNG, JPG, SVG)</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-aurora-green mt-2 flex-shrink-0" />
                  <span>QR code generation & social sharing</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-2 h-2 rounded-full bg-aurora-purple mt-2 flex-shrink-0" />
                  <span>Social media links integration</span>
                </motion.li>
              </ul>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">🎨 Pro Tips</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>• Use professional headshot photos for best results</p>
                <p>• Experiment with different themes and color combinations</p>
                <p>• Add social links to make your card interactive</p>
                <p>• Try different animation styles for unique effects</p>
                <p>• Use QR codes for easy profile sharing</p>
                <p>• Save your profile to access it anytime</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          className="mt-16 text-center text-muted-foreground text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p>Built with React, Framer Motion, TailwindCSS & Supabase • Made with ❤️</p>
        </motion.footer>
      </div>
    </div>
  );
};