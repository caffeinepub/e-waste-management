import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trophy } from "lucide-react";
import Leaderboard from "../components/game/Leaderboard";
import { useLeaderboardQuery } from "../hooks/useQueries";

export default function LeaderboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Trophy className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Leaderboards</h1>
        </div>

        <Card className="bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Course 1: The Gauntlet</CardTitle>
            <CardDescription>
              Test your parkour skills across challenging platforms and
              obstacles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Leaderboard courseId={BigInt(1)} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
