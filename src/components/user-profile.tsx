import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Star, User, Zap } from "lucide-react";

export function UserProfile() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">My Profile</CardTitle>
        <User className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex flex-col items-center pt-6">
        <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
          <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" data-ai-hint="person portrait" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <h3 className="text-xl font-bold">Adventurer</h3>
        <p className="text-sm text-muted-foreground">Level 5 CEO</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge variant="secondary" className="flex items-center gap-1 border-transparent bg-accent/20 text-accent-foreground/80">
            <Star className="h-3 w-3" />
            First Steps
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1 border-transparent bg-accent/20 text-accent-foreground/80">
            <Award className="h-3 w-3" />
            Task Master
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1 border-transparent bg-accent/20 text-accent-foreground/80">
            <Zap className="h-3 w-3" />
            Strategist
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
