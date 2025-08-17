import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift } from "lucide-react";
import Image from "next/image";

const rewards = [
  { name: "Corner Office", image: "https://placehold.co/200x150.png", hint: "office view" },
  { name: "Company Car", image: "https://placehold.co/200x150.png", hint: "luxury car" },
  { name: "Stock Options", image: "https://placehold.co/200x150.png", hint: "stock chart" },
];

export function Rewards() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Milestone Rewards</CardTitle>
        <Gift className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4 pt-4">
          {rewards.map((reward) => (
            <div key={reward.name} className="flex items-center gap-4">
              <Image
                src={reward.image}
                alt={reward.name}
                width={80}
                height={60}
                className="rounded-md object-cover"
                data-ai-hint={reward.hint}
              />
              <span className="font-medium">{reward.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
