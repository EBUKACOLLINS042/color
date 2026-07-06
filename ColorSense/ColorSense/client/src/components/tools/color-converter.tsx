import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatColorValues, generateRandomColor } from "@/lib/color-utils";

export default function ColorConverter() {
  const { toast } = useToast();
  const [currentColor, setCurrentColor] = useState("#6366F1");
  
  const colorValues = formatColorValues(currentColor);

  const handleColorChange = (newColor: string) => {
    // Validate hex color format
    if (/^#[0-9A-F]{6}$/i.test(newColor)) {
      setCurrentColor(newColor);
    }
  };

  const copyToClipboard = async (value: string, format: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast({
        title: "Copied!",
        description: `${format} value copied to clipboard`,
      });
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const generateRandomColorValue = () => {
    const newColor = generateRandomColor();
    setCurrentColor(newColor);
    toast({
      title: "Random color generated!",
      description: `New color: ${newColor}`,
    });
  };

  return (
    <Card data-testid="color-converter">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Color Converter</span>
          <Button
            variant="outline"
            size="sm"
            onClick={generateRandomColorValue}
            data-testid="generate-random-color"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Random
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Color Preview */}
        <div className="flex items-center space-x-4">
          <div
            className="w-16 h-16 rounded-lg border border-gray-300 shadow-sm"
            style={{ backgroundColor: currentColor }}
            data-testid="color-preview"
          />
          <div className="flex-1">
            <Label htmlFor="color-input">Color</Label>
            <div className="flex space-x-2">
              <Input
                id="color-input"
                type="color"
                value={currentColor}
                onChange={(e) => setCurrentColor(e.target.value)}
                className="w-16 h-10 p-1 border border-gray-300 rounded"
                data-testid="color-picker"
              />
              <Input
                value={currentColor}
                onChange={(e) => handleColorChange(e.target.value)}
                className="flex-1 font-mono"
                placeholder="#000000"
                data-testid="color-hex-input"
              />
            </div>
          </div>
        </div>

        {/* Color Formats */}
        <div className="grid grid-cols-1 gap-4">
          {[
            { label: "HEX", value: colorValues.hex, key: "hex" },
            { label: "RGB", value: colorValues.rgb, key: "rgb" },
            { label: "HSL", value: colorValues.hsl, key: "hsl" },
            { label: "CMYK", value: colorValues.cmyk, key: "cmyk" },
          ].map((format) => (
            <div key={format.key} className="p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-sm font-medium text-gray-700 mb-1 block">
                    {format.label}
                  </Label>
                  <Input
                    value={format.value}
                    readOnly
                    className="font-mono text-sm bg-gray-50"
                    data-testid={`${format.key}-value`}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(format.value, format.label)}
                  className="ml-2"
                  data-testid={`copy-${format.key}`}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Color Information */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Color Information</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• HEX: Hexadecimal color notation used in web development</p>
            <p>• RGB: Red, Green, Blue values from 0-255</p>
            <p>• HSL: Hue (0-360°), Saturation (0-100%), Lightness (0-100%)</p>
            <p>• CMYK: Cyan, Magenta, Yellow, Black values for print</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
