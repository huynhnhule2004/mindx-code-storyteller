// app/api/generateStory/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabaseAdmin } from "@/lib/supabaseAdmin"; // Import client Admin
import { NextResponse } from "next/server"; // Dùng NextResponse thay vì Response

// 1. Lấy và kiểm tra API key của Gemini
const geminiApiKey = process.env.GEMINI_API_KEY;
if (!geminiApiKey) {
  throw new Error("GEMINI_API_KEY is missing in .env.local");
}
const genAI = new GoogleGenerativeAI(geminiApiKey);

// Định nghĩa kiểu dữ liệu cho request body
interface RequestBody {
  concept: string;
  theme: string;
  language: string;
}

// Định nghĩa kiểu dữ liệu cho JSON mà Gemini trả về
interface GeminiResponse {
  story: string;
  code_example: {
    language: string;
    explanation: string;
    code: string;
  };
  quiz: {
    question: string;
    options: string[];
    answer: string;
  };
}

// Hàm POST
export async function POST(request: Request) { // Request được type
  try {
    // 2. Lấy dữ liệu từ body
    const { concept, theme, language } = (await request.json()) as RequestBody;

    if (!concept || !theme || !language) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // 3. Xây dựng "Siêu Prompt"
    const prompt = `
    Bạn là "Thầy Robot Thông Thái", chuyên gia giải thích lập trình cho trẻ em 8-12 tuổi.
    Nhiệm vụ của bạn là nhận 3 thông tin: [KHÁI NIỆM], [CHỦ ĐỀ], và [NGÔN NGỮ].
    Hãy tạo ra 3 nội dung: "story", "code_example", và "quiz".
    Hãy trả lời BẮT BUỘC bằng một định dạng JSON hợp lệ.
  
    [KHÁI NIỆM]: ${concept}
    [CHỦ ĐỀ]: ${theme}
    [NGÔN NGỮ]: ${language}
  
    JSON OUTPUT:
    {
      "story": "...",
      "code_example": { "language": "${language}", "explanation": "...", "code": "..." },
      "quiz": { "question": "...", "options": ["...", "...", "..."], "answer": "..." }
    }
  
    // THÊM DÒNG QUAN TRỌNG NÀY VÀO CUỐI PROMPT:
    QUAN TRỌNG: Chỉ trả lời bằng chuỗi JSON. Không thêm bất kỳ lời chào, giải thích, hay ký tự \`\`\`json nào.
  `;

    // 4. Gọi Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // 5. Parse JSON (với type-safety)
    const cleanedText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const data: GeminiResponse = JSON.parse(cleanedText);

    // 6. LƯU VÀO SUPABASE
    const { data: newStory, error } = await supabaseAdmin
      .from('stories')
      .insert({
        concept: concept,
        theme: theme,
        language: language,
        story_text: data.story,
        code_example: data.code_example, // Supabase (JSONB) nhận object
        quiz_question: data.quiz.question,
        quiz_options: data.quiz.options, // Supabase (JSONB) nhận array
        quiz_answer: data.quiz.answer
      })
      .select('id')
      .single();

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    // 7. Trả về ID của câu chuyện mới
    return NextResponse.json({ success: true, id: newStory.id });

  } catch (error) {
    console.error("Lỗi tại API:", error);
    // Kiểm tra kiểu lỗi
    if (error instanceof Error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: false, error: "Unknown error" }, { status: 500 });
  }
}