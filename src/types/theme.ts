/**
 * Theme type definitions for the application
 * Defines the structure for colors, spacing, typography, and border radius
 */

export interface Theme {
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    secondaryLight: string;
    secondaryDark: string;
    accent: string;
    accentLight: string;
    background: string;
    surface: string;
    surfaceElevated: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    border: string;
    divider: string;
    error: string;
    success: string;
    warning: string;
    info: string;
    shadow: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  typography: {
    sizes: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      xxxl: number;
    };
    weights: {
      regular: '400';
      medium: '500';
      semibold: '600';
      bold: '700';
    };
    lineHeights: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  shadows: {
    sm: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    md: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    lg: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
}

/**
 * Light theme configuration - Warm and friendly colors for Habby
 */
export const lightTheme: Theme = {
  colors: {
    // Primary warm colors
    primary: '#FF6B35',        // Vibrant coral-orange
    primaryLight: '#FF8C61',   // Lighter coral
    primaryDark: '#E85A2A',    // Darker coral
    
    // Secondary warm colors
    secondary: '#FFB84D',      // Warm golden yellow
    secondaryLight: '#FFC870', // Light gold
    secondaryDark: '#F5A623',  // Deep gold
    
    // Accent colors
    accent: '#FF9F80',         // Soft peach
    accentLight: '#FFB399',    // Light peach
    
    // Neutral warm tones
    background: '#FFF8F3',     // Warm white
    surface: '#FFFFFF',        // Pure white
    surfaceElevated: '#FFFFFF',
    
    // Text colors
    text: '#2D1B12',           // Warm dark brown
    textSecondary: '#8B6F5C',  // Muted brown
    textTertiary: '#B8A094',   // Light brown
    
    // Semantic colors
    success: '#4CAF50',        // Green for completions
    error: '#F44336',          // Red for deletions
    warning: '#FF9800',        // Orange for warnings
    info: '#2196F3',           // Blue for info
    
    // UI elements
    border: '#F5E6DC',         // Warm light border
    divider: '#F5E6DC',
    shadow: 'rgba(255, 107, 53, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Dark theme configuration - Warm and friendly colors for Habby
 */
export const darkTheme: Theme = {
  colors: {
    // Primary warm colors (adjusted for dark mode)
    primary: '#FF8C61',        // Softer coral for dark
    primaryLight: '#FFB399',   // Light coral
    primaryDark: '#FF6B35',    // Vibrant coral
    
    // Secondary warm colors
    secondary: '#FFB84D',      // Warm golden yellow
    secondaryLight: '#FFC870', // Light gold
    secondaryDark: '#F5A623',  // Deep gold
    
    // Accent colors
    accent: '#FF9F80',         // Soft peach
    accentLight: '#FFB399',    // Light peach
    
    // Neutral warm tones
    background: '#1A1410',     // Warm dark brown
    surface: '#2D1F18',        // Elevated warm brown
    surfaceElevated: '#3D2F28',
    
    // Text colors
    text: '#FFF8F3',           // Warm white
    textSecondary: '#D4C4B8',  // Muted warm gray
    textTertiary: '#9B8B7E',   // Darker warm gray
    
    // Semantic colors (slightly muted for dark mode)
    success: '#66BB6A',        // Softer green
    error: '#EF5350',          // Softer red
    warning: '#FFA726',        // Softer orange
    info: '#42A5F5',           // Softer blue
    
    // UI elements
    border: '#3D2F28',         // Warm dark border
    divider: '#3D2F28',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Pure Black & White theme - High contrast OLED-friendly
 */
export const blackWhiteTheme: Theme = {
  colors: {
    primary: '#FFFFFF',        // White for primary elements
    primaryLight: '#F5F5F5',
    primaryDark: '#E0E0E0',
    secondary: '#CCCCCC',
    secondaryLight: '#E0E0E0',
    secondaryDark: '#999999',
    accent: '#FFFFFF',
    accentLight: '#F5F5F5',
    background: '#000000',     // Pure black background
    surface: '#1A1A1A',        // Dark gray surface
    surfaceElevated: '#2A2A2A',
    text: '#FFFFFF',           // White text
    textSecondary: '#CCCCCC',
    textTertiary: '#999999',
    success: '#CCCCCC',        // Light gray for visibility
    error: '#E0E0E0',          // Light gray instead of white for delete button
    warning: '#E0E0E0',        // Light gray for visibility
    info: '#CCCCCC',           // Light gray for visibility
    border: '#333333',
    divider: '#333333',
    shadow: 'rgba(255, 255, 255, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#FFF',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#FFF',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#FFF',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Halloween theme - Spooky orange and purple
 */
export const halloweenTheme: Theme = {
  colors: {
    primary: '#FF6B00',        // Pumpkin orange
    primaryLight: '#FF8C33',
    primaryDark: '#CC5500',
    secondary: '#8B00FF',      // Deep purple
    secondaryLight: '#A333FF',
    secondaryDark: '#6600CC',
    accent: '#00FF00',         // Spooky green
    accentLight: '#33FF33',
    background: '#1A0A1F',     // Dark purple-black
    surface: '#2D1B3D',
    surfaceElevated: '#3D2B4D',
    text: '#FFE4B5',           // Moccasin
    textSecondary: '#D4A574',
    textTertiary: '#A67C52',
    success: '#00FF00',
    error: '#FF0000',
    warning: '#FF6B00',
    info: '#8B00FF',
    border: '#4D3B5D',
    divider: '#4D3B5D',
    shadow: 'rgba(139, 0, 255, 0.2)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#8B00FF',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#8B00FF',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#8B00FF',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Ocean theme - Cool blues and teals
 */
export const oceanTheme: Theme = {
  colors: {
    primary: '#00BCD4',        // Cyan
    primaryLight: '#4DD0E1',
    primaryDark: '#0097A7',
    secondary: '#009688',      // Teal
    secondaryLight: '#4DB6AC',
    secondaryDark: '#00796B',
    accent: '#80DEEA',         // Light cyan
    accentLight: '#B2EBF2',
    background: '#E0F7FA',     // Very light cyan
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    text: '#004D40',           // Dark teal
    textSecondary: '#00695C',
    textTertiary: '#00897B',
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    border: '#B2DFDB',
    divider: '#B2DFDB',
    shadow: 'rgba(0, 188, 212, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Forest theme - Earthy greens and browns
 */
export const forestTheme: Theme = {
  colors: {
    primary: '#4CAF50',        // Green
    primaryLight: '#81C784',
    primaryDark: '#388E3C',
    secondary: '#8D6E63',      // Brown
    secondaryLight: '#A1887F',
    secondaryDark: '#6D4C41',
    accent: '#AED581',         // Light green
    accentLight: '#C5E1A5',
    background: '#F1F8E9',     // Very light green
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    text: '#33691E',           // Dark green
    textSecondary: '#558B2F',
    textTertiary: '#689F38',
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    border: '#DCEDC8',
    divider: '#DCEDC8',
    shadow: 'rgba(76, 175, 80, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

/**
 * Sunset theme - Warm pinks and oranges
 */
export const sunsetTheme: Theme = {
  colors: {
    primary: '#FF5722',        // Deep orange
    primaryLight: '#FF7043',
    primaryDark: '#E64A19',
    secondary: '#FF4081',      // Pink
    secondaryLight: '#FF80AB',
    secondaryDark: '#F50057',
    accent: '#FFAB91',         // Light orange
    accentLight: '#FFCCBC',
    background: '#FFF3E0',     // Very light orange
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    text: '#BF360C',           // Dark orange
    textSecondary: '#D84315',
    textTertiary: '#E64A19',
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    border: '#FFE0B2',
    divider: '#FFE0B2',
    shadow: 'rgba(255, 87, 34, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

export type ThemeName = 'light' | 'dark' | 'blackWhite' | 'halloween' | 'ocean' | 'forest' | 'sunset';

export const themes: Record<ThemeName, Theme> = {
  light: lightTheme,
  dark: darkTheme,
  blackWhite: blackWhiteTheme,
  halloween: halloweenTheme,
  ocean: oceanTheme,
  forest: forestTheme,
  sunset: sunsetTheme,
};
