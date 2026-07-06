import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Shuffle } from "lucide-react";
import { getContrastRatio, generateRandomColor } from "@/lib/color-utils";

export default function ContrastChecker() {
  const [foregroundColor, setForegroundColor] = useState("#1F2937");
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF");

  const contrastRatio = getContrastRatio(foregroundColor, backgroundColor);
  
  const passesAA = contrastRatio >= 4.5;
  const passesAALarge = contrastRatio >= 3;
  const passesAAA = contrastRatio >= 7;

  const swapColors = () => {
    const temp = foregroundColor;
    setForegroundColor(backgroundColor);
    setBackgroundColor(temp);
  };

  const generateRandomColors = () => {
    setForegroundColor(generateRandomColor());
    setBackgroundColor(generateRandomColor());
  };

  return (
    <Card data-testid="contrast-checker">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Contrast Checker</span>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={swapColors}
              data-testid="swap-colors"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Swap
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={generateRandomColors}
              data-testid="random-colors"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Random
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Color Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="foreground-color">Foreground</Label>
            <div className="flex items-center space-x-2 mt-1">
              <div
                className="w-8 h-8 rounded border border-gray-300"
                style={{ backgroundColor: foregroundColor }}
                data-testid="foreground-preview"
              />
              <Input
                id="foreground-color"
                type="color"
                value={foregroundColor}
                onChange={(e) => setForegroundColor(e.target.value)}
                className="w-8 h-8 p-0 border-0"
                data-testid="foreground-picker"
              />
              <Input
                value={foregroundColor}
                onChange={(e) => setForegroundColor(e.target.value)}
                className="flex-1 font-mono text-sm"
                data-testid="foreground-hex"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="background-color">Background</Label>
            <div className="flex items-center space-x-2 mt-1">
              <div
                className="w-8 h-8 rounded border border-gray-300"
                style={{ backgroundColor: backgroundColor }}
                data-testid="background-preview"
              />
              <Input
                id="background-color"
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-8 h-8 p-0 border-0"
                data-testid="background-picker"
              />
              <Input
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="flex-1 font-mono text-sm"
                data-testid="background-hex"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div
          className="p-6 rounded-lg border border-gray-200"
          style={{ 
            color: foregroundColor, 
            backgroundColor: backgroundColor 
          }}
          data-testid="contrast-preview"
        >
          <h4 className="text-xl font-semibold mb-2">Sample Text</h4>
          <p className="text-sm mb-3">
            This is how your text will look with the selected colors. Make sure it's readable and accessible.
          </p>
          <div className="space-y-2">
            <p className="text-lg font-medium">Large Text Example</p>
            <p className="text-sm">Normal text example for readability testing</p>
            <p className="text-xs">Small text to test minimum contrast requirements</p>
          </div>
        </div>

        {/* Contrast Results */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-sm font-medium">Contrast Ratio</span>
            <span className="font-mono text-lg font-bold" data-testid="contrast-ratio">
              {contrastRatio.toFixed(2)}:1
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <span className="text-sm">Normal Text (AA)</span>
              <Badge 
                variant={passesAA ? "default" : "destructive"} 
                className="text-xs"
                data-testid="aa-normal-result"
              >
                {passesAA ? "PASS" : "FAIL"}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <span className="text-sm">Large Text (AA)</span>
              <Badge 
                variant={passesAALarge ? "default" : "destructive"} 
                className="text-xs"
                data-testid="aa-large-result"
              >
                {passesAALarge ? "PASS" : "FAIL"}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <span className="text-sm">Enhanced (AAA)</span>
              <Badge 
                variant={passesAAA ? "default" : "destructive"} 
                className="text-xs"
                data-testid="aaa-result"
              >
                {passesAAA ? "PASS" : "FAIL"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Guidelines */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">WCAG Guidelines</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• <strong>AA Normal Text:</strong> 4.5:1 minimum ratio</p>
            <p>• <strong>AA Large Text:</strong> 3:1 minimum ratio (18pt+ or 14pt+ bold)</p>
            <p>• <strong>AAA Enhanced:</strong> 7:1 minimum ratio for better accessibility</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
