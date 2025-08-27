import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QrCode, Download, Share2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRCodeGeneratorProps {
  profileData: {
    name: string;
    tagline: string;
    avatar: string;
  };
}

export const QRCodeGenerator = ({ profileData }: QRCodeGeneratorProps) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [customUrl, setCustomUrl] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const generateProfileUrl = () => {
    const baseUrl = window.location.origin;
    const params = new URLSearchParams({
      name: profileData.name || 'Profile',
      tagline: profileData.tagline || '',
      avatar: profileData.avatar || ''
    });
    return `${baseUrl}/shared?${params.toString()}`;
  };

  const generateQRCode = async (url: string) => {
    try {
      const qrCodeDataUrl = await QRCode.toDataURL(url, {
        width: 300,
        margin: 2,
        color: {
          dark: '#1a1a2e',
          light: '#ffffff'
        },
        errorCorrectionLevel: 'M'
      });
      setQrCodeUrl(qrCodeDataUrl);
    } catch (error) {
      console.error('Error generating QR code:', error);
      toast({
        title: "Error",
        description: "Failed to generate QR code. Please try again.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      const url = customUrl || generateProfileUrl();
      generateQRCode(url);
    }
  }, [isOpen, customUrl, profileData]);

  const handleDownload = () => {
    if (qrCodeUrl) {
      const link = document.createElement('a');
      link.download = `${profileData.name || 'profile'}-qrcode.png`;
      link.href = qrCodeUrl;
      link.click();
      
      toast({
        title: "QR Code Downloaded!",
        description: "Your QR code has been saved to your device.",
      });
    }
  };

  const handleCopyUrl = async () => {
    const url = customUrl || generateProfileUrl();
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "URL Copied!",
        description: "Profile URL has been copied to clipboard.",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy URL to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    const url = customUrl || generateProfileUrl();
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profileData.name}'s Profile`,
          text: profileData.tagline,
          url: url,
        });
      } catch (error) {
        console.log('Share cancelled or failed');
      }
    } else {
      handleCopyUrl();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10"
        >
          <QrCode className="w-4 h-4 mr-2" />
          Generate QR Code
        </Button>
      </DialogTrigger>
      
      <DialogContent className="glass border-primary/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Share Your Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Custom URL Input */}
          <div className="space-y-2">
            <Label htmlFor="customUrl" className="text-sm font-medium">
              Custom URL (optional)
            </Label>
            <Input
              id="customUrl"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://your-portfolio.com"
              className="glass border-primary/20"
            />
            <p className="text-xs text-muted-foreground">
              Leave empty to use auto-generated profile URL
            </p>
          </div>

          {/* QR Code Display */}
          {qrCodeUrl && (
            <motion.div
              className="flex flex-col items-center space-y-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-4 bg-white rounded-2xl shadow-lg">
                <img
                  src={qrCodeUrl}
                  alt="Profile QR Code"
                  className="w-full h-full"
                />
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Scan to view {profileData.name || 'this'} profile
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <Button
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="glass border-primary/20 hover:border-primary/40"
            >
              <Download className="w-4 h-4 mr-1" />
              Save
            </Button>
            
            <Button
              onClick={handleCopyUrl}
              variant="outline"
              size="sm"
              className="glass border-primary/20 hover:border-primary/40"
            >
              <Copy className="w-4 h-4 mr-1" />
              Copy
            </Button>
            
            <Button
              onClick={handleShare}
              variant="outline"
              size="sm"
              className="glass border-primary/20 hover:border-primary/40"
            >
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};