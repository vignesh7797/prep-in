"use client";

import { TopicCard } from "@/components/TopicCard";
import GlobalSearch from "@/components/GlobalSearch";
import {
  Code2,
  FileJson,
  Globe,
  Layers,
  Layout,
  Server,
  Database,
  Cpu,
  Zap,
  Play
} from "lucide-react";
import { useRouter } from "next/navigation";

import { useProgress } from "@/hooks/useProgress";

export default function Home() {
  const router = useRouter();
  const { stats, user } = useProgress();

  // Calculate daily progress
  const dailyTarget = 5;
  const todaySolved = (user?.totalSolved || 0) % 5;
  const dailyProgress = Math.min((todaySolved / dailyTarget) * 100, 100);

  const topics = [
    { id: "html", title: "HTML", count: 45, icon: <Globe className="w-6 h-6" /> },
    { id: "css", title: "CSS", count: 60, icon: <Layout className="w-6 h-6" /> },
    { id: "js", title: "JavaScript", count: 120, icon: <FileJson className="w-6 h-6" /> },
    { id: "react", title: "React", count: 80, icon: <Code2 className="w-6 h-6" /> },
    { id: "nextjs", title: "Next.js", count: 50, icon: <Server className="w-6 h-6" /> },
    { id: "nodejs", title: "Node.js", count: 70, icon: <Database className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Section with Search */}
      <header className="bg-linear-to-br from-primary/5 via-background to-background border-b border-border px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Good Morning, {user?.name || "Senior Dev"} 👋</h1>
            <p className="text-muted-foreground">Ready to level up your interview skills?</p>
          </div>

          {/* Global Search */}
          <GlobalSearch variant="embedded" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Daily Goal */}
        <section>
          <div className="bg-linear-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold">Daily Goal</h2>
              <span className="text-sm text-muted-foreground">{todaySolved}/{dailyTarget} questions</span>
            </div>
            <div className="w-full bg-background/50 rounded-full h-3 overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${dailyProgress}%` }}></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {dailyProgress === 100 ? "🎉 Goal completed!" : `${dailyTarget - todaySolved} more to go!`}
            </p>
          </div>
        </section>

        {/* Topics Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Browse Topics</h2>
            <span className="text-sm text-muted-foreground">{topics.length} topics</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topics.map((topic) => (
              <TopicCard
                key={topic.id}
                title={topic.title}
                count={topic.count}
                icon={topic.icon}
                progress={stats?.[topic.title as keyof typeof stats] || 0}
                onClick={() => router.push(`/practice/${topic.title}`)}
              />
            ))}
          </div>
        </section>

        {/* Mock Interview CTA */}
        <section>
          <div className="bg-linear-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="relative">
              <h3 className="text-xl font-bold mb-2">Ready for a Challenge?</h3>
              <p className="text-muted-foreground mb-4">
                Test your skills with a timed mock interview session
              </p>
              <button
                onClick={() => router.push("/mock")}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-900/20 active:scale-95 transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                Start Mock Interview
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
