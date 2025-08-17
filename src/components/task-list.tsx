import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Target, Briefcase, DollarSign } from "lucide-react";

const tasks = [
  { id: 'task1', title: "Incorporate Your Business", description: "Register your company to start your journey.", icon: <Briefcase className="h-6 w-6 text-primary" /> },
  { id: 'task2', title: "Secure First Round Funding", description: "Pitch to investors and get your first investment.", icon: <DollarSign className="h-6 w-6 text-primary" /> },
  { id: 'task3', title: "Launch Your MVP", description: "Release the first version of your product to the market.", icon: <Target className="h-6 w-6 text-primary" /> },
];

export function TaskList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Next Moves</CardTitle>
        <CardDescription>Complete these tasks to grow your empire.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {tasks.map(task => (
            <li key={task.id} className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/20 transition-colors">
              <div className="flex-shrink-0 mt-1">{task.icon}</div>
              <div className="flex-1">
                <p className="font-semibold">{task.title}</p>
                <p className="text-sm text-muted-foreground">{task.description}</p>
              </div>
              <Checkbox id={task.id} aria-label={`Complete ${task.title}`} className="mt-1" />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
