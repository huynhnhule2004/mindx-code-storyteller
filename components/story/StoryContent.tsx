import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

interface StoryContentProps {
  storyText: string;
}

export function StoryContent({ storyText }: StoryContentProps) {
  return (
    <Card className="border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
          <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-blue-600" />
          Câu Chuyện Ẩn Dụ
        </CardTitle>
        <CardDescription className="text-sm sm:text-base">Hiểu khái niệm qua câu chuyện sinh động</CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line text-foreground">
          {storyText}
        </p>
      </CardContent>
    </Card>
  );
}
