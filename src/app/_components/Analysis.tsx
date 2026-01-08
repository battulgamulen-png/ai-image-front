"use client";
import { useState } from "react";
import type { ChangeEvent } from "react";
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
import { Label } from "@/components/ui/label";
import { Sparkles, FileText, RotateCcw } from "lucide-react";
import axios from "axios";

export default function Analysis() {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const currentFile = e.target.files?.[0];
    if (!currentFile) return;

    setFile(currentFile);
    if (image) URL.revokeObjectURL(image);
    setImage(URL.createObjectURL(currentFile));
    setSummary("");
    setError(null);
  };

  const handleGenerate = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setSummary("");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("userId", "123");

    try {
      const response = await axios.post(
        "https://ai-image-back-rfqe.onrender.com/analyze",
        formData,
        { timeout: 60000 } // 60 секунд timeout
      );

      setSummary(response.data.description || "No description generated.");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error("Axios error:", err);

        setError(
          err.response?.data?.error ||
            "Сервертэй холбогдох боломжгүй. Серверээ шалгаарай."
        );
      } else {
        setError("Тодорхойгүй алдаа гарлаа.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (image) URL.revokeObjectURL(image);
    setImage(null);
    setFile(null);
    setSummary("");
    setError(null);
  };

  return (
    <TabsContent value="Image analysis" className="w-full">
      <div className="max-w-3xl space-y-8">
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                <Sparkles className="h-5 w-5" />
                Image analysis
              </CardTitle>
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
              <Label htmlFor="picture">Upload image</Label>
              <Input
                id="picture"
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleImageChange}
              />
            </div>

            {image && (
              <img
                src={image}
                alt="Preview"
                className="max-w-sm rounded-lg border object-contain"
              />
            )}

            <div className="flex justify-end gap-4">
              <Button
                onClick={handleGenerate}
                disabled={!file || loading}
                className="px-6"
              >
                {loading ? "Processing..." : "Generate"}
              </Button>
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5" />
              Ingredients Summary
            </CardTitle>
            <CardDescription>
              Detected ingredients and description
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
