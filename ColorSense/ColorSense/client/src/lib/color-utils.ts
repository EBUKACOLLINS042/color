// Color utility functions for the color tool application

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface CMYK {
  c: number;
  m: number;
  y: number;
  k: number;
}

// Convert HEX to RGB
export function hexToRgb(hex: string): RGB | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// Convert RGB to HEX
export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Convert RGB to HSL
export function rgbToHsl(r: number, g: number, b: number): HSL {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h: number, s: number;
  const l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

// Convert HSL to RGB
export function hslToRgb(h: number, s: number, l: number): RGB {
  h /= 360;
  s /= 100;
  l /= 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val }; // achromatic
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1/3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1/3) * 255)
  };
}

// Convert RGB to CMYK
export function rgbToCmyk(r: number, g: number, b: number): CMYK {
  r /= 255;
  g /= 255;
  b /= 255;

  const k = 1 - Math.max(r, Math.max(g, b));
  const c = (1 - r - k) / (1 - k) || 0;
  const m = (1 - g - k) / (1 - k) || 0;
  const y = (1 - b - k) / (1 - k) || 0;

  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100)
  };
}

// Calculate contrast ratio between two colors
export function getContrastRatio(color1: string, color2: string): number {
  const getLuminance = (hex: string): number => {
    const rgb = hexToRgb(hex);
    if (!rgb) return 0;

    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
}

// Generate color variations (tints and shades)
export function generateColorVariations(hex: string, steps = 5): { tints: string[], shades: string[] } {
  const rgb = hexToRgb(hex);
  if (!rgb) return { tints: [], shades: [] };

  const tints: string[] = [];
  const shades: string[] = [];

  for (let i = 1; i <= steps; i++) {
    const factor = i / (steps + 1);
    
    // Tints (mix with white)
    const tintR = Math.round(rgb.r + (255 - rgb.r) * factor);
    const tintG = Math.round(rgb.g + (255 - rgb.g) * factor);
    const tintB = Math.round(rgb.b + (255 - rgb.b) * factor);
    tints.push(rgbToHex(tintR, tintG, tintB));

    // Shades (mix with black)
    const shadeR = Math.round(rgb.r * (1 - factor));
    const shadeG = Math.round(rgb.g * (1 - factor));
    const shadeB = Math.round(rgb.b * (1 - factor));
    shades.push(rgbToHex(shadeR, shadeG, shadeB));
  }

  return { tints, shades };
}

// Generate color harmonies
export function generateHarmony(baseHex: string, type: 'complementary' | 'triadic' | 'analogous' | 'tetradic'): string[] {
  const rgb = hexToRgb(baseHex);
  if (!rgb) return [baseHex];

  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const baseHue = hsl.h;
  const colors = [baseHex];

  switch (type) {
    case 'complementary':
      const compHue = (baseHue + 180) % 360;
      const compRgb = hslToRgb(compHue, hsl.s, hsl.l);
      colors.push(rgbToHex(compRgb.r, compRgb.g, compRgb.b));
      break;

    case 'triadic':
      for (let i = 1; i <= 2; i++) {
        const triadHue = (baseHue + (120 * i)) % 360;
        const triadRgb = hslToRgb(triadHue, hsl.s, hsl.l);
        colors.push(rgbToHex(triadRgb.r, triadRgb.g, triadRgb.b));
      }
      break;

    case 'analogous':
      const analogousOffsets = [-30, 30];
      analogousOffsets.forEach(offset => {
        const analogousHue = (baseHue + offset + 360) % 360;
        const analogousRgb = hslToRgb(analogousHue, hsl.s, hsl.l);
        colors.push(rgbToHex(analogousRgb.r, analogousRgb.g, analogousRgb.b));
      });
      break;

    case 'tetradic':
      const tetradicOffsets = [90, 180, 270];
      tetradicOffsets.forEach(offset => {
        const tetradicHue = (baseHue + offset) % 360;
        const tetradicRgb = hslToRgb(tetradicHue, hsl.s, hsl.l);
        colors.push(rgbToHex(tetradicRgb.r, tetradicRgb.g, tetradicRgb.b));
      });
      break;
  }

  return colors;
}

// Generate random color
export function generateRandomColor(): string {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Generate random palette
export function generateRandomPalette(length = 5): string[] {
  const palette: string[] = [];
  for (let i = 0; i < length; i++) {
    palette.push(generateRandomColor());
  }
  return palette;
}

// Format color values for display
export function formatColorValues(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return { hex, rgb: '', hsl: '', cmyk: '' };

  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

  return {
    hex,
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    cmyk: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`
  };
}
