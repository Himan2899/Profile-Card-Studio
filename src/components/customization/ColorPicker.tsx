import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SketchPicker, ColorResult } from "react-color";
import { Palette } from "lucide-react";

interface ColorPickerProps {
  label: string;
  color: string;
  onChange: (color: string) => void;
}

export const ColorPicker = ({ label, color, onChange }: ColorPickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleColorChange = (colorResult: ColorResult) => {
    onChange(colorResult.hex);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-10 rounded-lg glass border border-primary/20 hover:border-primary/40 flex items-center gap-3 px-3 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div
            className="w-6 h-6 rounded border border-white/20"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm text-foreground flex-1 text-left">{color}</span>
          <Palette className="w-4 h-4 text-muted-foreground" />
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                className="absolute top-12 left-0 z-50"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="p-2 bg-background/95 backdrop-blur-md border border-primary/20 rounded-lg shadow-2xl">
                  <SketchPicker
                    color={color}
                    onChange={handleColorChange}
                    disableAlpha
                    styles={{
                      default: {
                        picker: {
                          backgroundColor: 'transparent',
                          boxShadow: 'none',
                          border: 'none',
                          fontFamily: 'inherit',
                        },
                      },
                    }}
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};