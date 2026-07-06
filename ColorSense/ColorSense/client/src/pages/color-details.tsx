
import { useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Copy, Heart, Palette, Eye, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import { generateColorVariations, formatColorValues, generateHarmony, getContrastRatio } from "@/lib/color-utils";
import { useToast } from "@/hooks/use-toast";

// This would typically come from a database or API
const getColorByName = (name: string) => {
  const colorDatabase = {
    "Crimson Red": {
      name: "Crimson Red",
      hex: "#DC143C",
      category: "Red",
      description: "A deep, rich red with a slight blue undertone that exudes sophistication and power.",
      meaning: "Represents passion, love, energy, and strength. Often associated with courage and determination.",
      usageTips: "Perfect for call-to-action buttons, headers, and accent elements. Use sparingly to avoid overwhelming users.",
      tags: ["bold", "passionate", "energetic", "warm"],
      popularity: 85,
      history: "Crimson derives from the Arabic word 'qirmiz' meaning 'red'. This color has been prized since ancient times and was often reserved for royalty and religious ceremonies.",
      psychology: "Crimson red stimulates energy and can increase heart rate. It's associated with power, passion, and urgency in Western cultures.",
      accessibility: "Ensure sufficient contrast when using crimson as text color. Works well on light backgrounds but may need adjustment for accessibility compliance.",
      complementary: ["#14DC94"],
      analogous: ["#DC1464", "#DC6414"],
      triadic: ["#3CDC14", "#143CDC"]
    },
    // Add more colors as needed
  };
  
  return colorDatabase[name as keyof typeof colorDatabase];
};

export default function ColorDetails() {
  const params = useParams();
  const { toast } = useToast();
  const colorName = decodeURIComponent(params.name || "");
  const color = getColorByName(colorName);

  if (!color) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Color Not Found</h1>
            <p className="text-gray-600 mb-8">The color "{colorName}" could not be found in our library.</p>
            <Link href="/color-library">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Color Library
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const variations = generateColorVariations(color.hex, 5);
  const colorValues = formatColorValues(color.hex);
  const complementary = generateHarmony(color.hex, 'complementary');
  const analogous = generateHarmony(color.hex, 'analogous');
  const triadic = generateHarmony(color.hex, 'triadic');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard.`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="color-details-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/color-library">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Library
            </Button>
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-16 h-16 rounded-lg border-2 border-gray-300"
              style={{ backgroundColor: color.hex }}
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900" data-testid="color-name">
                {color.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">{color.category}</Badge>
                <span className="font-mono text-lg">{color.hex}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(color.hex, "Color code")}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Color Display */}
          <div className="lg:col-span-2 space-y-6">
            {/* Large Color Swatch */}
            <Card>
              <div
                className="h-48 flex items-center justify-center relative"
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="text-white text-center">
                    <h2 className="text-4xl font-bold mb-2">{color.name}</h2>
                    <p className="text-xl font-mono">{color.hex}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Color Information */}
            <Card>
              <CardHeader>
                <CardTitle>About This Color</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">{color.description}</p>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Color Meaning</h4>
                  <p className="text-gray-600">{color.meaning}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Usage Tips</h4>
                  <p className="text-gray-600">{color.usageTips}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {color.tags.map(tag => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Color Variations */}
            <Card>
              <CardHeader>
                <CardTitle>Color Variations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Shades (Darker)</h4>
                  <div className="grid grid-cols-5 gap-2">
                    {variations.shades.map((shade, i) => (
                      <div key={i} className="text-center">
                        <div
                          className="w-full h-12 rounded border border-gray-300 cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: shade }}
                          onClick={() => copyToClipboard(shade, "Shade color")}
                          title={`Click to copy ${shade}`}
                        />
                        <p className="text-xs font-mono mt-1">{shade}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Tints (Lighter)</h4>
                  <div className="grid grid-cols-5 gap-2">
                    {variations.tints.map((tint, i) => (
                      <div key={i} className="text-center">
                        <div
                          className="w-full h-12 rounded border border-gray-300 cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: tint }}
                          onClick={() => copyToClipboard(tint, "Tint color")}
                          title={`Click to copy ${tint}`}
                        />
                        <p className="text-xs font-mono mt-1">{tint}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Color Values */}
            <Card>
              <CardHeader>
                <CardTitle>Color Values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">HEX</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">{colorValues.hex}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(colorValues.hex, "HEX value")}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">RGB</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{colorValues.rgb}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(colorValues.rgb, "RGB value")}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">HSL</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{colorValues.hsl}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(colorValues.hsl, "HSL value")}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">CMYK</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{colorValues.cmyk}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(colorValues.cmyk, "CMYK value")}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Color Harmonies */}
            <Card>
              <CardHeader>
                <CardTitle>Color Harmonies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Complementary</h4>
                  <div className="flex gap-1">
                    {complementary.map((harmonyColor, i) => (
                      <div
                        key={i}
                        className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                        style={{ backgroundColor: harmonyColor }}
                        onClick={() => copyToClipboard(harmonyColor, "Complementary color")}
                        title={harmonyColor}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Analogous</h4>
                  <div className="flex gap-1">
                    {analogous.map((harmonyColor, i) => (
                      <div
                        key={i}
                        className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                        style={{ backgroundColor: harmonyColor }}
                        onClick={() => copyToClipboard(harmonyColor, "Analogous color")}
                        title={harmonyColor}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Triadic</h4>
                  <div className="flex gap-1">
                    {triadic.map((harmonyColor, i) => (
                      <div
                        key={i}
                        className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                        style={{ backgroundColor: harmonyColor }}
                        onClick={() => copyToClipboard(harmonyColor, "Triadic color")}
                        title={harmonyColor}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href={`/create-palette?color=${encodeURIComponent(color.hex)}`}>
                  <Button className="w-full" variant="outline">
                    <Palette className="h-4 w-4 mr-2" />
                    Create Palette
                  </Button>
                </Link>
                <Link href={`/palette-visualizer?colors=${encodeURIComponent(color.hex)}`}>
                  <Button className="w-full" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Visualize
                  </Button>
                </Link>
                <Button className="w-full" variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Save to Favorites
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
