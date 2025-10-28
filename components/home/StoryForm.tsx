"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, BookOpen, Palette, Code2, Check, ChevronsUpDown } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Option {
  id: number;
  name: string;
}

interface StoryFormProps {
  concepts: Option[];
  themes: Option[];
  languages: Option[];
  onSubmit: (concept: string, theme: string, language: string) => Promise<void>;
}

export function StoryForm({ concepts, themes, languages, onSubmit }: StoryFormProps) {
  const [selectedConcept, setSelectedConcept] = useState<string>(concepts[0]?.name || "");
  const [selectedTheme, setSelectedTheme] = useState<string>(themes[0]?.name || "");
  const [selectedLanguage, setSelectedLanguage] = useState<string>(languages[0]?.name || "");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [openConcept, setOpenConcept] = useState(false);
  const [openTheme, setOpenTheme] = useState(false);
  const [openLanguage, setOpenLanguage] = useState(false);

  const [searchConcept, setSearchConcept] = useState("");
  const [searchTheme, setSearchTheme] = useState("");
  const [searchLanguage, setSearchLanguage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await onSubmit(selectedConcept, selectedTheme, selectedLanguage);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-2xl border-2">
      <CardHeader className="space-y-2 text-center px-4 sm:px-6">
        <CardTitle className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Tạo Câu Chuyện AI
        </CardTitle>
        <CardDescription className="text-sm sm:text-base">
          Chọn hoặc nhập khái niệm, chủ đề và ngôn ngữ để AI tạo câu chuyện cho bạn
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Khái niệm */}
          <div className="space-y-2">
            <Label htmlFor="concept" className="text-sm sm:text-base font-semibold flex items-center gap-2">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
              Khái niệm lập trình
            </Label>
            <Popover open={openConcept} onOpenChange={setOpenConcept}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openConcept}
                  className="w-full justify-between text-sm sm:text-base"
                >
                  {selectedConcept || "Chọn hoặc nhập khái niệm..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command shouldFilter={false}>
                  <CommandInput
                    placeholder="Tìm hoặc nhập khái niệm..."
                    className="text-sm sm:text-base"
                    value={searchConcept}
                    onValueChange={setSearchConcept}
                  />
                  <CommandList>
                    <CommandEmpty>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-sm"
                        onClick={() => {
                          setSelectedConcept(searchConcept);
                          setOpenConcept(false);
                          setSearchConcept("");
                        }}
                      >
                        <Check className="mr-2 h-4 w-4 opacity-0" />
                        Sử dụng &quot;{searchConcept}&quot;
                      </Button>
                    </CommandEmpty>
                    <CommandGroup>
                      {concepts
                        .filter((concept) =>
                          concept.name.toLowerCase().includes(searchConcept.toLowerCase())
                        )
                        .map((concept) => (
                          <CommandItem
                            key={concept.id}
                            value={concept.name}
                            onSelect={(currentValue) => {
                              setSelectedConcept(currentValue);
                              setOpenConcept(false);
                              setSearchConcept("");
                            }}
                            className="text-sm sm:text-base"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedConcept === concept.name ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {concept.name}
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Chủ đề */}
          <div className="space-y-2">
            <Label htmlFor="theme" className="text-sm sm:text-base font-semibold flex items-center gap-2">
              <Palette className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
              Chủ đề câu chuyện
            </Label>
            <Popover open={openTheme} onOpenChange={setOpenTheme}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openTheme}
                  className="w-full justify-between text-sm sm:text-base"
                >
                  {selectedTheme || "Chọn hoặc nhập chủ đề..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command shouldFilter={false}>
                  <CommandInput
                    placeholder="Tìm hoặc nhập chủ đề..."
                    className="text-sm sm:text-base"
                    value={searchTheme}
                    onValueChange={setSearchTheme}
                  />
                  <CommandList>
                    <CommandEmpty>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-sm"
                        onClick={() => {
                          setSelectedTheme(searchTheme);
                          setOpenTheme(false);
                          setSearchTheme("");
                        }}
                      >
                        <Check className="mr-2 h-4 w-4 opacity-0" />
                        Sử dụng &quot;{searchTheme}&quot;
                      </Button>
                    </CommandEmpty>
                    <CommandGroup>
                      {themes
                        .filter((theme) =>
                          theme.name.toLowerCase().includes(searchTheme.toLowerCase())
                        )
                        .map((theme) => (
                          <CommandItem
                            key={theme.id}
                            value={theme.name}
                            onSelect={(currentValue) => {
                              setSelectedTheme(currentValue);
                              setOpenTheme(false);
                              setSearchTheme("");
                            }}
                            className="text-sm sm:text-base"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedTheme === theme.name ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {theme.name}
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Ngôn ngữ */}
          <div className="space-y-2">
            <Label htmlFor="language" className="text-sm sm:text-base font-semibold flex items-center gap-2">
              <Code2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
              Ngôn ngữ lập trình
            </Label>
            <Popover open={openLanguage} onOpenChange={setOpenLanguage}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openLanguage}
                  className="w-full justify-between text-sm sm:text-base"
                >
                  {selectedLanguage || "Chọn hoặc nhập ngôn ngữ..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command shouldFilter={false}>
                  <CommandInput
                    placeholder="Tìm hoặc nhập ngôn ngữ..."
                    className="text-sm sm:text-base"
                    value={searchLanguage}
                    onValueChange={setSearchLanguage}
                  />
                  <CommandList>
                    <CommandEmpty>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-sm"
                        onClick={() => {
                          setSelectedLanguage(searchLanguage);
                          setOpenLanguage(false);
                          setSearchLanguage("");
                        }}
                      >
                        <Check className="mr-2 h-4 w-4 opacity-0" />
                        Sử dụng &quot;{searchLanguage}&quot;
                      </Button>
                    </CommandEmpty>
                    <CommandGroup>
                      {languages
                        .filter((lang) =>
                          lang.name.toLowerCase().includes(searchLanguage.toLowerCase())
                        )
                        .map((lang) => (
                          <CommandItem
                            key={lang.id}
                            value={lang.name}
                            onSelect={(currentValue) => {
                              setSelectedLanguage(currentValue);
                              setOpenLanguage(false);
                              setSearchLanguage("");
                            }}
                            className="text-sm sm:text-base"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedLanguage === lang.name ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {lang.name}
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 sm:h-12 text-base sm:text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                Đang tạo câu chuyện...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Tạo Câu Chuyện!
              </>
            )}
          </Button>

          {error && (
            <div className="p-3 sm:p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400 text-center font-medium text-sm sm:text-base">{error}</p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
