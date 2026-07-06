import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import PaletteCard from "@/components/palette/palette-card";
import type { Palette } from "@shared/schema";

const categories = [
  { id: "all", label: "All", count: 0 },
  { id: "trending", label: "Trending", count: 0 },
  { id: "vintage", label: "Vintage", count: 0 },
  { id: "minimal", label: "Minimal", count: 0 },
  { id: "seasonal", label: "Seasonal", count: 0 },
  { id: "nature", label: "Nature", count: 0 },
];

export default function ExplorePalettes() {
  const params = useParams();
  const [selectedCategory, setSelectedCategory] = useState(params.category || "all");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: palettes, isLoading } = useQuery<Palette[]>({
    queryKey: ["/api/palettes", selectedCategory === "all" ? undefined : selectedCategory],
  });

  const filteredPalettes = palettes?.filter(palette =>
    palette.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    palette.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    palette.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50" data-testid="explore-palettes-page">
      {/* Hero Section */}
      <section className="bg-white border-b" data-testid="explore-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
              Explore Curated Palettes
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="page-description">
              Discover beautiful color combinations organized by theme and style
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search palettes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-palettes"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full"
                data-testid={`button-category-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Palettes Grid */}
      <section className="py-12" data-testid="palettes-grid-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Info */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900" data-testid="results-count">
                {isLoading ? (
                  "Loading palettes..."
                ) : (
                  `${filteredPalettes.length} palette${filteredPalettes.length !== 1 ? 's' : ''} found`
                )}
              </h2>
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="mt-1" data-testid="active-category">
                  {categories.find(c => c.id === selectedCategory)?.label}
                </Badge>
              )}
            </div>
            
            <Button variant="outline" size="sm" data-testid="button-filter">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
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
          )}

          {/* Palettes Grid */}
          {!isLoading && filteredPalettes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPalettes.map((palette) => (
                <PaletteCard key={palette.id} palette={palette} />
              ))}
            </div>
          )}

          {/* No Results */}
          {!isLoading && filteredPalettes.length === 0 && searchTerm && (
            <div className="text-center py-12" data-testid="no-results">
              <div className="text-gray-400 mb-4">
                <Filter className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No palettes found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search terms or browse a different category.
              </p>
              <Button onClick={() => setSearchTerm("")} data-testid="button-clear-search">
                Clear Search
              </Button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredPalettes.length === 0 && !searchTerm && (
            <div className="text-center py-12" data-testid="empty-state">
              <div className="text-gray-400 mb-4">
                <div className="h-16 w-16 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                  <Filter className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No palettes in this category</h3>
              <p className="text-gray-600">
                Check back later or try a different category.
              </p>
            </div>
          )}

          {/* Load More */}
          {!isLoading && filteredPalettes.length > 0 && filteredPalettes.length >= 9 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" data-testid="button-load-more">
                Load More Palettes
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
