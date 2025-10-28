import { Badge } from "@/components/ui/badge";
import { Palette } from "lucide-react";

interface StoryHeaderProps {
  concept: string;
  theme: string;
  language: string;
}

export function StoryHeader({ concept, theme, language }: StoryHeaderProps) {
  return (
    <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent break-words">
          {concept}
        </h1>
        <Badge variant="secondary" className="text-xs sm:text-sm w-fit">
          {language}
        </Badge>
      </div>
      <p className="text-lg sm:text-xl text-muted-foreground flex items-center gap-2">
        <Palette className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
        {theme}
      </p>
    </div>
  );
}
