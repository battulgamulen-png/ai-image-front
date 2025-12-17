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
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";

export default function Recognition() {
  return (
    <div>
      <TabsContent value="Ingredient recognition">
        <Card>
          <CardHeader>
            <CardTitle>Image analysis</CardTitle>
            <CardDescription>
              Describe the food, and AI will detect the ingredients
            </CardDescription>
            <div className="grid gap-3">
              <Input id="" defaultValue="" />
            </div>
            <CardFooter className="flex justify-end pt-1">
              <Button>Genarate</Button>
            </CardFooter>
          </CardHeader>
        </Card>
      </TabsContent>
    </div>
  );
}
