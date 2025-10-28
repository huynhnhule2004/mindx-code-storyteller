"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, CheckCircle, XCircle } from "lucide-react";

interface QuizSectionProps {
  question: string;
  options: string[];
  answer: string;
}

export function QuizSection({ question, options, answer }: QuizSectionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(option);
    }
  };

  return (
    <Card className="border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
          <Brain className="h-6 w-6 sm:h-7 sm:w-7 text-purple-600" />
          Thử Thách Nhỏ
        </CardTitle>
        <CardDescription className="text-sm sm:text-base">
          {selectedAnswer === null ? "Chọn câu trả lời của bạn" : "Kiểm tra kết quả"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-4 sm:px-6">
        <p className="text-base sm:text-lg font-semibold text-foreground">{question}</p>
        <div className="space-y-2 sm:space-y-3">
          {options.map((option, index) => {
            const isCorrect = option === answer;
            const isSelected = option === selectedAnswer;
            const showResult = selectedAnswer !== null;

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={selectedAnswer !== null}
                className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all text-left ${
                  showResult && isCorrect
                    ? "border-green-500 bg-green-50 dark:bg-green-950"
                    : showResult && isSelected && !isCorrect
                    ? "border-red-500 bg-red-50 dark:bg-red-950"
                    : isSelected && !showResult
                    ? "border-purple-500 bg-purple-50 dark:bg-purple-950"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                } ${selectedAnswer !== null ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm sm:text-base flex-1">{option}</span>
                  {showResult && isCorrect && (
                    <Badge className="bg-green-500 hover:bg-green-600 flex items-center gap-1 shrink-0">
                      <CheckCircle className="h-3 w-3" />
                      Đúng
                    </Badge>
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <Badge className="bg-red-500 hover:bg-red-600 flex items-center gap-1 shrink-0">
                      <XCircle className="h-3 w-3" />
                      Sai
                    </Badge>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {selectedAnswer !== null && (
          <div className={`mt-4 p-4 rounded-lg border-2 ${
            selectedAnswer === answer
              ? "border-green-500 bg-green-50 dark:bg-green-950"
              : "border-red-500 bg-red-50 dark:bg-red-950"
          }`}>
            <p className={`text-sm sm:text-base font-semibold ${
              selectedAnswer === answer
                ? "text-green-700 dark:text-green-300"
                : "text-red-700 dark:text-red-300"
            }`}>
              {selectedAnswer === answer
                ? "🎉 Chính xác! Bạn đã hiểu rồi đấy!"
                : `😅 Chưa đúng! Đáp án đúng là: "${answer}"`}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
