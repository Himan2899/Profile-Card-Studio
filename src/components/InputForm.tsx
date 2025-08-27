import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { useRef } from "react";

interface ProfileData {
  name: string;
  tagline: string;
  avatar: string;
}

interface InputFormProps {
  data: ProfileData;
  onChange: (data: ProfileData) => void;
}

export const InputForm = ({ data, onChange }: InputFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof ProfileData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')) {
      const imageUrl = URL.createObjectURL(file);
      handleChange("avatar", imageUrl);
    }
  };

  return (
    <motion.div
      className="w-full max-w-md space-y-6"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <div className="glass rounded-2xl p-6 space-y-6">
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
              "Tech Enthusiast"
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

      {/* Tips */}
      <motion.div
        className="glass rounded-xl p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <h4 className="text-sm font-medium text-foreground mb-2">💡 Pro Tips</h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Use high-quality square images for best results</li>
          <li>• Keep taglines concise and memorable</li>
          <li>• Watch the live preview as you type!</li>
        </ul>
      </motion.div>
    </motion.div>
  );
};