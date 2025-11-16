/**
 * Theme type definitions for the application
 * Defines the structure for colors, spacing, typography, and border radius
 */

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    sizes: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
    };
    weights: {
      regular: '400';
      medium: '500';
      semibold: '600';
      bold: '700';
    };
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
}

/**
 * Light theme configuration - shadcn inspired
 */
export const lightTheme: Theme = {
  colors: {
    primary: '#18181b',        // zinc-900 - clean, modern black
    secondary: '#71717a',      // zinc-500 - muted gray
    background: '#ffffff',     // pure white
    surface: '#fafafa',        // zinc-50 - subtle off-white
    text: '#09090b',           // zinc-950 - deep black
    textSecondary: '#71717a',  // zinc-500 - muted text
    border: '#e4e4e7',         // zinc-200 - subtle border
    error: '#ef4444',          // red-500
    success: '#22c55e',        // green-500
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  borderRadius: {
    sm: 6,
    md: 8,
    lg: 12,
  },
};

/**
 * Dark theme configuration - shadcn inspired
 */
export const darkTheme: Theme = {
  colors: {
    primary: '#fafafa',        // zinc-50 - clean white
    secondary: '#a1a1aa',      // zinc-400 - muted gray
    background: '#09090b',     // zinc-950 - deep black
    surface: '#18181b',        // zinc-900 - elevated surface
    text: '#fafafa',           // zinc-50 - bright white
    textSecondary: '#a1a1aa',  // zinc-400 - muted text
    border: '#27272a',         // zinc-800 - subtle border
    error: '#f87171',          // red-400
    success: '#4ade80',        // green-400
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  borderRadius: {
    sm: 6,
    md: 8,
    lg: 12,
  },
};
