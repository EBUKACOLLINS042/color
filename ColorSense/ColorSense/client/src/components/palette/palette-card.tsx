import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Download, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Palette } from "@shared/schema";

interface PaletteCardProps {
  palette: Palette;
  onLike?: (id: string) => void;
  onView?: (id: string) => void;
}

export default function PaletteCard({ palette, onLike, onView }: PaletteCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow" data-testid={`palette-card-${palette.id}`}>
      {/* Color strips */}
      <div className="flex h-32">
        {palette.colors.map((color, index) => (
          <div
            key={index}
            className="flex-1 cursor-pointer hover:scale-105 transition-transform"
            style={{ backgroundColor: color }}
            title={color}
            data-testid={`color-swatch-${index}`}
          />
        ))}
      </div>
      
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          <Badge variant="secondary" className="text-xs" data-testid="palette-category">
            {palette.category.toUpperCase()}
          </Badge>
          {palette.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs" data-testid={`palette-tag-${tag}`}>
              {tag}
            </Badge>
          ))}
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2" data-testid="palette-name">
          {palette.name}
        </h3>
        
        {palette.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2" data-testid="palette-description">
            {palette.description}
          </p>
        )}
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-1">
            {palette.colors.slice(0, 2).map((color, index) => (
              <Badge key={index} variant="outline" className="text-xs font-mono" data-testid={`palette-color-${index}`}>
                {color}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike?.(palette.id)}
              className="text-gray-400 hover:text-red-500"
              data-testid="button-like-palette"
            >
              <Heart className="h-4 w-4" />
              {palette.likes && palette.likes > 0 && (
                <span className="ml-1 text-xs">{palette.likes}</span>
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView?.(palette.id)}
              className="text-gray-400 hover:text-primary"
              data-testid="button-view-palette"
            >
              <Eye className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-primary"
              data-testid="button-download-palette"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
