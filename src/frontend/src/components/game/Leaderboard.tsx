import { Skeleton } from "@/components/ui/skeleton";
import { Award, Medal, Trophy } from "lucide-react";
import { useLeaderboardQuery } from "../../hooks/useQueries";

interface LeaderboardProps {
  courseId: bigint;
}

export default function Leaderboard({ courseId }: LeaderboardProps) {
  const { data: entries, isLoading } = useLeaderboardQuery(courseId);

  const formatTime = (timeNs: bigint) => {
    const ms = Number(timeNs) / 1000000;
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(3, "0")}`;
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-700" />;
      default:
        return <span className="text-muted-foreground">#{rank}</span>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        {["sk1", "sk2", "sk3", "sk4", "sk5"].map((k) => (
          <Skeleton key={k} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (!entries || entries.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No times recorded yet. Be the first!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry, index) => (
        <div
          key={`${entry.user.toString()}-${index}`}
          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 flex justify-center">
              {getRankIcon(index + 1)}
            </div>
            <span className="font-mono text-sm text-muted-foreground">
              {entry.user.toString().slice(0, 8)}...
            </span>
          </div>
          <span className="font-bold text-lg tabular-nums">
            {formatTime(entry.time)}
          </span>
        </div>
      ))}
    </div>
  );
}
