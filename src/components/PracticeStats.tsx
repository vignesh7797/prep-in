"use client";

import { useProgress } from "@/hooks/useProgress";
import { Target, Zap, TrendingUp, Clock } from "lucide-react";

interface PracticeStatsProps {
    totalQuestions: number;
}

export default function PracticeStats({ totalQuestions }: PracticeStatsProps) {
    const { user, stats } = useProgress();

    const totalSolved = user?.totalSolved || 0;
    const accuracy = totalSolved > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Target className="w-4 h-4" />
                    <span className="text-sm">Total Questions</span>
                </div>
                <p className="text-2xl font-bold">{totalQuestions}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm">Solved</span>
                </div>
                <p className="text-2xl font-bold text-green-500">{totalSolved}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Progress</span>
                </div>
                <p className="text-2xl font-bold text-blue-500">{accuracy}%</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Streak</span>
                </div>
                <p className="text-2xl font-bold text-orange-500">{user?.streak || 0} days</p>
            </div>
        </div>
    );
}
