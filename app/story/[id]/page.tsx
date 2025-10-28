// app/story/[id]/page.tsx
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Home, Rocket } from "lucide-react";
import { StoryHeader } from "@/components/story/StoryHeader";
import { StoryContent } from "@/components/story/StoryContent";
import { CodeExample } from "@/components/story/CodeExample";
import { QuizSection } from "@/components/story/QuizSection";

export const dynamic = 'force-dynamic';

interface CodeExample {
  language: string;
  explanation: string;
  code: string;
}

interface Story {
  id: number;
  concept: string;
  theme: string;
  language: string;
  story_text: string;
  code_example: CodeExample;
  quiz_question: string;
  quiz_options: string[];
  quiz_answer: string;
  created_at: string;
}

async function getStory(id: string): Promise<Story | null> {
  const numericId = parseInt(id, 10);
  if (isNaN(numericId)) return null;

  const { data, error } = await supabaseAdmin
    .from('stories')
    .select('*')
    .eq('id', numericId)
    .single();

  if (error || !data) {
    console.error("Lỗi lấy story:", error);
    return null;
  }

  return data as Story;
}

interface StoryPageProps {
  params: { id: string } | Promise<{ id: string }>;
}

export default async function StoryPage(props: StoryPageProps) {
  const { id } = await props.params;
  const story = await getStory(id);

  if (!story) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Navigation */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Quay lại
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 w-full sm:w-auto">
              <Home className="h-4 w-4" />
              Trang chủ
            </Button>
          </Link>
        </div>

        {/* Header */}
        <StoryHeader
          concept={story.concept}
          theme={story.theme}
          language={story.language}
        />

        <Separator className="my-6 sm:my-8" />

        {/* Content */}
        <div className="space-y-6 sm:space-y-8">
          <StoryContent storyText={story.story_text} />
          
          <CodeExample
            language={story.code_example.language}
            explanation={story.code_example.explanation}
            code={story.code_example.code}
          />
          
          <QuizSection
            question={story.quiz_question}
            options={story.quiz_options}
            answer={story.quiz_answer}
          />
        </div>

        {/* Footer Action */}
        <div className="mt-8 sm:mt-12 text-center space-y-4">
          <Separator />
          <div className="pt-4 sm:pt-6">
            <Link href="/">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-base sm:text-lg px-6 sm:px-8 gap-2 w-full sm:w-auto">
                <Rocket className="h-5 w-5" />
                Tạo câu chuyện mới
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}