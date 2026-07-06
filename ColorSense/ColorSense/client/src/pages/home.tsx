import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Palette, Image, Wrench, Heart, GraduationCap, Users, Eye } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import PaletteCard from "@/components/palette/palette-card";
import type { Palette as PaletteType } from "@shared/schema";

export default function Home() {
  const { data: featuredPalettes, isLoading } = useQuery<PaletteType[]>({
    queryKey: ["/api/palettes"],
    select: (data) => data?.slice(0, 6) || [],
  });

  const features = [
    {
      icon: Palette,
      title: "Create Palettes",
      description: "Build custom color palettes with our intuitive editor. Lock colors, generate variations, and export in multiple formats.",
      href: "/create-palette",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Image,
      title: "Extract from Images",
      description: "Upload any image and automatically extract dominant colors or pick specific pixels for your palette.",
      href: "/pick-from-image",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      icon: Eye,
      title: "Palette Visualizer",
      description: "See how your color palettes look in real-world scenarios like websites, mobile apps, and branding materials.",
      href: "/palette-visualizer",
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
    {
      icon: Wrench,
      title: "Color Tools",
      description: "Convert between color formats, generate harmonies, and check accessibility compliance with WCAG standards.",
      href: "/color-tools",
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      icon: Heart,
      title: "Mood Generator",
      description: "Generate palettes based on emotions and moods. Perfect for branding and storytelling projects.",
      href: "/mood-generator",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: GraduationCap,
      title: "Learn Color Theory",
      description: "Master color theory with our comprehensive guides, tutorials, and interactive learning tools.",
      href: "/learn-colors",
      color: "text-pink-600",
      bgColor: "bg-pink-100",
    },
    {
      icon: Users,
      title: "Community Palettes",
      description: "Explore thousands of palettes created by our community. Share your creations and get inspired.",
      href: "/explore-palettes",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-purple-500/5" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" data-testid="hero-title">
              Professional Color Tools for{" "}
              <span className="text-primary">Designers</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-testid="hero-description">
              Create stunning color palettes, extract colors from images, and explore thousands of curated color schemes. 
              Everything you need for your next design project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/create-palette">
                <Button size="lg" className="px-8 py-3" data-testid="button-start-creating">
                  Start Creating
                </Button>
              </Link>
              <Link href="/explore-palettes">
                <Button variant="outline" size="lg" className="px-8 py-3" data-testid="button-explore-palettes">
                  Explore Palettes
                </Button>
              </Link>
            </div>
            
            {/* Hero Color Palette Display */}
            <div className="flex justify-center space-x-2 mb-8" data-testid="hero-palette">
              {["#EF4444", "#F97316", "#EAB308", "#22C55E", "#3B82F6", "#8B5CF6"].map((color, index) => (
                <div
                  key={index}
                  className="w-16 h-16 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: color }}
                  title={color}
                  data-testid={`hero-color-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="features-title">
              Everything You Need for Color Design
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="features-description">
              From palette creation to accessibility testing, we've got all the tools professionals need.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow" data-testid={`feature-card-${index}`}>
                <CardContent className="p-8">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className={`${feature.color} text-xl h-6 w-6`} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2" data-testid={`feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4" data-testid={`feature-description-${index}`}>
                    {feature.description}
                  </p>
                  <Link href={feature.href}>
                    <Button variant="link" className={`${feature.color} p-0 h-auto font-medium`} data-testid={`feature-link-${index}`}>
                      Try Tool →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Palettes */}
      <section className="py-20 bg-gray-50" data-testid="featured-palettes-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="featured-palettes-title">
              Featured Palettes
            </h2>
            <p className="text-lg text-gray-600" data-testid="featured-palettes-description">
              Discover beautiful color combinations from our community
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 animate-pulse" data-testid={`palette-skeleton-${i}`}>
                  <div className="h-32 bg-gray-200 rounded-t-xl"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-3 w-3/4"></div>
                    <div className="flex justify-between">
                      <div className="flex space-x-1">
                        <div className="h-6 w-16 bg-gray-200 rounded"></div>
                        <div className="h-6 w-16 bg-gray-200 rounded"></div>
                      </div>
                      <div className="flex space-x-2">
                        <div className="h-8 w-8 bg-gray-200 rounded"></div>
                        <div className="h-8 w-8 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : featuredPalettes && featuredPalettes.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPalettes.map((palette) => (
                  <PaletteCard key={palette.id} palette={palette} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link href="/explore-palettes">
                  <Button variant="outline" size="lg" data-testid="button-view-all-palettes">
                    View All Palettes
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500" data-testid="no-palettes-message">
                No palettes available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
