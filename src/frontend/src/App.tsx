import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import Footer from "./components/Footer";
import RacingGame from "./game/RacingGame";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div
        className="flex flex-col"
        style={{ height: "100dvh", minHeight: "100vh", background: "#000" }}
      >
        {/* Full-viewport game */}
        <div className="flex-1 min-h-0 relative">
          <RacingGame />
        </div>

        {/* Slim footer */}
        <div
          className="flex-shrink-0 py-1.5 px-4 flex items-center justify-center gap-1 border-t"
          style={{
            borderColor: "#1a0020",
            background: "#08000e",
          }}
        >
          <span className="text-xs text-gray-700 font-mono">
            © {new Date().getFullYear()} Racing Moto+. Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${
                typeof window !== "undefined"
                  ? encodeURIComponent(window.location.hostname)
                  : "racing-moto"
              }`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-900 hover:text-cyan-700 transition-colors underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
      <Toaster />
    </ThemeProvider>
  );
}
