"use client";

import { useAuth } from "@/context/AuthContext";
import { useSearch } from "@/context/SearchContext";
import { TopicCard } from "@/components/TopicCard";
import SearchTrigger from "@/components/SearchTrigger";
import {
  Globe,
  Layers,
  FileJson,
  Code2,
  Server,
  BookOpen,
  Award,
  Clock,
  Zap,
  Target,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { useProgress } from "@/hooks/useProgress";
import { useRouter } from "next/navigation";

const TOPICS = [
  { id: "html", title: "HTML", icon: Globe, color: "bg-orange-500", description: "Semantic web and structure", count: 45 },
  { id: "css", title: "CSS", icon: Layers, color: "bg-blue-500", description: "Styling and modern layouts", count: 62 },
  { id: "javascript", title: "JavaScript", icon: FileJson, color: "bg-yellow-400", description: "Core language and patterns", count: 128 },
  { id: "react", title: "React", icon: Code2, color: "bg-cyan-400", description: "Component-based UI logic", count: 84 },
  { id: "nextjs", title: "Next.js", icon: Zap, color: "bg-white", description: "SSR and modern frameworks", count: 56 },
  { id: "nodejs", title: "Node.js", icon: Server, color: "bg-green-500", description: "Backend and runtime APIs", count: 72 },
];

export default function Home() {
  const { user } = useAuth();
  const { openSearch } = useSearch();
  const { stats } = useProgress();
  const router = useRouter();

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse delay-700" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl w-full space-y-8 relative z-10"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>Free Interview Preparation</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-foreground leading-[0.9]">
              Master Your Next <br />
              <span className="premium-text-gradient">Tech Interview</span>
            </h1>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Get prep-ready with 400+ hand-picked questions, interactive coding challenges, and mock sessions.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <SearchTrigger onClick={openSearch} />
          </div>
        </motion.div>
      </section>

      {/* Stats Quick View */}
      <section className="px-6 md:px-12 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-4xl border-white/5 flex items-center gap-5 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black">2 Days</p>
              <p className="text-sm font-bold text-muted-foreground/60 uppercase tracking-widest text-[10px]">Daily Streak</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-4xl border-white/5 flex items-center gap-5 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black">{user?.totalSolved || 0}</p>
              <p className="text-sm font-bold text-muted-foreground/60 uppercase tracking-widest text-[10px]">Solved Challenges</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-4xl border-white/5 flex items-center gap-5 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black">1.5h</p>
              <p className="text-sm font-bold text-muted-foreground/60 uppercase tracking-widest text-[10px]">Prep Time</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Browse Topics Grid */}
      <section className="px-6 md:px-12 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Browse Topics</h2>
            <p className="text-muted-foreground font-medium">Choose a category to start your journey</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic) => {
            const Icon = topic.icon;
            const progress = stats?.[topic.title as keyof typeof stats] || 0;
            return (
              <TopicCard
                key={topic.id}
                title={topic.title}
                count={topic.count}
                icon={<Icon className="w-6 h-6" />}
                progress={progress}
                onClick={() => router.push(`/study/${topic.id}`)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
