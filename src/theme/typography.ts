import { Platform } from 'react-native';

export const typography = {
  fontFamily: {
    regular: Platform.OS === 'ios' ? 'System' : 'Roboto',
    medium: Platform.OS === 'ios' ? 'System' : 'Roboto',
    bold: Platform.OS === 'ios' ? 'System' : 'Roboto',
    arabic: 'Amiri_400Regular', // Premium Uthmani style font
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    
    // Arabic specifically needs larger base sizes for legibility
    arabicBase: 28,
    arabicLarge: 36,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    
    arabic: 2.0, // Generous line height for Arabic diacritics
  },
};

export type Typography = typeof typography;
