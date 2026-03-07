import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";

interface AuthPromptProps {
  onDismiss: () => void;
}

export default function AuthPrompt({ onDismiss }: AuthPromptProps) {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="absolute top-20 right-4 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-4 max-w-sm shadow-lg">
      <button
        type="button"
        onClick={onDismiss}
        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
      <h3 className="font-semibold mb-2">Save Your Progress</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Login to save checkpoints and record your times on the leaderboard!
      </p>
      <Button onClick={login} disabled={isLoggingIn} className="w-full">
        {isLoggingIn ? "Connecting..." : "Login"}
      </Button>
    </div>
  );
}
