"use client";

import { useState, ChangeEvent } from "react";
import { TabsContent } from "@radix-ui/react-tabs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Sparkles, FileText, RotateCcw } from "lucide-react";

export default function Analysis() {
  const [image, setImage] = useState<string | null>(null);
  const [summary, setSummary] = useState("");

  // Зураг сонгох
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Хуучин URL-г устгах (memory leak-с сэргийлэх)
    if (image) {
      URL.revokeObjectURL(image);
    }

    setImage(URL.createObjectURL(file));
    setSummary("");
  };

  // Summary generate хийх (mock)
  const handleGenerate = () => {
    if (!image) return;

    setSummary(
      "Detected ingredients: tomato, lettuce, cheese, bread, olive oil."
    );
  };

  // Reset товч (зураг болон summary-г устгах)
  const handleReset = () => {
    if (image) URL.revokeObjectURL(image);
    setImage(null);
    setSummary("");
  };

  return (
    <TabsContent value="Image analysis" className="w-full">
      <div className="max-w-3xl space-y-8">
        {/* TOP CARD */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                <Sparkles className="h-5 w-5" />
                Image analysis
              </CardTitle>

              {/* Reset button */}
              <button
                onClick={handleReset}
                className="rounded-lg border p-2 text-muted-foreground hover:bg-muted"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            <CardDescription>
              Upload a food photo, and AI will detect the ingredients.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="picture" className="sr-only">
                Upload image
              </Label>
              <Input
                id="picture"
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleImageChange}
              />
            </div>

            {/* Image preview */}
            {image && (
              <img
                src={image}
                alt="Preview"
                className="max-w-sm rounded-lg border"
              />
            )}

            <div className="flex justify-end">
              <Button
                onClick={handleGenerate}
                disabled={!image}
                className="px-6"
              >
                Generate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* SUMMARY CARD */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5" />
              Here is the summary
            </CardTitle>
            <CardDescription>
              First, enter your image to recognize ingredients.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {summary ? (
              <p className="text-sm">{summary}</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                No ingredients detected yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
}
