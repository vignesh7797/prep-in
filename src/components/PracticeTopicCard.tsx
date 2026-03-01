"use client";

import { useProgress } from "@/hooks/useProgress";
import Link from "next/link";
import { LucideIcon, Code2, FileJson, Globe, Layers, Server, Database, BookOpen } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
    Globe,
    Layers,
    FileJson,
    Code2,
    Server,
    Database,
    BookOpen
};

interface PracticeTopicCardProps {
    topic: {
        id: string;
        title: string;
        count: number;
        icon: string; // Changed to string
        color: string;
        description: string;
    };
}

export default function PracticeTopicCard({ topic }: PracticeTopicCardProps) {
    const { stats } = useProgress();
    const Icon = ICON_MAP[topic.icon] || Globe;
    const progress = stats?.[topic.title as keyof typeof stats] || 0;

    return (
        <Link
            href={`/practice/${topic.title}`}
            className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer block"
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl ${topic.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="text-xl font-bold">{topic.count}</p>
                </div>
            </div>

            <h3 className="text-xl font-bold mb-2">{topic.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{topic.description}</p>

            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold">{progress}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                    <div
                        className={`h-2 rounded-full transition-all ${topic.color}`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>
        </Link>
    );
}
