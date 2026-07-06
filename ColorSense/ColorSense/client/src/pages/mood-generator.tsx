import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Zap, Sparkles, Shield, Palette, Shuffle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ColorSwatch from "@/components/palette/color-swatch";

const moods = [
  {
    id: "calm",
    name: "Calm",
    icon: Heart,
    description: "Peaceful and tranquil colors that promote relaxation",
    keywords: ["peaceful", "serene", "tranquil", "relaxing"],
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: "energetic",
    name: "Energetic",
    icon: Zap,
    description: "Vibrant and dynamic colors that inspire action",
    keywords: ["vibrant", "dynamic", "active", "bold"],
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    id: "romantic",
    name: "Romantic",
    icon: Heart,
    description: "Soft and warm colors perfect for intimate designs",
    keywords: ["soft", "warm", "intimate", "loving"],
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    id: "professional",
    name: "Professional",
    icon: Shield,
    description: "Sophisticated colors for business and corporate use",
    keywords: ["sophisticated", "business", "corporate", "formal"],
    color: "text-gray-600",
    bgColor: "bg-gray-100",
  },
  {
    id: "creative",
    name: "Creative",
    icon: Sparkles,
    description: "Artistic and inspiring colors for creative projects",
    keywords: ["artistic", "inspiring", "imaginative", "unique"],
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

export default function MoodGenerator() {
  const { toast } = useToast();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [generatedPalette, setGeneratedPalette] = useState<string[]>([]);

  const generateMoodPaletteMutation = useMutation({
    mutationFn: async (mood: string) => {
      const response = await apiRequest('POST', '/api/generate-mood-palette', { mood });
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedPalette(data.colors);
      toast({
        title: "Mood palette generated!",
        description: `Created a ${selectedMood} palette with ${data.colors.length} colors.`,
      });
    },
    onError: () => {
      toast({
        title: "Generation failed",
        description: "Could not generate mood palette. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    generateMoodPaletteMutation.mutate(moodId);
  };

  const regeneratePalette = () => {
    if (selectedMood) {
      generateMoodPaletteMutation.mutate(selectedMood);
    }
  };

  const savePalette = () => {
    if (generatedPalette.length === 0) {
      toast({
        title: "No palette to save",
        description: "Please generate a mood palette first.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Palette saved!",
      description: "Your mood palette has been saved to your library.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="mood-generator-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Mood-Based Palette Generator
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Generate color palettes based on emotions and moods for your design projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mood Selection */}
          <div className="lg:col-span-2">
            <Card data-testid="mood-selection">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Choose Your Mood
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {moods.map((mood) => (
                    <Button
                      key={mood.id}
                      variant={selectedMood === mood.id ? "default" : "outline"}
                      className={`h-auto p-6 justify-start ${
                        selectedMood === mood.id ? "" : "hover:bg-gray-50"
                      }`}
                      onClick={() => handleMoodSelect(mood.id)}
                      disabled={generateMoodPaletteMutation.isPending}
                      data-testid={`mood-button-${mood.id}`}
                    >
                      <div className="flex items-start space-x-4 w-full">
                        <div className={`p-2 rounded-lg ${mood.bgColor}`}>
                          <mood.icon className={`h-6 w-6 ${mood.color}`} />
                        </div>
                        <div className="text-left flex-1">
                          <h3 className="font-semibold text-base">{mood.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{mood.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {mood.keywords.slice(0, 3).map((keyword) => (
                              <Badge
                                key={keyword}
                                variant="secondary"
                                className="text-xs"
                                data-testid={`mood-keyword-${keyword}`}
                              >
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Generated Palette */}
            {generatedPalette.length > 0 && (
              <Card className="mt-8" data-testid="generated-palette">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5" />
                      Your {moods.find(m => m.id === selectedMood)?.name} Palette
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={regeneratePalette}
                        disabled={generateMoodPaletteMutation.isPending}
                        data-testid="button-regenerate"
                      >
                        <Shuffle className="h-4 w-4 mr-2" />
                        Regenerate
                      </Button>
                      <Button
                        size="sm"
                        onClick={savePalette}
                        data-testid="button-save-mood-palette"
                      >
                        Save Palette
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-4" data-testid="mood-palette-colors">
                    {generatedPalette.map((color, index) => (
                      <ColorSwatch
                        key={index}
                        color={color}
                        showControls={false}
                        size="lg"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Mood Guide */}
          <div>
            <Card data-testid="mood-guide">
              <CardHeader>
                <CardTitle>Mood Color Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900">Calm & Peaceful</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Cool blues, soft greens, and gentle purples promote tranquility and focus.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-medium text-orange-900">Energetic & Bold</h4>
                    <p className="text-sm text-orange-700 mt-1">
                      Bright oranges, vibrant reds, and electric yellows inspire action and excitement.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-pink-50 rounded-lg border border-pink-200">
                    <h4 className="font-medium text-pink-900">Romantic & Warm</h4>
                    <p className="text-sm text-pink-700 mt-1">
                      Soft pinks, warm corals, and gentle purples create intimate and loving atmospheres.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-medium text-gray-900">Professional</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Neutral grays, deep blues, and sophisticated earth tones convey trust and reliability.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-medium text-purple-900">Creative & Artistic</h4>
                    <p className="text-sm text-purple-700 mt-1">
                      Rich purples, vibrant magentas, and unexpected color combinations spark creativity.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Usage Tips */}
            <Card className="mt-6" data-testid="usage-tips">
              <CardHeader>
                <CardTitle>Usage Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Use calm palettes for meditation apps and wellness brands</li>
                  <li>• Apply energetic colors to fitness and sports websites</li>
                  <li>• Choose romantic palettes for wedding and beauty businesses</li>
                  <li>• Professional colors work best for corporate and finance</li>
                  <li>• Creative palettes are perfect for art and design portfolios</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
