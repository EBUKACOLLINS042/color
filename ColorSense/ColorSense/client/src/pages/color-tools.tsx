import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Palette, Calculator, Eye, Shuffle } from "lucide-react";
import ColorConverter from "@/components/tools/color-converter";
import ContrastChecker from "@/components/tools/contrast-checker";
import { generateColorVariations, generateHarmony } from "@/lib/color-utils";

export default function ColorTools() {
  const [baseColor, setBaseColor] = useState("#6366F1");
  const [harmonyType, setHarmonyType] = useState<'complementary' | 'triadic' | 'analogous' | 'tetradic'>('complementary');

  const variations = generateColorVariations(baseColor);
  const harmonyColors = generateHarmony(baseColor, harmonyType);

  const accessibilitySimulations = [
    { type: "normal", label: "Normal Vision", colors: [baseColor, "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF"] },
    { type: "protanopia", label: "Protanopia (Red-blind)", colors: [baseColor, "#B8860B", "#B8860B", "#0000FF", "#FFFF00", "#0000FF"] },
    { type: "deuteranopia", label: "Deuteranopia (Green-blind)", colors: [baseColor, "#FF0000", "#FFD700", "#0000FF", "#FFFF00", "#FF00FF"] },
    { type: "tritanopia", label: "Tritanopia (Blue-blind)", colors: [baseColor, "#FF0000", "#00FF00", "#FF0000", "#FF0000", "#00FF00"] },
    { type: "achromatopsia", label: "Achromatopsia (Monochrome)", colors: [baseColor, "#808080", "#808080", "#808080", "#C0C0C0", "#404040"] },
  ];

  const [selectedSimulation, setSelectedSimulation] = useState("normal");

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="color-tools-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Professional Color Tools
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Convert, analyze, and optimize your colors with precision
          </p>
        </div>

        <Tabs defaultValue="converter" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="converter" data-testid="tab-converter">Converter</TabsTrigger>
            <TabsTrigger value="contrast" data-testid="tab-contrast">Contrast</TabsTrigger>
            <TabsTrigger value="variations" data-testid="tab-variations">Variations</TabsTrigger>
            <TabsTrigger value="accessibility" data-testid="tab-accessibility">Accessibility</TabsTrigger>
          </TabsList>

          {/* Color Converter */}
          <TabsContent value="converter">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ColorConverter />
              
              {/* Color Harmonies */}
              <Card data-testid="color-harmonies">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Color Harmonies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Base Color</label>
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-12 h-12 rounded-lg border border-gray-300"
                        style={{ backgroundColor: baseColor }}
                        data-testid="base-color-preview"
                      />
                      <input
                        type="color"
                        value={baseColor}
                        onChange={(e) => setBaseColor(e.target.value)}
                        className="w-12 h-12 rounded border-0 cursor-pointer"
                        data-testid="base-color-input"
                      />
                      <input
                        type="text"
                        value={baseColor}
                        onChange={(e) => setBaseColor(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded font-mono text-sm"
                        data-testid="base-color-text"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Harmony Type</label>
                    <select
                      value={harmonyType}
                      onChange={(e) => setHarmonyType(e.target.value as any)}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      data-testid="harmony-type-select"
                    >
                      <option value="complementary">Complementary</option>
                      <option value="triadic">Triadic</option>
                      <option value="analogous">Analogous</option>
                      <option value="tetradic">Tetradic</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Generated Harmony</label>
                    <div className="grid grid-cols-4 gap-2" data-testid="harmony-colors">
                      {harmonyColors.map((color, index) => (
                        <div key={index} className="text-center">
                          <div
                            className="w-full h-12 rounded-lg border border-gray-300"
                            style={{ backgroundColor: color }}
                            data-testid={`harmony-color-${index}`}
                          />
                          <span className="text-xs font-mono mt-1 block">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Contrast Checker */}
          <TabsContent value="contrast">
            <ContrastChecker />
          </TabsContent>

          {/* Color Variations */}
          <TabsContent value="variations">
            <Card data-testid="color-variations">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shuffle className="h-5 w-5" />
                  Color Variations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Base Color</label>
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-12 h-12 rounded-lg border border-gray-300"
                      style={{ backgroundColor: baseColor }}
                      data-testid="variations-base-color"
                    />
                    <input
                      type="text"
                      value={baseColor}
                      onChange={(e) => setBaseColor(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded font-mono text-sm"
                      data-testid="variations-color-input"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Tints (Adding White)</h4>
                    <div className="grid grid-cols-5 gap-2" data-testid="color-tints">
                      {variations.tints.map((color, index) => (
                        <div key={index} className="text-center">
                          <div
                            className="w-full h-12 rounded-lg border border-gray-300"
                            style={{ backgroundColor: color }}
                            data-testid={`tint-${index}`}
                          />
                          <span className="text-xs font-mono mt-1 block">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Shades (Adding Black)</h4>
                    <div className="grid grid-cols-5 gap-2" data-testid="color-shades">
                      {variations.shades.map((color, index) => (
                        <div key={index} className="text-center">
                          <div
                            className="w-full h-12 rounded-lg border border-gray-300"
                            style={{ backgroundColor: color }}
                            data-testid={`shade-${index}`}
                          />
                          <span className="text-xs font-mono mt-1 block">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Accessibility Simulator */}
          <TabsContent value="accessibility">
            <Card data-testid="accessibility-simulator">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Accessibility Simulator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Simulation Type</label>
                  <select
                    value={selectedSimulation}
                    onChange={(e) => setSelectedSimulation(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded"
                    data-testid="simulation-type-select"
                  >
                    {accessibilitySimulations.map((sim) => (
                      <option key={sim.type} value={sim.type}>
                        {sim.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Sample Palette</h4>
                  <div className="grid grid-cols-6 gap-2 mb-4" data-testid="accessibility-palette">
                    {accessibilitySimulations
                      .find((sim) => sim.type === selectedSimulation)
                      ?.colors.map((color, index) => (
                        <div key={index} className="text-center">
                          <div
                            className="w-full h-12 rounded-lg border border-gray-300"
                            style={{ backgroundColor: color }}
                            data-testid={`accessibility-color-${index}`}
                          />
                          <span className="text-xs font-mono mt-1 block">{color}</span>
                        </div>
                      ))}
                  </div>
                  <p className="text-sm text-gray-600" data-testid="accessibility-description">
                    This shows how your colors appear to users with {accessibilitySimulations.find((sim) => sim.type === selectedSimulation)?.label.toLowerCase()}.
                  </p>
                </div>

                {selectedSimulation !== "normal" && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <Badge variant="outline" className="border-amber-300 text-amber-800 mr-2">
                        Warning
                      </Badge>
                      <span className="text-sm text-amber-800" data-testid="accessibility-warning">
                        Some colors may be difficult to distinguish for users with {accessibilitySimulations.find((sim) => sim.type === selectedSimulation)?.label.toLowerCase()}.
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
