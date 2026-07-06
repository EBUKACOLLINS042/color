import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Shuffle, Undo, Save, Download, Eye, Palette, ExternalLink } from "lucide-react";
import { useLocation } from "wouter";
import ColorSwatch from "@/components/palette/color-swatch";
import { generateRandomPalette, generateHarmony, getContrastRatio, hexToRgb, rgbToHsl, hslToRgb, rgbToHex, generateColorVariations } from "@/lib/color-utils";
import { useToast } from "@/hooks/use-toast";

interface PaletteColor {
  hex: string;
  locked: boolean;
}

export default function CreatePalette() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  // Initialize with a random palette
  const [paletteColors, setPaletteColors] = useState<PaletteColor[]>(() => 
    generateRandomPalette(5).map(color => ({ hex: color, locked: false }))
  );
  
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [paletteName, setPaletteName] = useState("My Palette");
  const [paletteDescription, setPaletteDescription] = useState("");
  
  // Color adjustment states
  const [hue, setHue] = useState(180);
  const [saturation, setSaturation] = useState(70);
  const [lightness, setLightness] = useState(50);

  const selectedColor = paletteColors[selectedColorIndex];

  // Update color adjustments when a different color is selected
  const updateColorAdjustments = (colorHex: string) => {
    const rgb = hexToRgb(colorHex);
    if (rgb) {
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      setHue(hsl.h);
      setSaturation(hsl.s);
      setLightness(hsl.l);
    }
  };

  // Apply color adjustments to selected color
  const applyColorAdjustments = (h: number, s: number, l: number) => {
    if (selectedColor.locked) return;
    
    const rgb = hslToRgb(h, s, l);
    const newHex = rgbToHex(rgb.r, rgb.g, rgb.b);
    
    setPaletteColors(prev => prev.map((color, index) => 
      index === selectedColorIndex ? { ...color, hex: newHex } : color
    ));
  };

  const generateRandomColors = () => {
    const newColors = generateRandomPalette(5);
    setPaletteColors(prev => prev.map((color, index) => 
      color.locked ? color : { ...color, hex: newColors[index] }
    ));
    
    toast({
      title: "Palette generated!",
      description: "New random colors have been generated for unlocked swatches.",
    });
  };

  const toggleColorLock = (index: number) => {
    setPaletteColors(prev => prev.map((color, i) => 
      i === index ? { ...color, locked: !color.locked } : color
    ));
  };

  const generateHarmonyPalette = (type: 'complementary' | 'triadic' | 'analogous' | 'tetradic') => {
    const baseColor = paletteColors[0].hex;
    const harmonyColors = generateHarmony(baseColor, type);
    
    setPaletteColors(prev => prev.map((color, index) => 
      color.locked ? color : { 
        ...color, 
        hex: harmonyColors[index] || generateRandomPalette(1)[0] 
      }
    ));

    toast({
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} harmony generated!`,
      description: "Your palette has been updated with harmonious colors.",
    });
  };

  const exportPalette = (format: 'css' | 'json' | 'png' | 'svg') => {
    const colors = paletteColors.map(c => c.hex);
    
    switch (format) {
      case 'css':
        const cssVars = colors.map((color, index) => `  --color-${index + 1}: ${color};`).join('\n');
        const cssContent = `:root {\n${cssVars}\n}`;
        navigator.clipboard.writeText(cssContent);
        toast({
          title: "CSS exported!",
          description: "CSS variables copied to clipboard.",
        });
        break;
      case 'json':
        const jsonContent = JSON.stringify({ 
          name: paletteName, 
          description: paletteDescription,
          colors: colors,
          createdAt: new Date().toISOString()
        }, null, 2);
        navigator.clipboard.writeText(jsonContent);
        toast({
          title: "JSON exported!",
          description: "Palette data copied to clipboard.",
        });
        break;
      case 'svg':
        const svgWidth = 500;
        const svgHeight = 100;
        const swatchWidth = svgWidth / colors.length;
        
        const svgContent = `<svg width="${svgWidth}" height="${svgHeight}" xmlns="http://www.w3.org/2000/svg">
  <title>${paletteName}</title>
  ${colors.map((color, index) => 
    `<rect x="${index * swatchWidth}" y="0" width="${swatchWidth}" height="${svgHeight}" fill="${color}">
    <title>${color}</title>
  </rect>`
  ).join('\n  ')}
  <text x="10" y="20" font-family="Arial, sans-serif" font-size="12" fill="white" stroke="black" stroke-width="0.5">${paletteName}</text>
</svg>`;
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${paletteName.replace(/\s+/g, '-').toLowerCase()}-palette.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast({
          title: "SVG exported!",
          description: "Palette downloaded as SVG file.",
        });
        break;
      case 'png':
        // Create a canvas to generate PNG
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = 500;
        canvas.height = 100;
        const pngSwatchWidth = canvas.width / colors.length;
        
        // Draw color swatches
        colors.forEach((color, index) => {
          ctx.fillStyle = color;
          ctx.fillRect(index * pngSwatchWidth, 0, pngSwatchWidth, canvas.height);
        });
        
        // Add text label
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
        ctx.font = '14px Arial, sans-serif';
        ctx.strokeText(paletteName, 10, 25);
        ctx.fillText(paletteName, 10, 25);
        
        // Convert to blob and download
        canvas.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${paletteName.replace(/\s+/g, '-').toLowerCase()}-palette.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 'image/png');
        
        toast({
          title: "PNG exported!",
          description: "Palette downloaded as PNG file.",
        });
        break;
    }
  };

  const savePalette = () => {
    // In a real app, this would save to the backend
    toast({
      title: "Palette saved!",
      description: "Your palette has been saved to your library.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="create-palette-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Create Your Perfect Palette
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Build custom color schemes with our professional tools
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Palette Editor */}
          <div className="lg:col-span-2 space-y-6">
            <Card data-testid="palette-editor">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Your Palette
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={generateRandomColors}
                      data-testid="button-generate-random"
                    >
                      <Shuffle className="h-4 w-4 mr-2" />
                      Generate
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      data-testid="button-undo"
                    >
                      <Undo className="h-4 w-4 mr-2" />
                      Undo
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={savePalette}
                      data-testid="button-save-palette"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Color Swatches */}
                <div className="grid grid-cols-5 gap-4 mb-6" data-testid="color-swatches">
                  {paletteColors.map((color, index) => (
                    <div 
                      key={index} 
                      className={`cursor-pointer ${selectedColorIndex === index ? 'ring-2 ring-primary' : ''}`}
                      onClick={() => {
                        setSelectedColorIndex(index);
                        updateColorAdjustments(color.hex);
                      }}
                      data-testid={`color-swatch-${index}`}
                    >
                      <ColorSwatch
                        color={color.hex}
                        locked={color.locked}
                        onToggleLock={() => toggleColorLock(index)}
                        size="lg"
                      />
                    </div>
                  ))}
                </div>

                {/* Palette Info */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="palette-name">Palette Name</Label>
                    <Input
                      id="palette-name"
                      value={paletteName}
                      onChange={(e) => setPaletteName(e.target.value)}
                      placeholder="Enter palette name"
                      data-testid="input-palette-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="palette-description">Description</Label>
                    <Input
                      id="palette-description"
                      value={paletteDescription}
                      onChange={(e) => setPaletteDescription(e.target.value)}
                      placeholder="Describe your palette"
                      data-testid="input-palette-description"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card data-testid="export-options">
              <CardHeader>
                <CardTitle>Export & Visualize</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Export Formats</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { format: 'css' as const, label: 'CSS' },
                      { format: 'json' as const, label: 'JSON' },
                      { format: 'png' as const, label: 'PNG' },
                      { format: 'svg' as const, label: 'SVG' },
                    ].map((option) => (
                      <Button
                        key={option.format}
                        variant="outline"
                        size="sm"
                        onClick={() => exportPalette(option.format)}
                        data-testid={`button-export-${option.format}`}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Visualize</h4>
                  <Button
                    onClick={() => {
                      // Save current palette to localStorage for visualizer to access
                      const paletteData = {
                        id: `temp-${Date.now()}`,
                        name: paletteName,
                        description: paletteDescription,
                        colors: paletteColors.map(c => c.hex),
                        createdAt: new Date().toISOString(),
                        isTemp: true
                      };
                      localStorage.setItem('tempPalette', JSON.stringify(paletteData));
                      setLocation('/palette-visualizer');
                    }}
                    className="w-full"
                    data-testid="button-visualize-palette"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Visualize in Templates
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Accessibility Check */}
            <Card data-testid="accessibility-check">
              <CardHeader>
                <CardTitle>Accessibility Check</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {paletteColors.slice(0, 2).map((color, index) => {
                  const contrastRatio = index === 1 ? getContrastRatio(paletteColors[0].hex, color.hex) : 0;
                  const passes = {
                    aa: contrastRatio >= 4.5,
                    aaLarge: contrastRatio >= 3,
                    aaa: contrastRatio >= 7,
                  };

                  const getSuggestion = (standard: string, currentRatio: number, passes: boolean) => {
                    if (passes) return null;
                    
                    const targetRatio = standard === 'aaa' ? 7 : (standard === 'aa' ? 4.5 : 3);
                    const improvement = ((targetRatio / currentRatio) * 100 - 100).toFixed(0);
                    
                    return (
                      <div className="text-xs text-amber-700 bg-amber-50 p-2 rounded mt-1">
                        <strong>Suggestion:</strong> Increase contrast by ~{improvement}%. 
                        Try making the {paletteColors[0].hex > paletteColors[1].hex ? 'background lighter' : 'text darker'} 
                        or {paletteColors[0].hex > paletteColors[1].hex ? 'text darker' : 'background lighter'}.
                      </div>
                    );
                  };

                  return index === 1 ? (
                    <div key={index} className="space-y-3">
                      <div className="text-sm font-medium">
                        Contrast Ratio: {contrastRatio.toFixed(2)}:1
                      </div>
                      
                      {/* Color Preview */}
                      <div 
                        className="p-3 rounded border text-center"
                        style={{ 
                          backgroundColor: paletteColors[0].hex, 
                          color: paletteColors[1].hex 
                        }}
                        data-testid="accessibility-preview"
                      >
                        <span className="text-sm font-medium">Sample Text Preview</span>
                      </div>

                      {Object.entries(passes).map(([standard, pass]) => (
                        <div key={standard} className="space-y-1">
                          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium">{standard.toUpperCase()}</span>
                              <span className="text-xs text-gray-500">
                                {standard === 'aa' ? '(Normal text - 4.5:1)' : 
                                 standard === 'aaLarge' ? '(Large text - 3:1)' : 
                                 '(Enhanced - 7:1)'}
                              </span>
                            </div>
                            <Badge variant={pass ? "default" : "destructive"} data-testid={`contrast-${standard}`}>
                              {pass ? "PASS" : "FAIL"}
                            </Badge>
                          </div>
                          {getSuggestion(standard, contrastRatio, pass)}
                        </div>
                      ))}

                      {/* Overall Status and General Tips */}
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <h4 className="text-sm font-medium text-blue-900 mb-2">
                          {Object.values(passes).every(p => p) ? '✅ Excellent accessibility!' : '💡 Improvement Tips:'}
                        </h4>
                        {!Object.values(passes).every(p => p) && (
                          <ul className="text-xs text-blue-800 space-y-1">
                            <li>• Darker backgrounds work better with lighter text</li>
                            <li>• Avoid using similar brightness levels for text and background</li>
                            <li>• Test with accessibility tools and real users when possible</li>
                            {contrastRatio < 3 && <li>• <strong>Critical:</strong> This contrast may be unreadable for many users</li>}
                          </ul>
                        )}
                        {Object.values(passes).every(p => p) && (
                          <p className="text-xs text-blue-800">
                            Your color combination meets all WCAG guidelines and will be accessible to users with visual impairments.
                          </p>
                        )}
                      </div>

                      {/* Quick Fix Buttons */}
                      {!Object.values(passes).every(p => p) && (
                        <div className="space-y-2">
                          <h5 className="text-xs font-medium text-gray-700">Quick Fixes:</h5>
                          <div className="grid grid-cols-2 gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs"
                              onClick={() => {
                                const rgb = hexToRgb(paletteColors[1].hex);
                                if (rgb) {
                                  const darker = Math.max(0, Math.min(255, Math.round(rgb.r * 0.7)));
                                  const newHex = rgbToHex(darker, Math.round(rgb.g * 0.7), Math.round(rgb.b * 0.7));
                                  setPaletteColors(prev => prev.map((c, i) => 
                                    i === 1 ? { ...c, hex: newHex } : c
                                  ));
                                  // Update sliders if the modified color is currently selected
                                  if (selectedColorIndex === 1) {
                                    updateColorAdjustments(newHex);
                                  }
                                }
                              }}
                              data-testid="darken-text-button"
                            >
                              Darken Text
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs"
                              onClick={() => {
                                const rgb = hexToRgb(paletteColors[0].hex);
                                if (rgb) {
                                  const lighter = Math.min(255, Math.round(rgb.r * 1.3));
                                  const newHex = rgbToHex(lighter, Math.round(rgb.g * 1.3), Math.round(rgb.b * 1.3));
                                  setPaletteColors(prev => prev.map((c, i) => 
                                    i === 0 ? { ...c, hex: newHex } : c
                                  ));
                                  // Update sliders if the modified color is currently selected
                                  if (selectedColorIndex === 0) {
                                    updateColorAdjustments(newHex);
                                  }
                                }
                              }}
                              data-testid="lighten-background-button"
                            >
                              Lighten Background
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null;
                })}
              </CardContent>
            </Card>
          </div>

          {/* Controls Panel */}
          <div className="space-y-6">
            {/* Color Adjustments */}
            <Card data-testid="color-adjustments">
              <CardHeader>
                <CardTitle>Adjust Selected Color</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Hue: {hue}°</Label>
                  <Slider
                    value={[hue]}
                    onValueChange={([value]) => {
                      setHue(value);
                      applyColorAdjustments(value, saturation, lightness);
                    }}
                    max={360}
                    step={1}
                    className="mt-2"
                    data-testid="slider-hue"
                  />
                </div>
                <div>
                  <Label>Saturation: {saturation}%</Label>
                  <Slider
                    value={[saturation]}
                    onValueChange={([value]) => {
                      setSaturation(value);
                      applyColorAdjustments(hue, value, lightness);
                    }}
                    max={100}
                    step={1}
                    className="mt-2"
                    data-testid="slider-saturation"
                  />
                </div>
                <div>
                  <Label>Lightness: {lightness}%</Label>
                  <Slider
                    value={[lightness]}
                    onValueChange={([value]) => {
                      setLightness(value);
                      applyColorAdjustments(hue, saturation, value);
                    }}
                    max={100}
                    step={1}
                    className="mt-2"
                    data-testid="slider-lightness"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Color Variations */}
            <Card data-testid="color-variations">
              <CardHeader>
                <CardTitle>Color Variations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(() => {
                  const variations = generateColorVariations(selectedColor.hex);
                  return (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-3">Tints (Adding White)</h4>
                        <div className="grid grid-cols-5 gap-2" data-testid="color-tints">
                          {variations.tints.map((color, index) => (
                            <div key={index} className="text-center">
                              <div
                                className="w-full h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                                style={{ backgroundColor: color }}
                                onClick={() => {
                                  if (!selectedColor.locked) {
                                    setPaletteColors(prev => prev.map((c, i) => 
                                      i === selectedColorIndex ? { ...c, hex: color } : c
                                    ));
                                    updateColorAdjustments(color);
                                  }
                                }}
                                title={`Click to apply ${color}`}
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
                                className="w-full h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                                style={{ backgroundColor: color }}
                                onClick={() => {
                                  if (!selectedColor.locked) {
                                    setPaletteColors(prev => prev.map((c, i) => 
                                      i === selectedColorIndex ? { ...c, hex: color } : c
                                    ));
                                    updateColorAdjustments(color);
                                  }
                                }}
                                title={`Click to apply ${color}`}
                                data-testid={`shade-${index}`}
                              />
                              <span className="text-xs font-mono mt-1 block">{color}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Color Harmonies */}
            <Card data-testid="color-harmonies">
              <CardHeader>
                <CardTitle>Color Harmonies</CardTitle>
              </CardHeader>  
              <CardContent className="space-y-3">
                {[
                  { type: 'complementary' as const, name: 'Complementary', desc: 'Colors opposite on the color wheel' },
                  { type: 'triadic' as const, name: 'Triadic', desc: 'Three evenly spaced colors' },
                  { type: 'analogous' as const, name: 'Analogous', desc: 'Adjacent colors on the wheel' },
                  { type: 'tetradic' as const, name: 'Tetradic', desc: 'Four colors forming a rectangle' },
                ].map((harmony) => (
                  <Button
                    key={harmony.type}
                    variant="outline"
                    className="w-full justify-start h-auto p-4"
                    onClick={() => generateHarmonyPalette(harmony.type)}
                    data-testid={`button-harmony-${harmony.type}`}
                  >
                    <div className="text-left">
                      <div className="font-medium">{harmony.name}</div>
                      <div className="text-sm text-gray-600">{harmony.desc}</div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
