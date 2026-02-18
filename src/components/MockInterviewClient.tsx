"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Play, Check, Clock, Layers, Trophy, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { canStartMockInterview, getAccessMessage } from "@/lib/access-control";
import UpgradePrompt from "@/components/UpgradePrompt";

const AVAILABLE_TOPICS = [
    { id: "HTML", name: "HTML", icon: "🌐", color: "from-orange-500 to-red-500" },
    { id: "CSS", name: "CSS", icon: "🎨", color: "from-blue-500 to-cyan-500" },
    { id: "JavaScript", name: "JavaScript", icon: "⚡", color: "from-yellow-500 to-amber-500" },
    { id: "React", name: "React", icon: "⚛️", color: "from-cyan-500 to-blue-600" },
    { id: "Next.js", name: "Next.js", icon: "▲", color: "from-slate-700 to-slate-900" },
    { id: "Node.js", name: "Node.js", icon: "🟢", color: "from-green-600 to-emerald-600" },
];

const DURATIONS = [
    { value: 15, label: "Quick", desc: "15 min sprint" },
    { value: 30, label: "Standard", desc: "30 min session" },
    { value: 45, label: "Extended", desc: "45 min deep dive" },
    { value: 60, label: "Full", desc: "60 min marathon" },
];

export default function MockInterviewClient() {
    const router = useRouter();
    const { user } = useAuth();
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [duration, setDuration] = useState(30);

    const access = canStartMockInterview(!!user);

    const toggleTopic = (topicId: string) => {
        setSelectedTopics((prev) =>
            prev.includes(topicId)
                ? prev.filter((t) => t !== topicId)
                : [...prev, topicId]
        );
    };

    const handleStart = () => {
        if (selectedTopics.length === 0) return;
        const searchParams = new URLSearchParams();
        searchParams.set("topics", selectedTopics.join(","));
        searchParams.set("duration", duration.toString());
        router.push(`/mock/session?${searchParams.toString()}`);
    };

    return (
        <div className="min-h-screen bg-background pb-28">
            <main className="max-w-4xl mx-auto p-6 space-y-8 pt-20">
                {!access.allowed ? (
                    <div className="py-12">
                        <UpgradePrompt
                            variant="card"
                            message="Login to Access Mock Interviews"
                            primaryAction="Login to Continue"
                            secondaryMessage={access.reason || getAccessMessage('mock')}
                            features={[
                                'Unlimited mock interview sessions',
                                'Track performance over time',
                                'Personalized feedback reports',
                                'Compare with other developers'
                            ]}
                        />
                    </div>
                ) : (
                    <>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center space-y-4 mb-12"
                        >
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-linear-to-br from-primary to-purple-600 shadow-2xl shadow-primary/30 mb-4">
                                <Trophy className="w-10 h-10 text-white" />
                            </div>
                            <h1 className="text-4xl font-black bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                Mock Interview
                            </h1>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Simulate a real interview environment. Test your knowledge under time pressure.
                            </p>
                        </motion.div>

                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="space-y-5"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Layers className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Select Topics</h2>
                                    <p className="text-sm text-muted-foreground">Choose areas you want to be tested on</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                {AVAILABLE_TOPICS.map((topic) => {
                                    const isSelected = selectedTopics.includes(topic.id);
                                    return (
                                        <motion.div
                                            key={topic.id}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => toggleTopic(topic.id)}
                                            className={`
                                                cursor-pointer p-5 rounded-2xl border-2 transition-all relative overflow-hidden group
                                                ${isSelected
                                                    ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                                                    : "border-border bg-card hover:border-primary/30 hover:bg-secondary/30"}
                                            `}
                                        >
                                            <div className="relative z-10 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl">{topic.icon}</span>
                                                    <span className="font-bold">{topic.name}</span>
                                                </div>
                                                {isSelected && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        className="w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                                                    >
                                                        <Check className="w-4 h-4 text-white" />
                                                    </motion.div>
                                                )}
                                            </div>
                                            {isSelected && (
                                                <motion.div
                                                    layoutId={`topic-bg-${topic.id}`}
                                                    className={`absolute inset-0 bg-linear-to-br ${topic.color} opacity-5`}
                                                />
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-5"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                    <Clock className="w-5 h-5 text-purple-500" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Interview Duration</h2>
                                    <p className="text-sm text-muted-foreground">How long do you want to practice?</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                {DURATIONS.map((dur) => (
                                    <motion.button
                                        key={dur.value}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setDuration(dur.value)}
                                        className={`
                                            p-4 rounded-xl border-2 transition-all text-left space-y-1
                                            ${duration === dur.value
                                                ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/10"
                                                : "border-border bg-card hover:border-purple-500/30"}
                                        `}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-black">{dur.value}</span>
                                            {duration === dur.value && (
                                                <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                                                    <Check className="w-3 h-3 text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-xs font-bold text-purple-500">{dur.label}</div>
                                        <div className="text-xs text-muted-foreground">{dur.desc}</div>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.section>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="grid md:grid-cols-3 gap-4"
                        >
                            <div className="bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 p-4 rounded-xl">
                                <Target className="w-8 h-8 text-blue-500 mb-2" />
                                <h3 className="font-bold mb-1">Mixed Questions</h3>
                                <p className="text-xs text-muted-foreground">Get random theory and coding challenges</p>
                            </div>
                            <div className="bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 p-4 rounded-xl">
                                <Clock className="w-8 h-8 text-green-500 mb-2" />
                                <h3 className="font-bold mb-1">Timed Session</h3>
                                <p className="text-xs text-muted-foreground">Practice under real interview pressure</p>
                            </div>
                            <div className="bg-linear-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-4 rounded-xl">
                                <Zap className="w-8 h-8 text-purple-500 mb-2" />
                                <h3 className="font-bold mb-1">Instant Feedback</h3>
                                <p className="text-xs text-muted-foreground">See results and improve continuously</p>
                            </div>
                        </motion.div>

                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleStart}
                            disabled={selectedTopics.length === 0}
                            className="w-full py-5 bg-linear-to-r from-primary to-purple-600 text-white text-lg font-black rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-3"
                        >
                            <Play className="w-6 h-6 fill-current" />
                            {selectedTopics.length === 0 ? "Select at least one topic" : `Start ${duration}min Interview`}
                        </motion.button>
                    </>
                )}
            </main>
        </div>
    );
}
