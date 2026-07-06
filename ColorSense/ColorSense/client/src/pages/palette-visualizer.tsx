import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, Monitor, Smartphone, Palette as PaletteIcon, Download, Share, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Palette } from "@shared/schema";

interface VisualizationTemplate {
  id: string;
  name: string;
  description: string;
  category: "web" | "mobile" | "branding" | "print";
  icon: React.ComponentType<{ className?: string }>;
}

const templates: VisualizationTemplate[] = [
  {
    id: "landing-page",
    name: "Landing Page",
    description: "Modern website landing page with hero section",
    category: "web",
    icon: Monitor,
  },
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Data dashboard with charts and widgets",
    category: "web", 
    icon: Monitor,
  },
  {
    id: "mobile-app",
    name: "Mobile App",
    description: "iOS/Android app interface",
    category: "mobile",
    icon: Smartphone,
  },
  {
    id: "business-card",
    name: "Business Card",
    description: "Professional business card design",
    category: "branding",
    icon: Star,
  },
  {
    id: "logo-showcase",
    name: "Logo Showcase",
    description: "Brand identity and logo presentation",
    category: "branding",
    icon: PaletteIcon,
  },
];

export default function PaletteVisualizer() {
  const { toast } = useToast();
  const [selectedPalette, setSelectedPalette] = useState<Palette | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("landing-page");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: palettes, isLoading } = useQuery<Palette[]>({
    queryKey: ["/api/palettes"],
  });

  // Check for temporary palette from generator on load
  useState(() => {
    const tempPaletteData = localStorage.getItem('tempPalette');
    if (tempPaletteData) {
      try {
        const tempPalette = JSON.parse(tempPaletteData);
        setSelectedPalette(tempPalette);
        // Clear the temp palette after using it
        localStorage.removeItem('tempPalette');
        toast({
          title: "Palette loaded!",
          description: "Your generated palette is ready for visualization.",
        });
      } catch (error) {
        console.error('Error loading temp palette:', error);
      }
    }
  });

  const filteredTemplates = selectedCategory === "all" 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  const currentTemplate = templates.find(t => t.id === selectedTemplate);

  const sharePalette = () => {
    if (!selectedPalette) return;
    
    const shareText = `Check out this ${selectedPalette.name} palette visualization on ColorCraft!`;
    
    if (navigator.share) {
      navigator.share({
        title: `${selectedPalette.name} - Palette Visualizer`,
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      toast({
        title: "Link copied!",
        description: "Visualization link copied to clipboard.",
      });
    }
  };

  const exportVisualization = () => {
    if (!selectedPalette) return;
    
    toast({
      title: "Export started",
      description: "Your visualization will be ready for download shortly.",
    });
  };

  const renderVisualization = () => {
    if (!selectedPalette) {
      return (
        <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center" data-testid="no-palette-selected">
          <div className="text-center text-gray-500">
            <PaletteIcon className="h-16 w-16 mx-auto mb-4" />
            <p>Select a palette to start visualizing</p>
          </div>
        </div>
      );
    }

    const colors = selectedPalette.colors;
    const [primary, secondary, accent, background, text] = colors;

    switch (selectedTemplate) {
      case "landing-page":
        return (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden" data-testid="landing-page-viz">
            {/* Header */}
            <div className="p-4 border-b" style={{ backgroundColor: background || colors[4] }}>
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold" style={{ color: text || colors[0] }}>
                  Brand Logo
                </div>
                <div className="flex space-x-4 text-sm" style={{ color: text || colors[0] }}>
                  <span>Home</span>
                  <span>About</span>
                  <span>Services</span>
                  <span>Contact</span>
                </div>
              </div>
            </div>
            
            {/* Hero Section */}
            <div className="p-8 text-center" style={{ backgroundColor: primary }}>
              <h1 className="text-3xl font-bold mb-4 text-white">
                Transform Your Ideas Into Reality
              </h1>
              <p className="text-lg mb-6 text-white/90">
                Professional solutions for modern businesses
              </p>
              <button 
                className="px-6 py-3 rounded-lg font-medium text-white"
                style={{ backgroundColor: accent || colors[2] }}
              >
                Get Started
              </button>
            </div>
            
            {/* Content Section */}
            <div className="p-8" style={{ backgroundColor: background || "#FFFFFF" }}>
              <div className="grid grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="text-center">
                    <div 
                      className="w-16 h-16 rounded-full mx-auto mb-4"
                      style={{ backgroundColor: secondary || colors[1] }}
                    />
                    <h3 className="font-semibold mb-2" style={{ color: text || colors[0] }}>
                      Feature {i}
                    </h3>
                    <p className="text-sm" style={{ color: text || colors[0] }}>
                      Description of feature {i}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "dashboard":
        return (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden" data-testid="dashboard-viz">
            {/* Sidebar */}
            <div className="flex h-96">
              <div className="w-1/4 p-4" style={{ backgroundColor: primary }}>
                <div className="text-white font-bold mb-6">Dashboard</div>
                <div className="space-y-2">
                  {["Overview", "Analytics", "Reports", "Settings"].map((item) => (
                    <div key={item} className="p-2 rounded text-white/80 hover:bg-white/10">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Main Content */}
              <div className="flex-1 p-6" style={{ backgroundColor: background || "#F9FAFB" }}>
                {/* Header */}
                <div className="mb-6">
                  <h1 className="text-2xl font-bold" style={{ color: text || colors[0] }}>
                    Analytics Overview
                  </h1>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="text-sm text-gray-600">Metric {i}</div>
                      <div className="text-2xl font-bold" style={{ color: accent || colors[2] }}>
                        {i * 125}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Chart Area */}
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold" style={{ color: text || colors[0] }}>
                      Performance Chart
                    </h3>
                    <div 
                      className="px-3 py-1 rounded text-white text-sm"
                      style={{ backgroundColor: secondary || colors[1] }}
                    >
                      This Week
                    </div>
                  </div>
                  <div className="h-32 bg-gray-100 rounded flex items-end justify-around p-4">
                    {[40, 70, 45, 80, 60, 90, 55].map((height, i) => (
                      <div
                        key={i}
                        className="w-8 rounded-t"
                        style={{ 
                          height: `${height}%`, 
                          backgroundColor: i % 2 === 0 ? primary : accent || colors[2] 
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "mobile-app":
        return (
          <div className="mx-auto w-64 bg-black rounded-3xl p-2" data-testid="mobile-app-viz">
            <div className="bg-white rounded-2xl overflow-hidden h-96">
              {/* Status Bar */}
              <div className="h-6 bg-black rounded-t-2xl"></div>
              
              {/* Header */}
              <div className="p-4" style={{ backgroundColor: primary }}>
                <div className="flex items-center justify-between">
                  <div className="text-white font-semibold">My App</div>
                  <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4" style={{ backgroundColor: background || "#FFFFFF" }}>
                <div className="text-center mb-6">
                  <div 
                    className="w-20 h-20 rounded-full mx-auto mb-4"
                    style={{ backgroundColor: secondary || colors[1] }}
                  />
                  <h2 className="font-bold" style={{ color: text || colors[0] }}>
                    Welcome Back!
                  </h2>
                  <p className="text-sm text-gray-600">Ready to get started?</p>
                </div>
                
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div 
                        className="w-10 h-10 rounded mr-3"
                        style={{ backgroundColor: accent || colors[2] }}
                      />
                      <div className="flex-1">
                        <div className="font-medium" style={{ color: text || colors[0] }}>
                          Action {i}
                        </div>
                        <div className="text-xs text-gray-500">Description here</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button 
                  className="w-full mt-6 p-3 rounded-lg text-white font-medium"
                  style={{ backgroundColor: primary }}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        );

      case "business-card":
        return (
          <div className="mx-auto" data-testid="business-card-viz">
            <div 
              className="w-80 h-48 rounded-lg shadow-lg p-6 flex flex-col justify-between"
              style={{ backgroundColor: primary }}
            >
              <div>
                <div className="text-white text-xl font-bold mb-1">John Smith</div>
                <div className="text-white/80 text-sm">Creative Director</div>
              </div>
              
              <div 
                className="w-12 h-12 rounded"
                style={{ backgroundColor: accent || colors[2] }}
              />
              
              <div className="text-white/80 text-sm space-y-1">
                <div>john.smith@company.com</div>
                <div>+1 (555) 123-4567</div>
                <div>www.company.com</div>
              </div>
            </div>
          </div>
        );

      case "logo-showcase":
        return (
          <div className="text-center" data-testid="logo-showcase-viz">
            <div 
              className="w-32 h-32 rounded-2xl mx-auto mb-6 flex items-center justify-center"
              style={{ backgroundColor: primary }}
            >
              <div 
                className="w-16 h-16 rounded-full"
                style={{ backgroundColor: accent || colors[2] }}
              />
            </div>
            
            <h2 className="text-2xl font-bold mb-2" style={{ color: text || colors[0] }}>
              Brand Name
            </h2>
            <p className="text-gray-600 mb-6">Tagline goes here</p>
            
            <div className="flex justify-center space-x-4 mb-6">
              {colors.slice(0, 5).map((color, i) => (
                <div key={i} className="text-center">
                  <div 
                    className="w-12 h-12 rounded-lg mb-2"
                    style={{ backgroundColor: color }}
                  />
                  <div className="text-xs font-mono">{color}</div>
                </div>
              ))}
            </div>
            
            <div className="text-sm text-gray-600">
              Primary brand colors and logo usage
            </div>
          </div>
        );

      default:
        return (
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Eye className="h-16 w-16 mx-auto mb-4" />
              <p>Template not found</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="palette-visualizer-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Palette Visualizer
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            See how your color palettes look in real-world design scenarios
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Palette Selection */}
            <Card data-testid="palette-selection">
              <CardHeader>
                <CardTitle className="text-lg">Select Palette</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="flex h-12 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {/* Show current selected palette if it's a temp palette */}
                    {selectedPalette?.isTemp && (
                      <div className="p-3 border-2 border-primary bg-primary/10 rounded-lg">
                        <div className="flex h-6 rounded overflow-hidden mb-2">
                          {selectedPalette.colors.map((color, index) => (
                            <div
                              key={index}
                              className="flex-1"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {selectedPalette.name} 
                          <span className="ml-2 text-xs bg-primary text-white px-2 py-1 rounded">
                            From Generator
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          {selectedPalette.colors.length} colors
                        </div>
                      </div>
                    )}
                    
                    {/* Show saved palettes */}
                    {palettes && palettes.length > 0 ? (
                      palettes.map((palette) => (
                        <div
                          key={palette.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedPalette?.id === palette.id 
                              ? "border-primary bg-primary/5" 
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          onClick={() => setSelectedPalette(palette)}
                          data-testid={`palette-option-${palette.id}`}
                        >
                          <div className="flex h-6 rounded overflow-hidden mb-2">
                            {palette.colors.map((color, index) => (
                              <div
                                key={index}
                                className="flex-1"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {palette.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {palette.colors.length} colors
                          </div>
                        </div>
                      ))
                    ) : !selectedPalette?.isTemp ? (
                  <div className="text-center py-6 text-gray-500">
                        <PaletteIcon className="h-12 w-12 mx-auto mb-2" />
                        <p>No saved palettes available</p>
                        <p className="text-xs mt-1">Create a palette in the generator to visualize it here</p>
                      </div>
                    ) : null}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Template Selection */}
            <Card data-testid="template-selection">
              <CardHeader>
                <CardTitle className="text-lg">Template</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Category
                  </label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger data-testid="category-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="web">Web Design</SelectItem>
                      <SelectItem value="mobile">Mobile Apps</SelectItem>
                      <SelectItem value="branding">Branding</SelectItem>
                      <SelectItem value="print">Print Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  {filteredTemplates.map((template) => (
                    <div
                      key={template.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedTemplate === template.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                      data-testid={`template-${template.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        <template.icon className="h-5 w-5 text-gray-600" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {template.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {template.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            {selectedPalette && (
              <Card data-testid="visualization-actions">
                <CardHeader>
                  <CardTitle className="text-lg">Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    onClick={sharePalette} 
                    variant="outline" 
                    className="w-full"
                    data-testid="share-visualization"
                  >
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button 
                    onClick={exportVisualization} 
                    variant="outline" 
                    className="w-full"
                    data-testid="export-visualization"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Visualization Area */}
          <div className="lg:col-span-3">
            <Card data-testid="visualization-area">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    {selectedPalette ? selectedPalette.name : "Palette Visualization"}
                    {currentTemplate && (
                      <Badge variant="outline" className="ml-2">
                        {currentTemplate.name}
                      </Badge>
                    )}
                  </CardTitle>
                  
                  {selectedPalette && (
                    <div className="flex space-x-1">
                      {selectedPalette.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 rounded border border-white shadow-sm"
                          style={{ backgroundColor: color }}
                          title={color}
                          data-testid={`palette-color-${index}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="bg-gray-100 p-8 rounded-lg">
                  {renderVisualization()}
                </div>
                
                {selectedPalette && currentTemplate && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Visualization Details
                    </h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>• <strong>Palette:</strong> {selectedPalette.name}</p>
                      <p>• <strong>Template:</strong> {currentTemplate.name}</p>
                      <p>• <strong>Colors Used:</strong> {selectedPalette.colors.length}</p>
                      <p>• <strong>Category:</strong> {currentTemplate.category}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}