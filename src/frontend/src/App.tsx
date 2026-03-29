import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import DashboardTab from "./components/DashboardTab";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LeaderboardTab from "./components/LeaderboardTab";
import LibraryTab from "./components/LibraryTab";
import StatsTab from "./components/StatsTab";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30000 } },
});

export type TabId = "dashboard" | "library" | "stats" | "leaderboard";

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1">
        {activeTab === "dashboard" && (
          <DashboardTab onTabChange={setActiveTab} />
        )}
        {activeTab === "library" && <LibraryTab />}
        {activeTab === "stats" && <StatsTab />}
        {activeTab === "leaderboard" && <LeaderboardTab />}
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
