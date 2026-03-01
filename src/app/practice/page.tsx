import { Code2, FileJson, Globe, Layers, Server, Database } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import PracticeStats from "@/components/PracticeStats";
import PracticeTopicCard from "@/components/PracticeTopicCard";

export const metadata: Metadata = {
    title: "Practice Arena | Prep-In Interview Prep",
    description: "Master frontend interviews with 400+ curated questions. Practice HTML, CSS, JavaScript, React, Node.js, and more with our interactive arena.",
};

const TOPICS = [
    { id: "HTML", title: "HTML", count: 45, icon: "Globe", color: "bg-orange-500", description: "Semantic markup & accessibility" },
    { id: "CSS", title: "CSS", count: 60, icon: "Layers", color: "bg-blue-500", description: "Layout, styling & animations" },
    { id: "JavaScript", title: "JavaScript", count: 120, icon: "FileJson", color: "bg-yellow-500", description: "Core language & ES6+" },
    { id: "React", title: "React", count: 80, icon: "Code2", color: "bg-cyan-500", description: "Hooks, components & patterns" },
    { id: "Next.js", title: "Next.js", count: 50, icon: "Server", color: "bg-gray-800", description: "SSR, routing & optimization" },
    { id: "Node.js", title: "Node.js", count: 70, icon: "Database", color: "bg-green-600", description: "Backend & APIs" },
];

export default function PracticeLandingPage() {
    const totalQuestions = TOPICS.reduce((sum, topic) => sum + topic.count, 0);

    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Hero Section */}
            <header className="bg-linear-to-br from-primary/5 via-background to-background border-b border-border px-6 py-12">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-3">Practice Arena</h1>
                        <p className="text-muted-foreground text-lg">
                            Master frontend interviews with {totalQuestions}+ curated questions
                        </p>
                    </div>

                    {/* Quick Stats (Client Side) */}
                    <PracticeStats totalQuestions={totalQuestions} />
                </div>
            </header>

            <main className="max-w-6xl mx-auto p-6 space-y-12">
                {/* Topics Grid */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-bold">Topics</h2>
                            <p className="text-muted-foreground">Choose a topic to start practicing</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {TOPICS.map((topic) => (
                            <PracticeTopicCard key={topic.id} topic={topic} />
                        ))}
                    </div>
                </section>

                {/* Recommended */}
                <section>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-2">Recommended for You</h2>
                        <p className="text-muted-foreground">Based on your progress and goals</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="bg-linear-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6">
                            <h3 className="text-lg font-bold mb-2">🎯 Daily Challenge</h3>
                            <p className="text-muted-foreground mb-4">
                                Complete 5 questions today to maintain your streak
                            </p>
                            <Link
                                href="/practice/JavaScript"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold inline-block"
                            >
                                Start Challenge
                            </Link>
                        </div>

                        <div className="bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-6">
                            <h3 className="text-lg font-bold mb-2">🚀 Weak Areas</h3>
                            <p className="text-muted-foreground mb-4">
                                Focus on React hooks and state management
                            </p>
                            <Link
                                href="/practice/React"
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-semibold inline-block"
                            >
                                Practice Now
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
