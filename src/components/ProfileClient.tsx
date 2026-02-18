"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
    Mail, Calendar, Trophy, Target, Clock, BookOpen,
    Code, TrendingUp, Award, Flame, CheckCircle2,
    Zap, Settings, LogOut, ChevronRight, FileQuestion
} from "lucide-react";
import { useProgress } from "@/hooks/useProgress";

export default function ProfileClient() {
    const { user, logout } = useAuth();
    const { stats } = useProgress();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push("/login");
        }
    }, [user, router]);

    if (!user) {
        return null;
    }

    const totalQuestions = user.totalSolved || 0;
    const studyHours = Math.floor(totalQuestions * 0.15);
    const streak = user.streak || 0;
    const joinDate = user.joinedAt || "December 2024";

    const recentActivity = [
        { type: "practice", title: "JavaScript Closures", topic: "JavaScript", time: "2 hours ago", completed: true },
        { type: "study", title: "React Hooks Deep Dive", topic: "React", time: "5 hours ago", completed: true },
        { type: "code", title: "Binary Search Implementation", topic: "Algorithms", time: "1 day ago", completed: true },
    ];

    const achievements = [
        { icon: Flame, title: "Week Warrior", description: "7-day streak", unlocked: streak >= 7 },
        { icon: Target, title: "Century Club", description: "100 questions solved", unlocked: totalQuestions >= 100 },
        { icon: Trophy, title: "Speed Demon", description: "Complete 10 in a day", unlocked: false },
        { icon: Award, title: "Perfect Score", description: "5 perfect mock interviews", unlocked: false },
    ];

    return (
        <div className="min-h-screen bg-background pb-24 lg:pb-6">
            <section className="relative bg-linear-to-br from-primary/10 via-accent/5 to-background border-b border-border">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-8">
                    <div className="bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 sm:p-8 shadow-lg">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                            <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex items-center justify-center text-white font-bold text-4xl sm:text-5xl shadow-xl shadow-primary/20 bg-primary">
                                {user.avatar}
                            </div>
                            <div className="flex-1 text-center sm:text-left">
                                <h1 className="text-3xl sm:text-4xl font-bold mb-2">{user.name}</h1>
                                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-muted-foreground mb-4">
                                    <span className="flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        {user.email}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Joined {joinDate}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                                    <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
                                        <Flame className="w-4 h-4 text-primary" />
                                        <span className="font-bold text-primary">{streak} day streak</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
                                        <CheckCircle2 className="w-4 h-4 text-accent-foreground" />
                                        <span className="font-bold text-accent-foreground">{totalQuestions} solved</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <section>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                Overall Statistics
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <StatCard icon={Target} label="Questions Solved" value={totalQuestions} color="text-blue-500" />
                                <StatCard icon={Clock} label="Study Hours" value={`${studyHours}h`} color="text-green-500" />
                                <StatCard icon={BookOpen} label="Topics Mastered" value="3/6" color="text-purple-500" />
                                <StatCard icon={Code} label="Code Challenges" value="45" color="text-orange-500" />
                            </div>
                        </section>

                        <section>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-primary" />
                                    Recent Activity
                                </h2>
                                <button className="text-sm text-primary hover:underline">View All</button>
                            </div>
                            <div className="space-y-3">
                                {recentActivity.map((activity, idx) => (
                                    <ActivityItem key={idx} {...activity} />
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Award className="w-5 h-5 text-primary" />
                                Achievements
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {achievements.map((achievement, idx) => (
                                    <AchievementCard key={idx} {...achievement} />
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="space-y-6">
                        <section className="bg-linear-to-br from-primary/5 to-accent/5 border border-border rounded-2xl p-6">
                            <h3 className="text-lg font-bold mb-4">Performance</h3>
                            <div className="space-y-4">
                                <ProgressBar label="Basic" value={85} color="bg-green-500" />
                                <ProgressBar label="Intermediate" value={60} color="bg-yellow-500" />
                                <ProgressBar label="Advanced" value={35} color="bg-red-500" />
                            </div>
                        </section>

                        <section className="bg-card border border-border rounded-2xl overflow-hidden">
                            <h3 className="text-lg font-bold p-6 pb-4">Quick Actions</h3>
                            <div className="divide-y divide-border">
                                <ActionButton icon={Settings} label="Account Settings" onClick={() => router.push("/settings")} />
                                <ActionButton icon={Trophy} label="View Achievements" onClick={() => { }} />
                                <ActionButton icon={Target} label="Set Goals" onClick={() => { }} />
                                <ActionButton icon={LogOut} label="Sign Out" onClick={logout} danger />
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) {
    return (
        <div className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-lg hover:scale-105 transition-all">
            <Icon className={`w-6 h-6 ${color} mx-auto mb-2`} />
            <p className="text-2xl font-bold mb-1">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    );
}

function ActivityItem({ type, title, topic, time, completed }: { type: string, title: string, topic: string, time: string, completed: boolean }) {
    const icons = {
        practice: FileQuestion,
        study: BookOpen,
        code: Code
    };
    const Icon = icons[type as keyof typeof icons] || BookOpen;

    return (
        <div className="bg-card border border-border rounded-xl p-4 hover:bg-muted/50 transition-all">
            <div className="flex items-center gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate">{title}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span>{topic}</span>
                        <span>•</span>
                        <span>{time}</span>
                    </div>
                </div>
                {completed && (
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                )}
            </div>
        </div>
    );
}

function AchievementCard({ icon: Icon, title, description, unlocked }: { icon: any, title: string, description: string, unlocked: boolean }) {
    return (
        <div className={`bg-card border rounded-xl p-4 transition-all ${unlocked ? 'border-primary shadow-lg shadow-primary/10' : 'border-border opacity-60'}`}>
            <div className="flex items-center gap-3 mb-2">
                <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${unlocked ? '' : 'bg-muted'}`}
                    style={unlocked ? { background: 'linear-gradient(135deg, rgb(var(--primary)), rgb(var(--accent)))' } : undefined}
                >
                    <Icon className={`w-6 h-6 ${unlocked ? 'text-white' : 'text-muted-foreground'}`} />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-sm">{title}</h4>
                    <p className="text-xs text-muted-foreground">{description}</p>
                </div>
            </div>
            {unlocked && (
                <div className="flex items-center gap-2 text-xs text-primary bg-primary/10 rounded-full px-3 py-1 w-fit">
                    <CheckCircle2 className="w-3 h-3" />
                    Unlocked
                </div>
            )}
        </div>
    );
}

function ProgressBar({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{label}</span>
                <span className="text-sm font-bold text-primary">{value}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
                <div className={`${color} h-2 rounded-full transition-all duration-500`} style={{ width: `${value}%` }}></div>
            </div>
        </div>
    );
}

function ActionButton({ icon: Icon, label, onClick, danger }: { icon: any, label: string, onClick: () => void, danger?: boolean }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-between px-6 py-4 hover:bg-muted/50 transition-all ${danger ? 'text-destructive hover:bg-destructive/10' : ''}`}
        >
            <div className="flex items-center gap-3">
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
            </div>
            <ChevronRight className="w-4 h-4" />
        </button>
    );
}
