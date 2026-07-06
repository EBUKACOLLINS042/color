
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Palette, Heart, Eye, BookOpen, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import { generateColorVariations, formatColorValues, hexToRgb, rgbToHsl } from "@/lib/color-utils";

interface ColorInfo {
  name: string;
  hex: string;
  category: string;
  description: string;
  meaning: string;
  usageTips: string;
  tags: string[];
  popularity: number;
}

const colorDatabase: ColorInfo[] = [
  // Reds
  {
    name: "Crimson Red",
    hex: "#DC143C",
    category: "Red",
    description: "A deep, rich red with a slight blue undertone that exudes sophistication and power.",
    meaning: "Represents passion, love, energy, and strength. Often associated with courage and determination.",
    usageTips: "Perfect for call-to-action buttons, headers, and accent elements. Use sparingly to avoid overwhelming users.",
    tags: ["bold", "passionate", "energetic", "warm"],
    popularity: 85
  },
  {
    name: "Coral Red",
    hex: "#FF6B6B",
    category: "Red",
    description: "A warm, vibrant red-orange that feels approachable and friendly.",
    meaning: "Conveys enthusiasm, creativity, and warmth. Creates a sense of comfort and approachability.",
    usageTips: "Excellent for social media brands, creative agencies, and friendly interfaces. Works well with cream and mint colors.",
    tags: ["friendly", "warm", "creative", "social"],
    popularity: 92
  },
  {
    name: "Rose Gold",
    hex: "#E8B4B8",
    category: "Red",
    description: "A sophisticated blend of pink and gold that embodies luxury and elegance.",
    meaning: "Symbolizes romance, luxury, and feminine strength. Associated with premium quality and refinement.",
    usageTips: "Ideal for luxury brands, beauty products, and premium services. Pairs beautifully with deep navy or charcoal.",
    tags: ["luxury", "elegant", "feminine", "premium"],
    popularity: 78
  },
  
  // Blues
  {
    name: "Ocean Blue",
    hex: "#006994",
    category: "Blue",
    description: "A deep, calming blue reminiscent of ocean depths, conveying trust and stability.",
    meaning: "Represents trust, loyalty, wisdom, and professionalism. Creates a sense of security and reliability.",
    usageTips: "Perfect for corporate brands, financial services, and healthcare. Use as a primary color for professional interfaces.",
    tags: ["professional", "trustworthy", "calm", "stable"],
    popularity: 94
  },
  {
    name: "Sky Blue",
    hex: "#87CEEB",
    category: "Blue",
    description: "A light, airy blue that evokes feelings of peace and tranquility.",
    meaning: "Symbolizes peace, serenity, and open communication. Associated with clarity and fresh thinking.",
    usageTips: "Great for wellness apps, meditation platforms, and clean interfaces. Works well with white and soft grays.",
    tags: ["peaceful", "clean", "fresh", "calming"],
    popularity: 88
  },
  {
    name: "Midnight Blue",
    hex: "#191970",
    category: "Blue",
    description: "A deep, mysterious blue that bridges the gap between blue and purple.",
    meaning: "Conveys depth, mystery, and sophistication. Associated with knowledge and introspection.",
    usageTips: "Excellent for premium brands, tech companies, and creative portfolios. Use for backgrounds and accent elements.",
    tags: ["mysterious", "sophisticated", "deep", "premium"],
    popularity: 73
  },

  // Greens
  {
    name: "Forest Green",
    hex: "#228B22",
    category: "Green",
    description: "A rich, natural green that embodies growth and environmental consciousness.",
    meaning: "Represents nature, growth, harmony, and sustainability. Associated with health and renewal.",
    usageTips: "Perfect for eco-friendly brands, outdoor companies, and health-focused applications. Pairs well with earth tones.",
    tags: ["natural", "sustainable", "healthy", "growth"],
    popularity: 81
  },
  {
    name: "Mint Green",
    hex: "#98FB98",
    category: "Green",
    description: "A soft, refreshing green that feels cool and rejuvenating.",
    meaning: "Symbolizes freshness, youth, and new beginnings. Creates a sense of calm and renewal.",
    usageTips: "Great for wellness brands, fresh food companies, and spring campaigns. Works beautifully with coral and cream.",
    tags: ["fresh", "young", "calm", "rejuvenating"],
    popularity: 86
  },
  {
    name: "Emerald Green",
    hex: "#50C878",
    category: "Green",
    description: "A vibrant, jewel-toned green that radiates luxury and sophistication.",
    meaning: "Represents prosperity, sophistication, and natural beauty. Associated with wealth and success.",
    usageTips: "Ideal for luxury brands, jewelry companies, and premium services. Use as an accent color for elegant designs.",
    tags: ["luxury", "sophisticated", "prosperous", "vibrant"],
    popularity: 75
  },

  // Yellows
  {
    name: "Sunshine Yellow",
    hex: "#FFD700",
    category: "Yellow",
    description: "A bright, cheerful yellow that radiates warmth and optimism.",
    meaning: "Symbolizes happiness, creativity, and enlightenment. Associated with energy and positive thinking.",
    usageTips: "Perfect for children's brands, creative agencies, and cheerful interfaces. Use sparingly to avoid eye strain.",
    tags: ["cheerful", "optimistic", "creative", "energetic"],
    popularity: 77
  },
  {
    name: "Lemon Yellow",
    hex: "#FFFACD",
    category: "Yellow",
    description: "A soft, pale yellow that feels fresh and clean.",
    meaning: "Conveys freshness, clarity, and new ideas. Creates a sense of lightness and clarity.",
    usageTips: "Great for backgrounds, subtle highlights, and clean interfaces. Works well with gray and blue accents.",
    tags: ["fresh", "clean", "light", "subtle"],
    popularity: 68
  },

  // Purples
  {
    name: "Royal Purple",
    hex: "#7851A9",
    category: "Purple",
    description: "A regal purple that commands attention and respect.",
    meaning: "Represents luxury, creativity, and wisdom. Associated with royalty and spiritual awareness.",
    usageTips: "Excellent for premium brands, creative industries, and wellness services. Use for accent elements and headers.",
    tags: ["regal", "creative", "luxurious", "wise"],
    popularity: 79
  },
  {
    name: "Lavender",
    hex: "#E6E6FA",
    category: "Purple",
    description: "A soft, calming purple with delicate floral undertones.",
    meaning: "Symbolizes tranquility, grace, and femininity. Associated with relaxation and spiritual growth.",
    usageTips: "Perfect for wellness brands, beauty products, and calming interfaces. Pairs beautifully with soft grays and whites.",
    tags: ["tranquil", "graceful", "feminine", "calming"],
    popularity: 84
  },

  // Oranges
  {
    name: "Tangerine",
    hex: "#FF8C00",
    category: "Orange",
    description: "A vibrant orange that energizes and motivates.",
    meaning: "Represents enthusiasm, creativity, and determination. Associated with adventure and confidence.",
    usageTips: "Great for sports brands, creative agencies, and call-to-action elements. Use to create focal points and drive engagement.",
    tags: ["energetic", "creative", "confident", "adventurous"],
    popularity: 82
  },
  {
    name: "Peach",
    hex: "#FFCBA4",
    category: "Orange",
    description: "A soft, warm orange that feels nurturing and approachable.",
    meaning: "Conveys warmth, kindness, and approachability. Creates a sense of comfort and care.",
    usageTips: "Perfect for healthcare, childcare, and friendly service brands. Works well for backgrounds and soft accents.",
    tags: ["warm", "nurturing", "approachable", "comfortable"],
    popularity: 76
  }
];

export default function ColorLibrary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popularity");

  const categories = ["All", ...Array.from(new Set(colorDatabase.map(color => color.category)))];

  const filteredColors = useMemo(() => {
    let filtered = colorDatabase.filter(color => {
      const matchesSearch = color.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           color.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           color.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || color.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "popularity") return b.popularity - a.popularity;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="color-library-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-primary mr-2" />
            <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">
              Color Library
            </h1>
          </div>
          <p className="text-lg text-gray-600 mb-6" data-testid="page-description">
            Explore our comprehensive collection of colors with detailed information, meanings, and usage tips
          </p>
          
          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Link href="/color-of-the-day">
              <Button variant="outline" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Color of the Day
              </Button>
            </Link>
            <Link href="/create-palette">
              <Button variant="outline" className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Create Palette
              </Button>
            </Link>
            <Link href="/color-tools">
              <Button variant="outline" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Color Tools
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search colors by name, tags, or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-input"
                  />
                </div>
              </div>
              
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-auto">
                <TabsList className="grid grid-cols-4 md:grid-cols-8 w-full md:w-auto">
                  {categories.map(category => (
                    <TabsTrigger key={category} value={category} className="text-xs">
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                data-testid="sort-select"
              >
                <option value="popularity">Most Popular</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600" data-testid="results-summary">
            Showing {filteredColors.length} color{filteredColors.length !== 1 ? 's' : ''}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Color Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColors.map((color, index) => (
            <ColorCard key={`${color.hex}-${index}`} color={color} />
          ))}
        </div>

        {filteredColors.length === 0 && (
          <div className="text-center py-12" data-testid="no-results">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No colors found</h3>
            <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ColorCard({ color }: { color: ColorInfo }) {
  const variations = generateColorVariations(color.hex, 3);
  const colorValues = formatColorValues(color.hex);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`color-card-${color.name.toLowerCase().replace(/\s+/g, '-')}`}>
      {/* Color Display */}
      <div
        className="h-32 relative flex items-center justify-center"
        style={{ backgroundColor: color.hex }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <div className="text-white text-center">
            <p className="font-mono text-sm">{color.hex}</p>
          </div>
        </div>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{color.name}</CardTitle>
          <Badge variant="secondary" className="text-xs">
            {color.category}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-mono">{color.hex}</span>
          <Badge variant="outline" className="text-xs">
            {color.popularity}% popularity
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 line-clamp-2">
          {color.description}
        </p>

        {/* Color Variations */}
        <div>
          <h4 className="text-xs font-medium text-gray-700 mb-2">Variations</h4>
          <div className="flex gap-1">
            {variations.shades.map((shade, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded border border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: shade }}
                title={shade}
              />
            ))}
            <div
              className="w-6 h-6 rounded border-2 border-gray-400"
              style={{ backgroundColor: color.hex }}
              title={`${color.name} - ${color.hex}`}
            />
            {variations.tints.map((tint, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded border border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: tint }}
                title={tint}
              />
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {color.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 pt-2">
          <Link href={`/color-details/${encodeURIComponent(color.name)}`}>
            <Button variant="outline" size="sm" className="flex-1">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigator.clipboard.writeText(color.hex)}
            data-testid={`copy-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            Copy
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
