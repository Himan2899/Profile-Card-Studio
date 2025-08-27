import { useState } from "react";
import { motion } from "framer-motion";
import { toPng, toJpeg, toSvg } from "html-to-image";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Download, Image, FileImage, Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExportFormat {
  type: 'png' | 'jpeg' | 'svg';
  name: string;
  extension: string;
  description: string;
}

interface ExportSettings {
  format: ExportFormat;
  quality: number;
  scale: number;
  backgroundColor: string;
  transparentBackground: boolean;
}

const exportFormats: ExportFormat[] = [
  { type: 'png', name: 'PNG', extension: 'png', description: 'High quality with transparency' },
  { type: 'jpeg', name: 'JPEG', extension: 'jpg', description: 'Smaller file size, no transparency' },
  { type: 'svg', name: 'SVG', extension: 'svg', description: 'Vector format, scalable' },
];

const backgroundColors = [
  { name: 'Transparent', value: 'transparent' },
  { name: 'White', value: '#ffffff' },
  { name: 'Black', value: '#000000' },
  { name: 'Primary', value: '#8B5CF6' },
  { name: 'Dark Blue', value: '#1a1a2e' },
];

export const EnhancedExportButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [settings, setSettings] = useState<ExportSettings>({
    format: exportFormats[0],
    quality: 1,
    scale: 2,
    backgroundColor: 'transparent',
    transparentBackground: true,
  });
  
  const { toast } = useToast();

  const updateSettings = (key: keyof ExportSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const triggerConfetti = () => {
    const count = 50;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 1000,
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#8B5CF6', '#06B6D4', '#F59E0B'],
    });

    fire(0.2, {
      spread: 60,
      colors: ['#EF4444', '#10B981', '#3B82F6'],
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#8B5CF6', '#EC4899', '#06B6D4'],
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#F59E0B', '#EF4444', '#8B5CF6'],
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#06B6D4', '#10B981', '#EC4899'],
    });
  };

  const exportCard = async () => {
    const element = document.getElementById('profile-card');
    if (!element) {
      toast({
        title: "Export Failed",
        description: "Profile card not found. Please try again.",
        variant: "destructive",
      });
      return;
    }

    setIsExporting(true);

    try {
      const options = {
        quality: settings.quality,
        pixelRatio: settings.scale,
        backgroundColor: settings.transparentBackground ? null : settings.backgroundColor,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'center',
        },
      };

      let dataUrl: string;
      let filename: string;

      switch (settings.format.type) {
        case 'png':
          dataUrl = await toPng(element, options);
          filename = `profile-card.${settings.format.extension}`;
          break;
        case 'jpeg':
          dataUrl = await toJpeg(element, { 
            ...options, 
            backgroundColor: settings.backgroundColor || '#ffffff' 
          });
          filename = `profile-card.${settings.format.extension}`;
          break;
        case 'svg':
          dataUrl = await toSvg(element, options);
          filename = `profile-card.${settings.format.extension}`;
          break;
        default:
          throw new Error('Unsupported format');
      }

      // Create download link
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();

      // Trigger celebration
      triggerConfetti();

      toast({
        title: "🎉 Export Successful!",
        description: `Your profile card has been exported as ${settings.format.name}.`,
      });

      setIsOpen(false);
    } catch (error) {
      console.error('Error exporting card:', error);
      toast({
        title: "Export Failed",
        description: "There was an error exporting your card. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold px-8 py-3 shadow-glow"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Card
          </Button>
        </motion.div>
      </DialogTrigger>
      
      <DialogContent className="glass border-primary/20 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Export Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Format Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Export Format</Label>
            <div className="grid gap-2">
              {exportFormats.map((format) => (
                <motion.button
                  key={format.type}
                  onClick={() => updateSettings('format', format)}
                  className={`p-3 rounded-lg glass border-2 text-left transition-all ${
                    settings.format.type === format.type
                      ? 'border-primary/50 bg-primary/10'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-primary/20">
                      {format.type === 'svg' ? <Palette className="w-4 h-4" /> : <FileImage className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{format.name}</p>
                      <p className="text-xs text-muted-foreground">{format.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quality Settings */}
          {(settings.format.type === 'png' || settings.format.type === 'jpeg') && (
            <div className="space-y-3">
              <Label className="text-sm font-medium">
                Quality: {Math.round(settings.quality * 100)}%
              </Label>
              <Slider
                value={[settings.quality]}
                onValueChange={([value]) => updateSettings('quality', value)}
                max={1}
                min={0.1}
                step={0.1}
                className="w-full"
              />
            </div>
          )}

          {/* Scale Settings */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Scale: {settings.scale}x
            </Label>
            <Slider
              value={[settings.scale]}
              onValueChange={([value]) => updateSettings('scale', value)}
              max={4}
              min={1}
              step={0.5}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Higher scale = larger file size but better quality
            </p>
          </div>

          {/* Background Settings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Transparent Background</Label>
              <Switch
                checked={settings.transparentBackground}
                onCheckedChange={(checked) => updateSettings('transparentBackground', checked)}
              />
            </div>

            {!settings.transparentBackground && (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Background Color</Label>
                <Select
                  value={settings.backgroundColor}
                  onValueChange={(value) => updateSettings('backgroundColor', value)}
                >
                  <SelectTrigger className="glass border-primary/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass border-primary/20">
                    {backgroundColors.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded border border-white/20"
                            style={{ backgroundColor: color.value === 'transparent' ? '#f0f0f0' : color.value }}
                          />
                          {color.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Export Button */}
          <Button
            onClick={exportCard}
            disabled={isExporting}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
            size="lg"
          >
            {isExporting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
              />
            ) : (
              <Download className="w-5 h-5 mr-2" />
            )}
            {isExporting ? 'Exporting...' : `Export as ${settings.format.name}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};