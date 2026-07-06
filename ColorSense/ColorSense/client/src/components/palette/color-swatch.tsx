import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Lock, Unlock, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ColorSwatchProps {
  color: string;
  locked?: boolean;
  showControls?: boolean;
  size?: "sm" | "md" | "lg";
  onToggleLock?: () => void;
  onColorChange?: (color: string) => void;
}

export default function ColorSwatch({ 
  color, 
  locked = false, 
  showControls = true,
  size = "md",
  onToggleLock,
  onColorChange 
}: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const sizeClasses = {
    sm: "h-16 w-16",
    md: "h-24 w-24",
    lg: "h-32 w-32"
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(true);
      toast({
        title: "Color copied!",
        description: `${color} copied to clipboard`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy color to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="relative group" data-testid={`color-swatch-${color}`}>
      <div
        className={`${sizeClasses[size]} rounded-lg cursor-pointer hover:scale-105 transition-transform shadow-sm`}
        style={{ backgroundColor: color }}
        onClick={handleCopy}
        data-testid="color-swatch-area"
      />
      
      {showControls && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex space-x-1">
            {onToggleLock && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLock();
                    }}
                    className="h-8 w-8 p-0"
                    data-testid="button-toggle-lock"
                  >
                    {locked ? (
                      <Lock className="h-4 w-4" />
                    ) : (
                      <Unlock className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{locked ? "Unlock color" : "Lock color"}</p>
                </TooltipContent>
              </Tooltip>
            )}
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleCopy}
                  className="h-8 w-8 p-0"
                  data-testid="button-copy-color"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Copy color code</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      )}
      
      <div className="text-center mt-2">
        <p className="text-xs font-mono text-gray-600" data-testid="color-code">
          {color}
        </p>
      </div>
    </div>
  );
}
