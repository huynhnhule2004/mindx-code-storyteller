import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Code2 } from "lucide-react";

interface CodeExampleProps {
  language: string;
  explanation: string;
  code: string;
}

export function CodeExample({ language, explanation, code }: CodeExampleProps) {
  return (
    <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="flex flex-col sm:flex-row sm:items-center gap-2 text-xl sm:text-2xl">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 sm:h-7 sm:w-7 text-green-600" />
            Ví Dụ Code
          </div>
          <Badge variant="outline" className="sm:ml-auto w-fit text-xs sm:text-sm">
            {language}
          </Badge>
        </CardTitle>
        <CardDescription className="text-sm sm:text-base italic">
          {explanation}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <ScrollArea className="h-[300px] sm:h-[400px] w-full rounded-md">
          <pre className="bg-gradient-to-br from-gray-900 to-gray-800 text-green-400 p-4 sm:p-6 rounded-lg overflow-x-auto">
            <code className="text-xs sm:text-sm font-mono">{code}</code>
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
