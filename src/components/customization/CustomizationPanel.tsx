import { motion } from "framer-motion";
import { CardCustomization, fontOptions } from "@/types/profile";
import { ColorPicker } from "./ColorPicker";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Type, Sparkles, Zap, Brush } from "lucide-react";

interface CustomizationPanelProps {
  customization: CardCustomization;
  onChange: (customization: CardCustomization) => void;
}

export const CustomizationPanel = ({ customization, onChange }: CustomizationPanelProps) => {
  const updateCustomization = (key: keyof CardCustomization, value: any) => {
    onChange({ ...customization, [key]: value });
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6 space-y-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Brush className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Customization</h3>
      </div>

      {/* Colors */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          Colors
        </h4>
        
        <ColorPicker
          label="Primary Color"
          color={customization.primaryColor}
          onChange={(color) => updateCustomization('primaryColor', color)}
        />
        
        <ColorPicker
          label="Secondary Color"
          color={customization.secondaryColor}
          onChange={(color) => updateCustomization('secondaryColor', color)}
        />
        
        <ColorPicker
          label="Background Color"
          color={customization.backgroundColor}
          onChange={(color) => updateCustomization('backgroundColor', color)}
        />
      </div>

      <Separator className="bg-primary/20" />

      {/* Typography */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
          <Type className="w-4 h-4 text-accent" />
          Typography
        </h4>
        
        <div className="space-y-2">
          <Label className="text-sm font-medium">Font Family</Label>
          <Select
            value={customization.fontFamily}
            onValueChange={(value) => updateCustomization('fontFamily', value)}
          >
            <SelectTrigger className="glass border-primary/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass border-primary/20">
              {fontOptions.map((font) => (
                <SelectItem key={font.value} value={font.value}>
                  <span style={{ fontFamily: font.value }}>{font.name}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Font Size</Label>
          <Select
            value={customization.fontSize}
            onValueChange={(value: 'small' | 'medium' | 'large') => updateCustomization('fontSize', value)}
          >
            <SelectTrigger className="glass border-primary/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass border-primary/20">
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator className="bg-primary/20" />

      {/* Effects */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-aurora-pink" />
          Effects
        </h4>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Animation Style</Label>
          <Select
            value={customization.animationStyle}
            onValueChange={(value: 'subtle' | 'moderate' | 'dynamic' | 'extreme') => 
              updateCustomization('animationStyle', value)
            }
          >
            <SelectTrigger className="glass border-primary/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass border-primary/20">
              <SelectItem value="subtle">Subtle</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="dynamic">Dynamic</SelectItem>
              <SelectItem value="extreme">Extreme</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Show Particles</Label>
            <Switch
              checked={customization.showParticles}
              onCheckedChange={(checked) => updateCustomization('showParticles', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Show Glow Effects</Label>
            <Switch
              checked={customization.showGlow}
              onCheckedChange={(checked) => updateCustomization('showGlow', checked)}
            />
          </div>
        </div>
      </div>

      <Separator className="bg-primary/20" />

      {/* Border Radius */}
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Zap className="w-4 h-4 text-aurora-cyan" />
          Border Radius
        </Label>
        <Select
          value={customization.borderRadius}
          onValueChange={(value: 'none' | 'small' | 'medium' | 'large' | 'full') => 
            updateCustomization('borderRadius', value)
          }
        >
          <SelectTrigger className="glass border-primary/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="glass border-primary/20">
            <SelectItem value="none">None</SelectItem>
            <SelectItem value="small">Small</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="large">Large</SelectItem>
            <SelectItem value="full">Full</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </motion.div>
  );
};