import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Image as ImageIcon, Download, Crosshair, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import ColorSwatch from "@/components/palette/color-swatch";

interface ExtractedColor {
  hex: string;
  rgb: string;
  hsl: string;
}

export default function PickFromImage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [extractedColors, setExtractedColors] = useState<ExtractedColor[]>([]);
  const [isPickerMode, setIsPickerMode] = useState(false);
  const [lastPickedColor, setLastPickedColor] = useState("#06B6D4");
  const [pickedColors, setPickedColors] = useState<ExtractedColor[]>([]);

  const extractColorsMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await fetch('/api/extract-colors', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      setExtractedColors(data.colors);
      toast({
        title: "Colors extracted!",
        description: `Found ${data.colors.length} dominant colors in your image.`,
      });
    },
    onError: () => {
      toast({
        title: "Extraction failed",
        description: "Could not extract colors from the image. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file (JPG, PNG, WebP).",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image smaller than 10MB.",
        variant: "destructive",
      });
      return;
    }

    // Create preview URL
    const imageUrl = URL.createObjectURL(file);
    setSelectedImage(imageUrl);
    
    // Extract colors
    extractColorsMutation.mutate(file);
  };

  const handleImageClick = (event: React.MouseEvent<HTMLImageElement>) => {
    if (!isPickerMode) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = event.currentTarget as HTMLImageElement;
    
    if (!ctx) return;
    
    // Set canvas size to match image
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    
    // Draw image on canvas
    ctx.drawImage(img, 0, 0);
    
    // Get click coordinates relative to the image
    const rect = img.getBoundingClientRect();
    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;
    const x = Math.floor((event.clientX - rect.left) * scaleX);
    const y = Math.floor((event.clientY - rect.top) * scaleY);
    
    // Get pixel color data
    const imageData = ctx.getImageData(x, y, 1, 1);
    const [r, g, b] = imageData.data;
    
    // Convert to hex
    const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    
    // Convert to HSL for completeness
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
    
    const pickedColor = {
      hex,
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
    };
    
    setLastPickedColor(hex);
    setPickedColors(prev => [...prev, pickedColor]);
    
    toast({
      title: "Color picked!",
      description: `Selected color: ${hex}`,
    });
  };

  const createPaletteFromColors = () => {
    const allColors = [...extractedColors, ...pickedColors];
    if (allColors.length === 0) {
      toast({
        title: "No colors to use",
        description: "Please extract colors from an image or pick colors using the pixel picker.",
        variant: "destructive",
      });
      return;
    }

    // Remove duplicates based on hex value
    const uniqueColors = allColors.filter((color, index, self) => 
      index === self.findIndex(c => c.hex === color.hex)
    );

    toast({
      title: "Palette created!",
      description: `Created palette with ${uniqueColors.length} unique colors from your image.`,
    });
    
    // In a real implementation, you would save this palette
    console.log('Palette colors:', uniqueColors);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="pick-from-image-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Extract Colors from Images
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Upload any image and instantly extract a beautiful color palette
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Upload Area */}
          <Card data-testid="image-upload-area">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Image Upload
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedImage ? (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={selectedImage}
                      alt="Selected image for color extraction"
                      className={`w-full h-64 object-cover rounded-lg ${isPickerMode ? 'cursor-crosshair' : ''}`}
                      onClick={handleImageClick}
                      data-testid="selected-image"
                    />
                    {isPickerMode && (
                      <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                        <Badge variant="secondary" className="bg-white/90" data-testid="picker-mode-indicator">
                          <Crosshair className="h-4 w-4 mr-1" />
                          Click to pick color
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      size="sm"
                      data-testid="button-change-image"
                    >
                      Change Image
                    </Button>
                    <Button
                      onClick={() => setIsPickerMode(!isPickerMode)}
                      variant={isPickerMode ? "default" : "outline"}
                      size="sm"
                      data-testid="button-toggle-picker"
                    >
                      <Crosshair className="h-4 w-4 mr-2" />
                      Pixel Picker
                    </Button>
                  </div>
                </div>
              ) : (
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  data-testid="file-drop-zone"
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    Click to upload image
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Or drag and drop your image here
                  </p>
                  <p className="text-xs text-gray-500">
                    Supports JPG, PNG, WebP up to 10MB
                  </p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                data-testid="file-input"
              />
            </CardContent>
          </Card>

          {/* Extracted Colors */}
          <Card data-testid="extracted-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Extracted Colors
                {extractColorsMutation.isPending && (
                  <Badge variant="secondary" data-testid="extraction-status">
                    Extracting...
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedColors.length > 0 ? (
                <div className="space-y-4">
                  {extractedColors.map((color, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg" data-testid={`extracted-color-${index}`}>
                      <div
                        className="w-12 h-12 rounded-lg shadow-sm border border-gray-200"
                        style={{ backgroundColor: color.hex }}
                        data-testid={`color-preview-${index}`}
                      />
                      <div className="flex-1">
                        <p className="font-mono text-sm font-medium" data-testid={`color-hex-${index}`}>
                          {color.hex}
                        </p>
                        <p className="text-xs text-gray-600" data-testid={`color-rgb-${index}`}>
                          {color.rgb}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigator.clipboard.writeText(color.hex)}
                        data-testid={`button-copy-color-${index}`}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}

                  <Button
                    className="w-full mt-6"
                    onClick={createPaletteFromColors}
                    data-testid="button-create-palette"
                  >
                    Create Palette from Colors
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8" data-testid="no-colors-state">
                  <div className="text-gray-400 mb-4">
                    <div className="w-16 h-16 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                      <Eye className="h-8 w-8" />
                    </div>
                  </div>
                  <p className="text-gray-600">
                    Upload an image to extract its dominant colors
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Pixel Picker Section */}
        {isPickerMode && (
          <Card className="mt-8" data-testid="pixel-picker-section">
            <CardHeader>
              <CardTitle>Pixel Picker Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4" data-testid="picker-instructions">
                Click anywhere on the image above to pick specific colors
              </p>
              <div className="flex items-center space-x-4 mb-4">
                <Button
                  onClick={() => setIsPickerMode(false)}
                  variant="secondary"
                  data-testid="button-disable-picker"
                >
                  <Crosshair className="h-4 w-4 mr-2" />
                  Disable Picker
                </Button>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Last picked:</span>
                  <div
                    className="w-6 h-6 rounded border border-gray-300"
                    style={{ backgroundColor: lastPickedColor }}
                    data-testid="last-picked-color"
                  />
                  <span className="font-mono text-sm" data-testid="last-picked-hex">
                    {lastPickedColor}
                  </span>
                </div>
                {pickedColors.length > 0 && (
                  <Button
                    onClick={() => setPickedColors([])}
                    variant="outline"
                    size="sm"
                    data-testid="button-clear-picked"
                  >
                    Clear Picked Colors
                  </Button>
                )}
              </div>
              
              {pickedColors.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Picked Colors ({pickedColors.length})</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {pickedColors.map((color, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded" data-testid={`picked-color-${index}`}>
                        <div
                          className="w-8 h-8 rounded border border-gray-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-mono text-sm font-medium truncate">{color.hex}</p>
                          <p className="text-xs text-gray-600 truncate">{color.rgb}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigator.clipboard.writeText(color.hex)}
                          data-testid={`button-copy-picked-${index}`}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
