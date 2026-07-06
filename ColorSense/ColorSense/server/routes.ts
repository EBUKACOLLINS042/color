import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertPaletteSchema, insertBlogPostSchema } from "@shared/schema";
import { z } from "zod";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Palettes
  app.get("/api/palettes", async (req, res) => {
    try {
      const category = req.query.category as string;
      const limit = parseInt(req.query.limit as string) || 50;
      const palettes = await storage.getPalettes(category, limit);
      res.json(palettes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch palettes" });
    }
  });

  app.get("/api/palettes/:id", async (req, res) => {
    try {
      const palette = await storage.getPalette(req.params.id);
      if (!palette) {
        return res.status(404).json({ error: "Palette not found" });
      }
      res.json(palette);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch palette" });
    }
  });

  app.post("/api/palettes", async (req, res) => {
    try {
      const paletteData = insertPaletteSchema.parse(req.body);
      const palette = await storage.createPalette(paletteData);
      res.status(201).json(palette);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid palette data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create palette" });
    }
  });

  app.post("/api/palettes/:id/like", async (req, res) => {
    try {
      const palette = await storage.likePalette(req.params.id);
      if (!palette) {
        return res.status(404).json({ error: "Palette not found" });
      }
      res.json(palette);
    } catch (error) {
      res.status(500).json({ error: "Failed to like palette" });
    }
  });

  // Blog posts
  app.get("/api/blog", async (req, res) => {
    try {
      const category = req.query.category as string;
      const limit = parseInt(req.query.limit as string) || 50;
      const posts = await storage.getBlogPosts(category, limit);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  // Color of the day
  app.get("/api/color-of-the-day", async (req, res) => {
    try {
      const date = req.query.date as string || new Date().toISOString().split('T')[0];
      const color = await storage.getColorOfTheDay(date);
      if (!color) {
        return res.status(404).json({ error: "Color of the day not found" });
      }
      res.json(color);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch color of the day" });
    }
  });

  // Image color extraction
  app.post("/api/extract-colors", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const sharp = (await import('sharp')).default;
      
      // Resize image and extract pixel data
      const { data, info } = await sharp(req.file.buffer)
        .resize(100, 100, { fit: 'cover' })
        .raw()
        .toBuffer({ resolveWithObject: true });

      // Extract dominant colors using a simple quantization algorithm
      const colorCounts = new Map();
      const step = 3; // RGB channels
      
      for (let i = 0; i < data.length; i += step * 10) { // Sample every 10th pixel for performance
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Quantize colors to reduce similar shades
        const quantizedR = Math.round(r / 32) * 32;
        const quantizedG = Math.round(g / 32) * 32;
        const quantizedB = Math.round(b / 32) * 32;
        
        const colorKey = `${quantizedR},${quantizedG},${quantizedB}`;
        colorCounts.set(colorKey, (colorCounts.get(colorKey) || 0) + 1);
      }

      // Get top 6 most frequent colors
      const sortedColors = Array.from(colorCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([colorKey]) => {
          const [r, g, b] = colorKey.split(',').map(Number);
          const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
          
          // Convert to HSL
          const rNorm = r / 255;
          const gNorm = g / 255;
          const bNorm = b / 255;
          
          const max = Math.max(rNorm, gNorm, bNorm);
          const min = Math.min(rNorm, gNorm, bNorm);
          const diff = max - min;
          
          let h = 0;
          if (diff !== 0) {
            if (max === rNorm) h = ((gNorm - bNorm) / diff) % 6;
            else if (max === gNorm) h = (bNorm - rNorm) / diff + 2;
            else h = (rNorm - gNorm) / diff + 4;
          }
          h = Math.round(h * 60);
          if (h < 0) h += 360;
          
          const l = (max + min) / 2;
          const s = diff === 0 ? 0 : diff / (1 - Math.abs(2 * l - 1));
          
          return {
            hex,
            rgb: `rgb(${r}, ${g}, ${b})`,
            hsl: `hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
          };
        });

      res.json({ colors: sortedColors });
    } catch (error) {
      console.error('Color extraction error:', error);
      res.status(500).json({ error: "Failed to extract colors from image" });
    }
  });

  // Color conversion
  app.post("/api/convert-color", async (req, res) => {
    try {
      const { color, from, to } = req.body;
      
      // Basic color conversion logic
      // In a real implementation, you would use a proper color conversion library
      const conversions = {
        hex: color,
        rgb: `rgb(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)})`,
        hsl: "hsl(placeholder)", // Would calculate actual HSL
        cmyk: "cmyk(placeholder)", // Would calculate actual CMYK
      };

      res.json({ result: conversions[to as keyof typeof conversions] || color });
    } catch (error) {
      res.status(500).json({ error: "Failed to convert color" });
    }
  });

  // Contrast checker
  app.post("/api/check-contrast", async (req, res) => {
    try {
      const { foreground, background } = req.body;
      
      // Mock contrast ratio calculation
      // In a real implementation, you would calculate the actual contrast ratio
      const mockRatio = 12.63;
      
      res.json({
        ratio: mockRatio,
        aa: mockRatio >= 4.5,
        aaa: mockRatio >= 7,
        aaLarge: mockRatio >= 3,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to check contrast" });
    }
  });

  // Generate color harmonies
  app.post("/api/generate-harmony", async (req, res) => {
    try {
      const { baseColor, harmonyType } = req.body;
      
      // Mock harmony generation
      const harmonies = {
        complementary: [baseColor, "#FF6B6B"],
        triadic: [baseColor, "#FFE66D", "#4ECDC4"],
        analogous: [baseColor, "#FF8E53", "#45B7D1"],
        tetradic: [baseColor, "#FF6B6B", "#FFE66D", "#4ECDC4"],
      };

      res.json({ colors: harmonies[harmonyType as keyof typeof harmonies] || [baseColor] });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate harmony" });
    }
  });

  // Mood-based palette generation
  app.post("/api/generate-mood-palette", async (req, res) => {
    try {
      const { mood } = req.body;
      
      const moodPalettes = {
        calm: ["#E3F2FD", "#90CAF9", "#42A5F5", "#1976D2", "#0D47A1"],
        energetic: ["#FF6B6B", "#FFE66D", "#FF8E53", "#4ECDC4", "#45B7D1"],
        romantic: ["#F8BBD9", "#F06292", "#E91E63", "#AD1457", "#880E4F"],
        professional: ["#263238", "#455A64", "#607D8B", "#90A4AE", "#CFD8DC"],
        creative: ["#9C27B0", "#E91E63", "#FF5722", "#FF9800", "#FFC107"],
      };

      const colors = moodPalettes[mood as keyof typeof moodPalettes] || moodPalettes.calm;
      res.json({ colors });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate mood palette" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
