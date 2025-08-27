import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Upload, User, Palette, Share2, Link } from "lucide-react";
import { useRef } from "react";
import { ProfileData } from "@/types/profile";
import { ThemeSelector } from "../customization/ThemeSelector";
import { CustomizationPanel } from "../customization/CustomizationPanel";

interface EnhancedInputFormProps {
  data: ProfileData;
  onChange: (data: ProfileData) => void;
}

export const EnhancedInputForm = ({ data, onChange }: EnhancedInputFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof ProfileData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')) {
      const imageUrl = URL.createObjectURL(file);
      handleChange("avatar", imageUrl);
    }
  };

  const handleSocialLinkChange = (platform: keyof NonNullable<ProfileData['socialLinks']>, value: string) => {
    const socialLinks = data.socialLinks || {};
    onChange({
      ...data,
      socialLinks: { ...socialLinks, [platform]: value }
    });
  };

  return (
    <motion.div
      className="w-full max-w-md space-y-6"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4 glass">
          <TabsTrigger value="basic" className="data-[state=active]:bg-primary/20">
            <User className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="theme" className="data-[state=active]:bg-primary/20">
            <Palette className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="customize" className="data-[state=active]:bg-primary/20">
            <Palette className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="social" className="data-[state=active]:bg-primary/20">
            <Share2 className="w-4 h-4" />
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <div className="glass rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Basic Info</h3>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                Full Name
              </Label>
              <Input
                id="name"
                value={data.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Enter your full name"
                className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Label className="text-sm font-medium text-foreground mb-2 block">
                Avatar Image
              </Label>
              <div className="space-y-3">
                <Input
                  id="avatar"
                  value={data.avatar}
                  onChange={(e) => handleChange("avatar", e.target.value)}
                  placeholder="https://example.com/your-photo.jpg"
                  className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
                />
                <div className="relative">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm glass border border-primary/20 hover:border-primary/40 rounded-md transition-colors text-muted-foreground hover:text-foreground"
                  >
                    <Upload size={16} />
                    Upload Image (PNG/JPG)
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Enter a URL above or upload an image file
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Label htmlFor="tagline" className="text-sm font-medium text-foreground mb-2 block">
                Tagline
              </Label>
              <Textarea
                id="tagline"
                value={data.tagline}
                onChange={(e) => handleChange("tagline", e.target.value)}
                placeholder="Your inspiring tagline or bio..."
                className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground resize-none"
                rows={3}
              />
            </motion.div>

            {/* Quick suggestions */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-xs text-muted-foreground">Quick suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Creative Developer",
                  "UI/UX Designer", 
                  "Digital Artist",
                  "Tech Enthusiast",
                  "Full Stack Developer",
                  "Product Designer"
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleChange("tagline", suggestion)}
                    className="px-3 py-1 text-xs rounded-full glass border border-primary/20 hover:border-primary/40 transition-colors text-muted-foreground hover:text-foreground"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </TabsContent>

        <TabsContent value="theme">
          <ThemeSelector
            selectedTheme={data.theme}
            onThemeChange={(theme) => handleChange('theme', theme)}
          />
        </TabsContent>

        <TabsContent value="customize">
          <CustomizationPanel
            customization={data.customization}
            onChange={(customization) => handleChange('customization', customization)}
          />
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <div className="glass rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Link className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Social Links</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Website
                </Label>
                <Input
                  value={data.socialLinks?.website || ''}
                  onChange={(e) => handleSocialLinkChange('website', e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="glass border-primary/20 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  LinkedIn
                </Label>
                <Input
                  value={data.socialLinks?.linkedin || ''}
                  onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="glass border-primary/20 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Twitter
                </Label>
                <Input
                  value={data.socialLinks?.twitter || ''}
                  onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                  placeholder="https://twitter.com/yourusername"
                  className="glass border-primary/20 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  GitHub
                </Label>
                <Input
                  value={data.socialLinks?.github || ''}
                  onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                  placeholder="https://github.com/yourusername"
                  className="glass border-primary/20 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Instagram
                </Label>
                <Input
                  value={data.socialLinks?.instagram || ''}
                  onChange={(e) => handleSocialLinkChange('instagram', e.target.value)}
                  placeholder="https://instagram.com/yourusername"
                  className="glass border-primary/20 focus:border-primary/50"
                />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};