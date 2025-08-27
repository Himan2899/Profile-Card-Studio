export interface ProfileData {
  name: string;
  tagline: string;
  avatar: string;
  theme: CardTheme;
  customization: CardCustomization;
  socialLinks?: SocialLinks;
}

export interface CardTheme {
  id: string;
  name: string;
  style: 'modern' | 'classic' | 'minimal' | 'gradient' | 'neon' | 'retro';
  layout: 'centered' | 'left-aligned' | 'split' | 'floating';
}

export interface CardCustomization {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large';
  borderRadius: 'none' | 'small' | 'medium' | 'large' | 'full';
  animationStyle: 'subtle' | 'moderate' | 'dynamic' | 'extreme';
  showParticles: boolean;
  showGlow: boolean;
}

export interface SocialLinks {
  website?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  instagram?: string;
}

export const defaultThemes: CardTheme[] = [
  { id: 'modern', name: 'Modern Glass', style: 'modern', layout: 'centered' },
  { id: 'classic', name: 'Classic Elegant', style: 'classic', layout: 'centered' },
  { id: 'minimal', name: 'Minimal Clean', style: 'minimal', layout: 'left-aligned' },
  { id: 'gradient', name: 'Gradient Flow', style: 'gradient', layout: 'split' },
  { id: 'neon', name: 'Neon Cyber', style: 'neon', layout: 'floating' },
  { id: 'retro', name: 'Retro Wave', style: 'retro', layout: 'centered' },
];

export const defaultCustomization: CardCustomization = {
  primaryColor: '#8B5CF6',
  secondaryColor: '#06B6D4',
  backgroundColor: '#0F0F23',
  fontFamily: 'Inter',
  fontSize: 'medium',
  borderRadius: 'large',
  animationStyle: 'moderate',
  showParticles: true,
  showGlow: true,
};

export const fontOptions = [
  { name: 'Inter', value: 'Inter' },
  { name: 'Playfair Display', value: 'Playfair Display' },
  { name: 'Roboto', value: 'Roboto' },
  { name: 'Open Sans', value: 'Open Sans' },
  { name: 'Poppins', value: 'Poppins' },
  { name: 'Montserrat', value: 'Montserrat' },
  { name: 'Source Sans Pro', value: 'Source Sans Pro' },
];