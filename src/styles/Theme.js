export const darkTheme = {
  colors: {
    background: '#050505',
    surface: '#0a0a0a',
    surfaceLight: '#111111',
    primary: '#00ff41', // Matrix Green
    secondary: '#00d2ff', // Cyber Cyan
    accent: '#ff003c', // Cyber Punk Red
    text: '#ffffff',
    textSecondary: '#888888',
    border: 'rgba(0, 255, 65, 0.1)',
    glass: 'rgba(0, 0, 0, 0.8)',
    glassBorder: 'rgba(0, 255, 65, 0.2)',
  },
  fonts: {
    main: "'Roboto', sans-serif",
    mono: "'Fira Code', 'Roboto Mono', monospace",
  },
  breakpoints: {
    mobile: '576px',
    tablet: '768px',
    laptop: '992px',
    desktop: '1200px',
  },
  transitions: {
    standard: '0.3s ease-in-out',
  }
};

export const lightTheme = {
  colors: {
    background: '#f0f0f0',
    surface: '#ffffff',
    surfaceLight: '#e0e0e0',
    primary: '#008f11', // Darker Matrix Green
    secondary: '#0070f3', // Darker Cyber Cyan
    accent: '#d0002d', // Darker Cyber Red
    text: '#121212',
    textSecondary: '#555555',
    border: 'rgba(0, 143, 17, 0.1)',
    glass: 'rgba(255, 255, 255, 0.8)',
    glassBorder: 'rgba(0, 143, 17, 0.2)',
  },
  fonts: darkTheme.fonts,
  breakpoints: darkTheme.breakpoints,
  transitions: darkTheme.transitions
};
