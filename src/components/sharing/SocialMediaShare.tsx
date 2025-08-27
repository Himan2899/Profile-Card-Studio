import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Share2, Twitter, Linkedin, Facebook, Instagram, Link, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface SocialMediaShareProps {
  profileData: {
    name: string;
    tagline: string;
    avatar: string;
  };
}

export const SocialMediaShare = ({ profileData }: SocialMediaShareProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const generateShareUrl = () => {
    const baseUrl = window.location.origin;
    const params = new URLSearchParams({
      name: profileData.name || 'Profile',
      tagline: profileData.tagline || '',
      avatar: profileData.avatar || ''
    });
    return `${baseUrl}/shared?${params.toString()}`;
  };

  const shareText = `Check out ${profileData.name || 'this amazing'} profile! ${profileData.tagline || ''}`;
  const shareUrl = generateShareUrl();

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'hover:bg-blue-500/20 hover:text-blue-400',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'hover:bg-blue-600/20 hover:text-blue-500',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'hover:bg-blue-700/20 hover:text-blue-600',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
    },
    {
      name: 'Instagram',
      icon: Instagram,
      color: 'hover:bg-pink-500/20 hover:text-pink-400',
      url: '#', // Instagram doesn't support direct URL sharing
      action: 'copy',
    },
  ];

  const handleShare = (platform: typeof socialPlatforms[0]) => {
    if (platform.action === 'copy') {
      handleCopyToClipboard();
      toast({
        title: "Link Copied!",
        description: "Share this link on Instagram or any other platform.",
      });
    } else {
      window.open(platform.url, '_blank', 'width=600,height=400');
      toast({
        title: `Shared to ${platform.name}!`,
        description: "Your profile is being shared.",
      });
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
      toast({
        title: "Copied to Clipboard!",
        description: "Your profile link and message have been copied.",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profileData.name}'s Profile`,
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        console.log('Native share cancelled or failed');
      }
    } else {
      handleCopyToClipboard();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share Profile
        </Button>
      </DialogTrigger>
      
      <DialogContent className="glass border-primary/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Share Your Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Preview */}
          <div className="glass rounded-lg p-4 border border-primary/20">
            <div className="flex items-center gap-3 mb-2">
              {profileData.avatar && (
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <div>
                <h4 className="font-semibold text-foreground">
                  {profileData.name || 'Your Profile'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {profileData.tagline || 'Amazing profile card'}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground break-all">
              {shareUrl}
            </p>
          </div>

          {/* Social Platforms */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Share to Social Media</h4>
            <div className="grid grid-cols-2 gap-3">
              {socialPlatforms.map((platform) => (
                <motion.button
                  key={platform.name}
                  onClick={() => handleShare(platform)}
                  className={`flex items-center gap-3 p-3 rounded-lg glass border border-primary/20 hover:border-primary/40 transition-all ${platform.color}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <platform.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{platform.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Quick Actions</h4>
            <div className="flex gap-2">
              <Button
                onClick={handleCopyToClipboard}
                variant="outline"
                size="sm"
                className="flex-1 glass border-primary/20 hover:border-primary/40"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
              
              <Button
                onClick={handleNativeShare}
                variant="outline"
                size="sm"
                className="flex-1 glass border-primary/20 hover:border-primary/40"
              >
                <Share2 className="w-4 h-4 mr-2" />
                More Options
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};