"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { StoryForm } from "@/components/home/StoryForm";

interface Option {
  id: number;
  name: string;
}

export default function Home() {
  const router = useRouter();
  const [concepts, setConcepts] = useState<Option[]>([]);
  const [themes, setThemes] = useState<Option[]>([]);
  const [languages, setLanguages] = useState<Option[]>([]);

  useEffect(() => {
    const fetchOptions = async () => {
      const [conceptsData, themesData, languagesData] = await Promise.all([
        supabase.from('concepts').select('id, name'),
        supabase.from('themes').select('id, name'),
        supabase.from('languages').select('id, name')
      ]);

      if (conceptsData.data) setConcepts(conceptsData.data);
      if (themesData.data) setThemes(themesData.data);
      if (languagesData.data) setLanguages(languagesData.data);
    };

    fetchOptions();
  }, []);

  const handleSubmit = async (concept: string, theme: string, language: string) => {
    const response = await fetch('/api/generateStory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ concept, theme, language }),
    });

    const data = await response.json();
    if (data.success) {
      router.push(`/story/${data.id}`);
    } else {
      throw new Error(data.error || "Có lỗi xảy ra, vui lòng thử lại.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="mb-6 sm:mb-8 text-center space-y-3 sm:space-y-4 px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl py-2 sm:py-4 font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI Kể Chuyện Code
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Học lập trình qua câu chuyện sinh động, dễ hiểu và thú vị
        </p>
      </div>

      {concepts.length > 0 && themes.length > 0 && languages.length > 0 ? (
        <StoryForm
          concepts={concepts}
          themes={themes}
          languages={languages}
          onSubmit={handleSubmit}
        />
      ) : (
        <div className="text-center text-muted-foreground text-sm sm:text-base">Đang tải...</div>
      )}
    </main>
  );
}