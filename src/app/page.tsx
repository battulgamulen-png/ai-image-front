import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Analysis from "./_components/Analysis";
import Recognition from "./_components/Recognition";
import Creator from "./_components/Creator";

function Page() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="w-full h-[56px] px-12 flex items-center border-b bg-background">
        <span className="text-lg font-semibold tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-500 bg-clip-text text-transparent">
          AI Tools
        </span>
      </div>

      <div className="flex justify-center">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="Image analysis">Image analysis</TabsTrigger>
            <TabsTrigger value="Ingredient recognition">
              Ingredient recognition
            </TabsTrigger>
            <TabsTrigger value="Image creator">Image creator</TabsTrigger>
          </TabsList>
          <Analysis />
          <Recognition />
          <Creator />
        </Tabs>
      </div>
    </div>
  );
}

export default Page;
