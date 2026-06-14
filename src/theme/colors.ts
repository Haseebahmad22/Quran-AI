export const darkColors = {
  // Brand colors
  primary: '#187A76', // Vibrant Teal/Emerald
  primaryLight: '#249C98',
  primaryDark: '#083325', // Very deep green
  secondary: '#D4AF37', // Gold
  accent: '#0F4C3A', 
  
  // Backgrounds
  background: '#1A1A1A', // Global background color requested by user
  surface: '#242424',   // Adjusted surface to match slightly lighter than 1A1A1A
  surfaceAlt: '#2A2A2A',
  
  // Text
  text: {
    primary: '#F8F9FA', // Crisp white for modern professional look
    secondary: '#A8B1AC', // Muted silver-green
    inverse: '#0B1210',
    arabic: '#D4AF37', // Gold Arabic text looks incredible on dark backgrounds
  },
  
  // UI states
  border: 'rgba(255, 255, 255, 0.05)',
  success: '#2E7D32',
  error: '#D32F2F',
  warning: '#F57C00',
  info: '#0288D1',
  
  // Audio Player
  playerBackground: '#0F4C3A',
  playerProgress: '#D4AF37',
};

export const lightColors = {
  // Brand colors
  primary: '#187A76',
  primaryLight: '#249C98',
  primaryDark: '#083325',
  secondary: '#C59A25', // Deeper gold for readability
  accent: '#E6F3EF', // Very soft green tint
  
  // Backgrounds
  background: '#F8F9FA', // Clean off-white
  surface: '#FFFFFF', // Pure white for cards
  surfaceAlt: '#F0F4F2',
  
  // Text
  text: {
    primary: '#121417', // Dark charcoal
    secondary: '#5C6C65', // Muted green-grey
    inverse: '#F8F9FA',
    arabic: '#083325', // Deep green for arabic
  },
  
  // UI states
  border: '#E0E7E4',
  success: '#2E7D32',
  error: '#D32F2F',
  warning: '#F57C00',
  info: '#0288D1',
  
  // Audio Player
  playerBackground: '#E6F3EF',
  playerProgress: '#187A76',
};

// Default export for static contexts (will be dynamic in useTheme hook)
export const colors = darkColors;
export type Colors = typeof darkColors;
