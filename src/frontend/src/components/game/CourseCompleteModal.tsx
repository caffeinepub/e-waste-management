import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { useEffect } from "react";
import { useCompletCourseMutation } from "../../hooks/useQueries";
import Leaderboard from "./Leaderboard";

interface CourseCompleteModalProps {
  finalTime: number;
  courseId: bigint;
  onRetry: () => void;
  isAuthenticated: boolean;
}

export default function CourseCompleteModal({
  finalTime,
  courseId,
  onRetry,
  isAuthenticated,
}: CourseCompleteModalProps) {
  const navigate = useNavigate();
  const completCourseMutation = useCompletCourseMutation();

  // biome-ignore lint/correctness/useExhaustiveDependencies: completCourseMutation is stable
  useEffect(() => {
    if (isAuthenticated) {
      completCourseMutation.mutate(courseId);
    }
  }, [isAuthenticated, courseId]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(3, "0")}`;
  };

  return (
    <Dialog open={true}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="h-8 w-8 text-yellow-500" />
            <DialogTitle className="text-3xl">Course Complete!</DialogTitle>
          </div>
          <DialogDescription>
            {isAuthenticated
              ? "Your time has been recorded on the leaderboard."
              : "Login to save your time to the leaderboard!"}
          </DialogDescription>
        </DialogHeader>

        <div className="my-6">
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-2">Your Time</p>
            <p className="text-5xl font-bold text-primary">
              {formatTime(finalTime)}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Leaderboard</h3>
            <Leaderboard courseId={courseId} />
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button onClick={onRetry} variant="default" size="lg">
            Try Again
          </Button>
          <Button
            onClick={() => navigate({ to: "/leaderboard" })}
            variant="outline"
            size="lg"
          >
            View All Leaderboards
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
