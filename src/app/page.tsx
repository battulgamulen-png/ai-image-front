import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Analysis from "./_components/Analysis";
import Recognition from "./_components/Recognition";
import Creator from "./_components/Creator";
import Chat from "./_components/Chat";

function Page() {
  return (
    <div className="flex w-full flex-col gap-6">
      {/* Header */}
      <div className="w-full h-[56px] px-12 flex items-center border-b bg-background">
        <span className="text-lg font-semibold tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-500 bg-clip-text text-transparent">
          AI Tools
        </span>
      </div>

      {/* Content */}
      <div className="flex justify-center gap-8 px-6">
        {/* Tools */}
        <div className="flex">
          <Tabs defaultValue="Image analysis">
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

        {/* Chat */}
        <div className="ml-4">{/* <Chat /> */}</div>
      </div>
    </div>
  );
}

export default Page;
