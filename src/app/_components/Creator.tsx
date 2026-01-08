"use client";

import { useState } from "react";
import { TabsContent } from "@radix-ui/react-tabs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

export default function Creator() {
  const [prompt, setPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [style, setStyle] = useState("realistic");

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Prompt шаардлагатай");
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const response = await fetch(
        "https://ai-image-back-rfqe.onrender.com/api/generate-food-image",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, style }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Зураг үүсгэхэд алдаа гарлаа");
      }

      setGeneratedImage(data.imageUrl);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Алдаа гарлаа");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <TabsContent value="Image creator">
      <Card className="max-w-lg mx-auto mt-6">
        <CardHeader>
          <CardTitle>🍲 Food Image Creator</CardTitle>
          <CardDescription>
            Describe the food you want to generate
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            placeholder="e.g. spicy ramen with egg and beef"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[120px]"
          />

          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger>
              <SelectValue placeholder="Зургийн стиль" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="realistic">Realistic</SelectItem>
              <SelectItem value="food photography">Food Photography</SelectItem>
              <SelectItem value="cartoon">Cartoon</SelectItem>
              <SelectItem value="minimalist">Minimalist</SelectItem>
            </SelectContent>
          </Select>

          {error && (
            <p className="text-sm text-red-600 border border-red-200 bg-red-50 p-2 rounded">
              {error}
            </p>
          )}

          {generatedImage && (
            <div className="mt-4 p-2 border rounded bg-gray-50">
              <img
                src={generatedImage}
                alt="AI generated food"
                className="w-full rounded-md object-cover"
              />
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Үүсгэж байна...
              </>
            ) : (
              "Create Image"
            )}
          </Button>
        </CardFooter>
      </Card>
    </TabsContent>
  );
}
