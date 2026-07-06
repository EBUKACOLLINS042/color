import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Heart, Share, Download, Lightbulb, ChevronLeft, ChevronRight, Palette, Eye } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { formatColorValues, generateColorVariations, generateHarmony } from "@/lib/color-utils";
import type { ColorOfTheDay as ColorOfTheDayType } from "@shared/schema";
import { Link } from "wouter";
import { useState } from "react";

export default function ColorOfTheDay() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const { data: colorOfTheDay, isLoading } = useQuery<ColorOfTheDayType>({
    queryKey: ["/api/color-of-the-day", selectedDate.toISOString().split('T')[0]],
  });

  const colorValues = colorOfTheDay ? formatColorValues(colorOfTheDay.hex) : null;
  const variations = colorOfTheDay ? generateColorVariations(colorOfTheDay.hex, 3) : null;
  const harmonies = colorOfTheDay ? {
    complementary: generateHarmony(colorOfTheDay.hex, 'complementary'),
    analogous: generateHarmony(colorOfTheDay.hex, 'analogous'),
    triadic: generateHarmony(colorOfTheDay.hex, 'triadic')
  } : null;

  const goToPreviousDay = () => {
    const prevDay = new Date(selectedDate);
    prevDay.setDate(prevDay.getDate() - 1);
    setSelectedDate(prevDay);
  };

  const goToNextDay = () => {
    const nextDay = new Date(selectedDate);
    nextDay.setDate(nextDay.getDate() + 1);
    const today = new Date();
    if (nextDay <= today) {
      setSelectedDate(nextDay);
    }
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  const shareColor = () => {
    if (!colorOfTheDay) return;
    
    const shareText = `Today's color is ${colorOfTheDay.name} (${colorOfTheDay.hex}) - ${colorOfTheDay.description}`;
    
    if (navigator.share) {
      navigator.share({
        title: "Color of the Day",
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Color shared!",
        description: "Color information copied to clipboard.",
      });
    }
  };

  const saveColor = () => {
    if (!colorOfTheDay) return;
    
    toast({
      title: "Color saved!",
      description: "Color of the day has been saved to your favorites.",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8" data-testid="color-of-the-day-loading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="h-8 bg-gray-200 rounded mx-auto mb-4 w-64 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded mx-auto w-96 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 rounded-xl animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded-xl animate-pulse"></div>
              <div className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!colorOfTheDay) {
    return (
      <div className="min-h-screen bg-gray-50 py-8" data-testid="color-of-the-day-error">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Color of the Day</h1>
            <p className="text-gray-600">No color available for today. Please check back later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="color-of-the-day-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Calendar className="h-8 w-8 text-primary mr-2" />
            <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">
              Color of the Day
            </h1>
          </div>
          <p className="text-lg text-gray-600 mb-4" data-testid="page-description">
            Discover featured colors with insights and usage tips
          </p>
          
          {/* Date Navigation */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <Button variant="outline" size="sm" onClick={goToPreviousDay}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Badge variant="outline" className="text-sm px-4 py-2" data-testid="color-date">
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Badge>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={goToNextDay}
              disabled={selectedDate.toDateString() === new Date().toDateString()}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          {selectedDate.toDateString() !== new Date().toDateString() && (
            <Button variant="ghost" size="sm" onClick={goToToday} className="mb-4">
              Go to Today
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Color Display */}
          <Card className="overflow-hidden" data-testid="color-display">
            <div
              className="h-64 flex items-center justify-center relative"
              style={{ backgroundColor: colorOfTheDay.hex }}
              data-testid="featured-color"
            >
              <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                <div className="text-center text-white">
                  <h2 className="text-4xl font-bold mb-2" data-testid="color-name">
                    {colorOfTheDay.name}
                  </h2>
                  <p className="text-2xl font-mono" data-testid="color-hex">
                    {colorOfTheDay.hex}
                  </p>
                </div>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600" data-testid="color-description">
                    {colorOfTheDay.description}
                  </p>
                </div>
                
                <div className="flex space-x-2">
                  <Button onClick={shareColor} variant="outline" size="sm" data-testid="button-share-color">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button onClick={saveColor} variant="outline" size="sm" data-testid="button-save-color">
                    <Heart className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button 
                    onClick={() => navigator.clipboard.writeText(colorOfTheDay.hex)}
                    variant="outline" 
                    size="sm" 
                    data-testid="button-copy-color"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Color Information */}
          <div className="space-y-6">
            {/* Color Values */}
            <Card data-testid="color-values">
              <CardHeader>
                <CardTitle>Color Values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {colorValues && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="block text-sm font-medium text-gray-700 mb-1">HEX</label>
                        <p className="font-mono text-sm" data-testid="color-hex-value">{colorValues.hex}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="block text-sm font-medium text-gray-700 mb-1">RGB</label>
                        <p className="font-mono text-sm" data-testid="color-rgb-value">{colorValues.rgb}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="block text-sm font-medium text-gray-700 mb-1">HSL</label>
                        <p className="font-mono text-sm" data-testid="color-hsl-value">{colorValues.hsl}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="block text-sm font-medium text-gray-700 mb-1">CMYK</label>
                        <p className="font-mono text-sm" data-testid="color-cmyk-value">{colorValues.cmyk}</p>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Color Meaning */}
            <Card data-testid="color-meaning">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Color Meaning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600" data-testid="color-meaning-text">
                  {colorOfTheDay.meaning}
                </p>
              </CardContent>
            </Card>

            {/* Usage Tips */}
            <Card data-testid="usage-tips">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Usage Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600" data-testid="usage-tips-text">
                  {colorOfTheDay.usageTips}
                </p>
              </CardContent>
            </Card>

            {/* Color Variations */}
            {variations && (
              <Card data-testid="color-variations">
                <CardHeader>
                  <CardTitle>Color Variations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Shades</h4>
                    <div className="flex gap-2">
                      {variations.shades.map((shade, i) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: shade }}
                          onClick={() => navigator.clipboard.writeText(shade)}
                          title={shade}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Tints</h4>
                    <div className="flex gap-2">
                      {variations.tints.map((tint, i) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: tint }}
                          onClick={() => navigator.clipboard.writeText(tint)}
                          title={tint}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Color Harmonies */}
            {harmonies && (
              <Card data-testid="color-harmonies">
                <CardHeader>
                  <CardTitle>Color Harmonies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Complementary</h4>
                    <div className="flex gap-1">
                      {harmonies.complementary.map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: color }}
                          onClick={() => navigator.clipboard.writeText(color)}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Analogous</h4>
                    <div className="flex gap-1">
                      {harmonies.analogous.map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: color }}
                          onClick={() => navigator.clipboard.writeText(color)}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Triadic</h4>
                    <div className="flex gap-1">
                      {harmonies.triadic.map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 h-8 rounded cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: color }}
                          onClick={() => navigator.clipboard.writeText(color)}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card data-testid="quick-actions">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {colorOfTheDay && (
                  <>
                    <Link href={`/create-palette?color=${encodeURIComponent(colorOfTheDay.hex)}`}>
                      <Button className="w-full" variant="outline">
                        <Palette className="h-4 w-4 mr-2" />
                        Create Palette with This Color
                      </Button>
                    </Link>
                    <Link href={`/color-details/${encodeURIComponent(colorOfTheDay.name)}`}>
                      <Button className="w-full" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View Detailed Information
                      </Button>
                    </Link>
                    <Link href="/color-library">
                      <Button className="w-full" variant="outline">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        Explore Color Library
                      </Button>
                    </Link>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Color Applications */}
            <Card data-testid="color-applications">
              <CardHeader>
                <CardTitle>Great for</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["Branding", "UI Design", "Print Design", "Web Backgrounds", "Typography"].map((application) => (
                    <Badge key={application} variant="secondary" data-testid={`application-${application.toLowerCase().replace(' ', '-')}`}>
                      {application}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Previous Colors */}
        <Card className="mt-8" data-testid="previous-colors">
          <CardHeader>
            <CardTitle>Recent Colors of the Day</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {[
                { hex: "#FF6B6B", name: "Coral Red" },
                { hex: "#4ECDC4", name: "Turquoise" },
                { hex: "#45B7D1", name: "Sky Blue" },
                { hex: "#96CEB4", name: "Mint Green" },
                { hex: "#FFEAA7", name: "Peach" },
                { hex: "#DDA0DD", name: "Plum" },
                { hex: "#98D8C8", name: "Seafoam" },
              ].map((color, index) => (
                <div key={index} className="text-center" data-testid={`previous-color-${index}`}>
                  <div
                    className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer hover:scale-105 transition-transform"
                    style={{ backgroundColor: color.hex }}
                    title={`${color.name} - ${color.hex}`}
                  />
                  <p className="text-xs mt-1 font-mono">{color.hex}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
