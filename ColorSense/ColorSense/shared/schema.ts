import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const palettes = pgTable("palettes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  colors: text("colors").array().notNull(), // Array of HEX codes
  category: text("category").notNull(), // trending, vintage, minimal, seasonal, etc.
  tags: text("tags").array().default([]),
  likes: integer("likes").default(0),
  userId: varchar("user_id").references(() => users.id),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  author: text("author").notNull(),
  publishedAt: timestamp("published_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const colorOfTheDay = pgTable("color_of_the_day", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull().unique(), // YYYY-MM-DD format
  hex: text("hex").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  meaning: text("meaning").notNull(),
  usageTips: text("usage_tips").notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertPaletteSchema = createInsertSchema(palettes).omit({
  id: true,
  likes: true,
  createdAt: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  publishedAt: true,
  updatedAt: true,
});

export const insertColorOfTheDaySchema = createInsertSchema(colorOfTheDay).omit({
  id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Palette = typeof palettes.$inferSelect;
export type InsertPalette = z.infer<typeof insertPaletteSchema>;

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;

export type ColorOfTheDay = typeof colorOfTheDay.$inferSelect;
export type InsertColorOfTheDay = z.infer<typeof insertColorOfTheDaySchema>;
