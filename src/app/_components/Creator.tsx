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

export default function Creator() {
  return (
    <div className="text-black">
      <TabsContent value="Image creator">
        <Card>
          <CardHeader>
            <CardTitle>Food image creator</CardTitle>
            <CardDescription>
              What food image do you want? Describe it briefly.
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
