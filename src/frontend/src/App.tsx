import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import CafePage from "./pages/CafePage";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <CafePage />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.11 0.008 60)",
            border: "1px solid oklch(0.72 0.14 72 / 0.4)",
            color: "oklch(0.93 0.02 75)",
          },
        }}
      />
    </ThemeProvider>
  );
}
