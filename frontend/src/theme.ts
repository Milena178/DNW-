import { rem, createTheme } from '@mantine/core';
import type { MantineThemeOverride } from '@mantine/core';

export const mantineTheme: MantineThemeOverride = createTheme({
  // ═══════════════════════════════════════════
  // COLORS
  // ═══════════════════════════════════════════

  colors: {
    // TODO: primary color (10 levels required)
    // Generate here: https://mantine.dev/colors-generator/
    brand: [
      '#f0f4ff',
      '#dce6ff',
      '#b3c9ff',
      '#7aaaff',
      '#4d8bff',
      '#2970ff',
      '#1a60f5', // [6] = Main color
      '#1450d4',
      '#0e40b3',
      '#093092',
    ],

    // TODO: Custom gray palette (or keep Mantine defaults)
    gray: [
      '#f8f9fa',
      '#f1f3f5',
      '#e9ecef',
      '#dee2e6',
      '#ced4da',
      '#adb5bd',
      '#868e96',
      '#495057',
      '#343a40',
      '#212529',
    ],

    greyblue: [
      '#f1f6f8',
      '#e4e8eb',
      '#c4d0d7',
      '#a2b7c4',
      '#85a2b4',
      '#7295aa',
      '#678ea7',
      '#567b92',
      '#496d83',
      '#34576b',
    ],

    darkblue: [
      '#eff3fa',
      '#dee4ee',
      '#b8c6df',
      '#90a6d1',
      '#6e8cc5',
      '#597bbe',
      '#4e73bc',
      '#3f61a6',
      '#365695',
      '#192d50',
    ],

    navy: [
      '#f0f1f9',
      '#dddfed',
      '#b8bbdc',
      '#9195cc',
      '#7075bf',
      '#5c60b7',
      '#5156b4',
      '#42479e',
      'rgb(58, 63, 142)',
      '#171a3d',
    ],

    gold: [
      '#fff7e4',
      '#f9eed3',
      '#efdbaa',
      '#e3c06e',
      '#deb658',
      '#d9ab3f',
      '#d7a531',
      '#be9023',
      '#aa801a',
      '#936e0c',
    ],

    // TODO: Adjust or remove success/status colors
    success: [
      '#ebfbee',
      '#d3f9d8',
      '#b2f2bb',
      '#8ce99a',
      '#69db7c',
      '#51cf66',
      '#40c057',
      '#37b24d',
      '#2f9e44',
      '#276d35',
    ],
    warning: [
      '#fff9db',
      '#fff3bf',
      '#ffec99',
      '#ffe066',
      '#ffd43b',
      '#fcc419',
      '#fab005',
      '#f59f00',
      '#f08c00',
      '#e67700',
    ],
    error: [
      '#fff5f5',
      '#ffe3e3',
      '#ffc9c9',
      '#ffa8a8',
      '#ff8787',
      '#ff6b6b',
      '#fa5252',
      '#f03e3e',
      '#e03131',
      '#c92a2a',
    ],
  },

  primaryColor: 'gold',
  primaryShade: 3,

  // TODO: Should text color automatically adjust for contrast?
  autoContrast: false,
  // Threshold for autoContrast (0–1, default: 0.3)
  luminanceThreshold: 0.3,

  // ═══════════════════════════════════════════
  // TYPOGRAPHY
  // ═══════════════════════════════════════════

  // TODO: Body font (Integrate Google Fonts or local fonts)
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',

  // Font sizes
  fontSizes: {
    xs: rem('12px'),
    sm: rem('14px'),
    md: rem('16px'),
    lg: rem('18px'),
    xl: rem('20px'),
    '2xl': rem('24px'),
    '3xl': rem('30px'),
    '4xl': rem('36px'),
    '5xl': rem('48px'),
  },

  // Font weights
  fontWeights: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // TODO: Customize heading styles (used in Typography and Title components)
  headings: {
    // TODO: Specific display font for headings
    fontFamily: "'Cormorant Garamond', Georgia, serif !important",
    fontWeight: '700',
    sizes: {
      h1: { fontSize: rem('36px'), lineHeight: '1.2' },
      h2: { fontSize: rem('28px'), lineHeight: '1.3' },
      h3: { fontSize: rem('22px'), lineHeight: '1.4' },
      h4: { fontSize: rem('18px'), lineHeight: '1.45' },
      h5: { fontSize: rem('16px'), lineHeight: '1.5' },
      h6: { fontSize: rem('14px'), lineHeight: '1.5' },
    },
  },

  // ═══════════════════════════════════════════
  // SPACING & RADIUS
  // ═══════════════════════════════════════════

  // TODO: Customize Spacing scale
  spacing: {
    '3xs': rem('4px'),
    '2xs': rem('8px'),
    xs: rem('10px'),
    sm: rem('12px'),
    md: rem('16px'),
    lg: rem('20px'),
    xl: rem('24px'),
    '2xl': rem('28px'),
    '3xl': rem('32px'),
  },

  // TODO: Border-radius
  radius: {
    xs: rem('2px'),
    sm: rem('4px'),
    md: rem('8px'), // Default for most components
    lg: rem('12px'),
    xl: rem('16px'),
    '2xl': rem('24px'),
    full: rem('9999px'),
  },

  // TODO: Default radius for all components
  defaultRadius: 'md',

  // ═══════════════════════════════════════════
  // SHADOWS
  // ═══════════════════════════════════════════

  // TODO: Shadow values
  shadows: {
    xs: '0 1px 2px rgba(0,0,0,0.06)',
    sm: '0 1px 4px rgba(0,0,0,0.08)',
    md: '0 2px 8px rgba(0,0,0,0.10)',
    lg: '0 4px 16px rgba(0,0,0,0.12)',
    xl: '0 8px 32px rgba(0,0,0,0.14)',
    '2xl': '0 16px 48px rgba(0,0,0,0.16)',
  },

  // ═══════════════════════════════════════════
  // BREAKPOINTS
  // ═══════════════════════════════════════════

  // TODO: breakpoints
  breakpoints: {
    xs: '30em', // 480px
    sm: '48em', // 768px
    md: '64em', // 1024px
    lg: '80em', // 1280px
    xl: '90em', // 1440px
    '2xl': '120em', // 1920px
  },

  // ═══════════════════════════════════════════
  // GLOBAL BEHAVIOR
  // ═══════════════════════════════════════════

  // TODO: 'pointer' or 'default'
  cursorType: 'pointer',

  // TODO: Focus ring – 'auto', 'always', 'never'
  focusRing: 'auto',

  components: {
    TextInput: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },
    Textarea: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },
    PasswordInput: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },

    NumberInput: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },

    Select: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },

    MultiSelect: {
      styles: {
        input: {
          backgroundColor: 'var(--mantine-color-navy-9)',
          color: 'var(--mantine-color-gold-4)',
          border: '1px solid var(--mantine-color-gold-4)',
          borderRadius: 0,
          '::placeholder': {
            color: 'var(--mantine-color-gold-7)',
            opacity: 0.6,
          },
        },
        label: {
          color: 'var(--mantine-color-gold-4)',
          display: 'block',
          textAlign: 'left',
        },
        description: {
          color: 'var(--mantine-color-gold-4)',
          textAlign: 'left',
          opacity: 0.75,
        },
        error: {
          color: 'var(--mantine-color-error-5)',
          textAlign: 'left',
        },
      },
    },
  },
});
