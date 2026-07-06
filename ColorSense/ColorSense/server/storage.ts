import { 
  type User, 
  type InsertUser,
  type Palette,
  type InsertPalette,
  type BlogPost,
  type InsertBlogPost,
  type ColorOfTheDay,
  type InsertColorOfTheDay,
  users,
  palettes,
  blogPosts,
  colorOfTheDay
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Palettes
  getPalette(id: string): Promise<Palette | undefined>;
  getPalettes(category?: string, limit?: number): Promise<Palette[]>;
  createPalette(palette: InsertPalette): Promise<Palette>;
  updatePalette(id: string, updates: Partial<Palette>): Promise<Palette | undefined>;
  deletePalette(id: string): Promise<boolean>;
  likePalette(id: string): Promise<Palette | undefined>;

  // Blog posts
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getBlogPosts(category?: string, limit?: number): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;

  // Color of the day
  getColorOfTheDay(date: string): Promise<ColorOfTheDay | undefined>;
  createColorOfTheDay(color: InsertColorOfTheDay): Promise<ColorOfTheDay>;
}

export class DatabaseStorage implements IStorage {
  constructor() {
    this.seedData();
  }

  private async seedData() {
    try {
      // Check if data already exists
      const existingPalettes = await db.select().from(palettes).limit(1);
      if (existingPalettes.length > 0) {
        return; // Data already seeded
      }

      // Seed sample palettes
      const samplePalettes: InsertPalette[] = [
        {
          name: "Sunset Vibes",
          description: "Warm and energetic palette inspired by golden hour",
          colors: ["#FF6B6B", "#FFE66D", "#FF8E53", "#4ECDC4", "#45B7D1"],
          category: "trending",
          tags: ["warm", "energetic", "sunset"],
          isPublic: true,
        },
        {
          name: "Ocean Depths",
          description: "Cool and calming blues for professional designs",
          colors: ["#1E3A8A", "#3B82F6", "#60A5FA", "#93C5FD", "#DBEAFE"],
          category: "trending",
          tags: ["cool", "professional", "blue"],
          isPublic: true,
        },
        {
          name: "Spring Bloom",
          description: "Fresh and vibrant seasonal colors",
          colors: ["#F472B6", "#FB7185", "#FDE047", "#86EFAC", "#334155"],
          category: "seasonal",
          tags: ["spring", "fresh", "vibrant"],
          isPublic: true,
        },
        {
          name: "Vintage Rose",
          description: "Muted tones inspired by vintage photography",
          colors: ["#E5989B", "#B5838D", "#6D6875", "#B8B8AA", "#FFB4A2"],
          category: "vintage",
          tags: ["vintage", "muted", "photography"],
          isPublic: true,
        },
        {
          name: "Minimal Mono",
          description: "Clean monochromatic palette for modern designs",
          colors: ["#000000", "#404040", "#808080", "#C0C0C0", "#FFFFFF"],
          category: "minimal",
          tags: ["minimal", "monochrome", "modern"],
          isPublic: true,
        },
      ];

      await db.insert(palettes).values(samplePalettes);

      // Seed blog posts
      const sampleBlogPosts: InsertBlogPost[] = [
        {
          title: "Color Trends 2024: What's Hot in Design",
          slug: "color-trends-2024",
          excerpt: "Discover the color palettes that are dominating design this year, from Digital Lime to Classic Blue variations...",
          content: "Full article content would go here...",
          category: "trends",
          author: "Sarah Johnson",
        },
        {
          title: "Building Accessible Color Systems",
          slug: "accessible-color-systems",
          excerpt: "A comprehensive guide to creating color palettes that work for everyone, including users with visual impairments...",
          content: "Full article content would go here...",
          category: "accessibility",
          author: "Michael Chen",
        },
        {
          title: "Psychology of Brand Colors",
          slug: "psychology-brand-colors",
          excerpt: "How different colors influence consumer behavior and what your brand colors are really saying about your business...",
          content: "Full article content would go here...",
          category: "branding",
          author: "Emma Davis",
        },
      ];

      await db.insert(blogPosts).values(sampleBlogPosts);

      // Seed color of the day
      const today = new Date().toISOString().split('T')[0];
      await db.insert(colorOfTheDay).values({
        date: today,
        hex: "#6366F1",
        name: "Digital Blue",
        description: "A vibrant, modern blue that represents trust and innovation",
        meaning: "Digital Blue symbolizes reliability, professionalism, and forward-thinking",
        usageTips: "Perfect for tech brands, UI elements, and call-to-action buttons",
      });
    } catch (error) {
      console.error("Error seeding data:", error);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Palette methods
  async getPalette(id: string): Promise<Palette | undefined> {
    const [palette] = await db.select().from(palettes).where(eq(palettes.id, id));
    return palette || undefined;
  }

  async getPalettes(category?: string, limit = 50): Promise<Palette[]> {
    let query = db.select().from(palettes).where(eq(palettes.isPublic, true)).orderBy(desc(palettes.createdAt));

    if (category) {
      query = db.select().from(palettes).where(and(eq(palettes.isPublic, true), eq(palettes.category, category))).orderBy(desc(palettes.createdAt));
    }

    return await query.limit(limit);
  }

  async createPalette(insertPalette: InsertPalette): Promise<Palette> {
    const [palette] = await db.insert(palettes).values(insertPalette).returning();
    return palette;
  }

  async updatePalette(id: string, updates: Partial<Palette>): Promise<Palette | undefined> {
    const [palette] = await db.update(palettes).set(updates).where(eq(palettes.id, id)).returning();
    return palette || undefined;
  }

  async deletePalette(id: string): Promise<boolean> {
    const result = await db.delete(palettes).where(eq(palettes.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  async likePalette(id: string): Promise<Palette | undefined> {
    // First get the current palette to increment likes
    const currentPalette = await this.getPalette(id);
    if (!currentPalette) return undefined;

    const [palette] = await db.update(palettes)
      .set({ likes: (currentPalette.likes || 0) + 1 })
      .where(eq(palettes.id, id))
      .returning();
    return palette || undefined;
  }

  // Blog post methods
  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post || undefined;
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post || undefined;
  }

  async getBlogPosts(category?: string, limit = 50): Promise<BlogPost[]> {
    let query = db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt));

    if (category) {
      query = db.select().from(blogPosts).where(eq(blogPosts.category, category)).orderBy(desc(blogPosts.publishedAt));
    }

    return await query.limit(limit);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db.insert(blogPosts).values(insertPost).returning();
    return post;
  }

  // Color of the day methods
  async getColorOfTheDay(date: string): Promise<ColorOfTheDay | undefined> {
    // Mock implementation with rotating colors based on date
    const colors = [
      {
        hex: "#6366F1",
        name: "Indigo Breeze",
        description: "A calming indigo that evokes feelings of tranquility and wisdom.",
        meaning: "Indigo represents intuition, perception, and spiritual awareness. It's associated with deep thinking and introspection.",
        usageTips: "Perfect for meditation apps, educational platforms, and professional services. Use with cream or light gray for optimal readability."
      },
      {
        hex: "#F59E0B",
        name: "Golden Sunset",
        description: "A warm, inviting gold that radiates positivity and energy.",
        meaning: "Gold symbolizes success, achievement, and luxury. It represents wisdom, illumination, and divine power.",
        usageTips: "Excellent for premium brands, success-oriented content, and celebratory designs. Pair with deep blues or rich purples."
      },
      {
        hex: "#10B981",
        name: "Emerald Forest",
        description: "A vibrant green that embodies growth, nature, and harmony.",
        meaning: "Green represents balance, growth, and renewal. It's associated with nature, health, and prosperity.",
        usageTips: "Ideal for environmental brands, health apps, and growth-focused content. Works beautifully with earth tones."
      },
      {
        hex: "#EF4444",
        name: "Crimson Fire",
        description: "A bold red that commands attention and conveys passion.",
        meaning: "Red symbolizes energy, passion, and action. It represents strength, courage, and determination.",
        usageTips: "Perfect for call-to-action buttons, urgent notifications, and energetic brands. Use sparingly to maintain impact."
      },
      {
        hex: "#8B5CF6",
        name: "Royal Amethyst",
        description: "A regal purple that inspires creativity and spiritual connection.",
        meaning: "Purple represents creativity, mystery, and nobility. It's associated with imagination and spiritual awareness.",
        usageTips: "Great for creative brands, luxury products, and artistic platforms. Combine with gold accents for elegance."
      },
      {
        hex: "#06B6D4",
        name: "Ocean Teal",
        description: "A refreshing blue-green that evokes clarity and communication.",
        meaning: "Teal combines the calming qualities of blue with the refreshing qualities of green. It represents clarity and healing.",
        usageTips: "Excellent for healthcare, communication apps, and clean interfaces. Pairs well with warm grays and whites."
      },
      {
        hex: "#F97316",
        name: "Sunset Orange",
        description: "An energetic orange that radiates warmth and enthusiasm.",
        meaning: "Orange represents enthusiasm, creativity, and determination. It combines the energy of red with the happiness of yellow.",
        usageTips: "Perfect for sports brands, creative agencies, and motivational content. Use with blues for complementary contrast."
      }
    ];

    // Use date to select a color (rotating weekly)
    const dateObj = new Date(date);
    const dayOfYear = Math.floor((dateObj.getTime() - new Date(dateObj.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const colorIndex = Math.floor(dayOfYear / 7) % colors.length;
    const selectedColor = colors[colorIndex];

    const color: ColorOfTheDay = {
      id: "color-" + date,
      date,
      hex: selectedColor.hex,
      name: selectedColor.name,
      description: selectedColor.description,
      meaning: selectedColor.meaning,
      usageTips: selectedColor.usageTips,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return color || undefined;
  }

  async createColorOfTheDay(insertColor: InsertColorOfTheDay): Promise<ColorOfTheDay> {
    const [color] = await db.insert(colorOfTheDay).values(insertColor).returning();
    return color;
  }
}

export const storage = new DatabaseStorage();