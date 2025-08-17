import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Trophy } from "lucide-react";

const players = [
  { rank: 1, name: "CEO #1", score: 12500, avatar: "https://placehold.co/40x40.png", fallback: "C1", hint: "person business" },
  { rank: 2, name: "You", score: 11200, avatar: "https://placehold.co/40x40.png", fallback: "Y", hint: "person portrait" },
  { rank: 3, name: "Rival Corp", score: 10800, avatar: "https://placehold.co/40x40.png", fallback: "RC", hint: "person suit" },
  { rank: 4, name: "Startup Star", score: 9500, avatar: "https://placehold.co/40x40.png", fallback: "SS", hint: "person casual" },
];

export function Leaderboard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Leaderboard</CardTitle>
        <Users className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Rank</TableHead>
              <TableHead>Player</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {players.map((player) => (
              <TableRow key={player.rank} className={player.name === 'You' ? 'bg-accent/20' : ''}>
                <TableCell className="font-medium text-center">{player.rank === 1 ? <Trophy className="h-5 w-5 text-yellow-500 mx-auto" /> : player.rank}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={player.avatar} alt={player.name} data-ai-hint={player.hint} />
                      <AvatarFallback>{player.fallback}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{player.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">{player.score.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
