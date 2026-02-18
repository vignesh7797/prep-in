"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Bookmark, BookmarkCheck, Check, BookOpen, Code2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { CodeEditor } from "@/components/CodeEditor";

interface TheorySection {
    heading: string;
    text: string;
}

interface CodeExample {
    title: string;
    code: string;
    explanation: string;
}

interface StudyContent {
    id: string;
    title: string;
    difficulty: string;
    estimatedTime: string;
    theory: TheorySection[];
    codeExamples: CodeExample[];
    keyTakeaways: string[];
}

interface Topic {
    id: string;
    title: string;
}

interface StudyDetailClientProps {
    content: StudyContent;
    topic: string;
    id: string;
    allTopics: Topic[];
    currentIndex: number;
}

export default function StudyDetailClient({ content, topic, id, allTopics, currentIndex }: StudyDetailClientProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"theory" | "code">("theory");
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        const bookmarks = JSON.parse(localStorage.getItem("study_bookmarks") || "[]");
        const progress = JSON.parse(localStorage.getItem("study_progress") || "{}");
        setIsBookmarked(bookmarks.some((b: any) => b.topic === topic && b.id === id));
        setIsCompleted(progress[topic]?.[id]?.completed || false);
    }, [topic, id]);

    const toggleBookmark = () => {
        const bookmarks = JSON.parse(localStorage.getItem("study_bookmarks") || "[]");
        if (isBookmarked) {
            const updated = bookmarks.filter((b: any) => !(b.topic === topic && b.id === id));
            localStorage.setItem("study_bookmarks", JSON.stringify(updated));
        } else {
            bookmarks.push({ topic, id, title: content.title });
            localStorage.setItem("study_bookmarks", JSON.stringify(bookmarks));
        }
        setIsBookmarked(!isBookmarked);
    };

    const markAsCompleted = () => {
        const progress = JSON.parse(localStorage.getItem("study_progress") || "{}");
        if (!progress[topic]) progress[topic] = {};
        progress[topic][id] = { completed: true, lastVisited: new Date().toISOString() };
        localStorage.setItem("study_progress", JSON.stringify(progress));
        setIsCompleted(true);
    };

    const goToPrevious = () => {
        if (currentIndex > 0) {
            router.push(`/study/${topic}/${allTopics[currentIndex - 1].id}`);
        }
    };

    const goToNext = () => {
        if (currentIndex < allTopics.length - 1) {
            router.push(`/study/${topic}/${allTopics[currentIndex + 1].id}`);
        }
    };

    const difficultyColor =
        content.difficulty === "easy" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
            content.difficulty === "medium" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

    return (
        <div className="min-h-screen bg-background pb-24 md:pb-0 flex flex-col">
            <header className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border px-4 py-3">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => router.back()} className="p-2 hover:bg-secondary rounded-full">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div>
                            <h1 className="font-bold">{content.title}</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${difficultyColor}`}>
                                    {content.difficulty}
                                </span>
                                <span className="text-xs text-muted-foreground">• {content.estimatedTime}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={toggleBookmark} className="p-2 hover:bg-secondary rounded-full">
                        {isBookmarked ? (
                            <BookmarkCheck className="w-5 h-5 text-primary fill-current" />
                        ) : (
                            <Bookmark className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </header>

            <div className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-14.25 z-10">
                <div className="max-w-4xl mx-auto flex">
                    <button
                        onClick={() => setActiveTab("theory")}
                        className={`flex-1 py-3 font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === "theory"
                            ? "text-primary border-b-2 border-primary"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <BookOpen className="w-4 h-4" />
                        Theory
                    </button>
                    <button
                        onClick={() => setActiveTab("code")}
                        className={`flex-1 py-3 font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === "code"
                            ? "text-primary border-b-2 border-primary"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <Code2 className="w-4 h-4" />
                        Code Examples
                    </button>
                </div>
            </div>

            <main className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-6">
                {/* Always render both for SEO, but hide one with CSS logic or just standard conditional if SEO needs primary only */}
                {/* Note: In Search Engines, having both in DOM is better. Let's do that. */}
                <div className={activeTab === "theory" ? "block" : "hidden"}>
                    <div className="space-y-6">
                        {content.theory.map((section, idx) => (
                            <div key={idx} className="space-y-2 text-content">
                                <h2 className="text-xl font-bold">{section.heading}</h2>
                                <p className="text-muted-foreground leading-relaxed">{section.text}</p>
                            </div>
                        ))}
                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mt-8">
                            <h3 className="font-bold text-primary mb-3 flex items-center gap-2">💡 Key Takeaways</h3>
                            <ul className="space-y-2">
                                {content.keyTakeaways.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                        <span className="text-sm">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className={activeTab === "code" ? "block" : "hidden"}>
                    <div className="space-y-6">
                        {content.codeExamples.map((example, idx) => (
                            <div key={idx} className="space-y-3">
                                <h3 className="text-lg font-bold">{example.title}</h3>
                                <CodeEditor initialCode={example.code} readOnly />
                                <p className="text-sm text-muted-foreground bg-secondary/30 p-4 rounded-lg border border-border">
                                    <strong className="text-foreground">Explanation:</strong> {example.explanation}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border p-4 z-10">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                    <button
                        onClick={goToPrevious}
                        disabled={currentIndex <= 0}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">Previous</span>
                    </button>

                    {!isCompleted && (
                        <button
                            onClick={markAsCompleted}
                            className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                        >
                            <Check className="w-4 h-4" />
                            Mark as Complete
                        </button>
                    )}

                    <button
                        onClick={goToNext}
                        disabled={currentIndex >= allTopics.length - 1}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </footer>
        </div>
    );
}
