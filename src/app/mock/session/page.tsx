"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useMemo, Suspense } from "react";
import { QUESTIONS, Question } from "@/data/mockData";
import { CodeEditor } from "@/components/CodeEditor";
import {
    Timer,
    X,
    ChevronRight,
    CheckCircle2,
    AlertCircle
} from "lucide-react";

function MockSessionContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // -- Setup ---
    const topicsParam = searchParams.get("topics");
    const durationParam = searchParams.get("duration");

    const [timeLeft, setTimeLeft] = useState((parseInt(durationParam || "30")) * 60);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, boolean>>({});
    const [isFinished, setIsFinished] = useState(false);

    // -- Load Questions only once --
    const sessionQuestions = useMemo(() => {
        if (!topicsParam) return [];
        const topics = topicsParam.split(",");
        // Filter
        const filtered = QUESTIONS.filter(q => topics.includes(q.category));
        // Shuffle
        return filtered.sort(() => 0.5 - Math.random()).slice(0, 10); // Limit to 10 for demo
    }, [topicsParam]);

    const currentQuestion = sessionQuestions[currentIndex];

    // -- Timer Logic --
    useEffect(() => {
        if (isFinished) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    finishSession();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isFinished]);

    const finishSession = () => {
        setIsFinished(true);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleNext = (markCorrect: boolean) => {
        if (currentQuestion) {
            setAnswers(prev => ({ ...prev, [currentQuestion.id]: markCorrect }));
        }

        if (currentIndex < sessionQuestions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            finishSession();
        }
    };

    if (sessionQuestions.length === 0) {
        return <div className="p-10 text-center">Loading session or no questions found...</div>;
    }

    // -- Result View --
    if (isFinished) {
        const solvedCount = Object.values(answers).filter(Boolean).length;
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 text-center space-y-6 animate-in zoom-in-95">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">Session Complete!</h1>
                        <p className="text-muted-foreground">Great job staying focused.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="bg-secondary/50 p-4 rounded-2xl">
                            <p className="text-sm text-muted-foreground">Score</p>
                            <p className="text-2xl font-bold">{solvedCount}/{sessionQuestions.length}</p>
                        </div>
                        <div className="bg-secondary/50 p-4 rounded-2xl">
                            <p className="text-sm text-muted-foreground">Time</p>
                            <p className="text-2xl font-bold">{formatTime(timeLeft)} left</p>
                        </div>
                    </div>

                    <button
                        onClick={() => router.push("/")}
                        className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:opacity-90 transition-opacity"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        )
    }

    // -- Active Session View --
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Top Bar */}
            <header className="px-6 py-4 border-b border-border flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-20">
                <div className="flex items-center gap-4">
                    <button onClick={() => router.back()} className="text-muted-foreground hover:text-foreground">
                        <X className="w-6 h-6" />
                    </button>
                    <div className={`
                flex items-center gap-2 font-mono text-xl font-bold px-4 py-2 rounded-lg transition-colors
                ${timeLeft < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-secondary text-foreground'}
            `}>
                        <Timer className="w-5 h-5" />
                        {formatTime(timeLeft)}
                    </div>
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                    {currentIndex + 1} / {sessionQuestions.length}
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-8 flex flex-col gap-6">

                <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">{currentQuestion.category}</span>
                    <span className="text-border">|</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${currentQuestion.difficulty === 'Senior' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                        }`}>
                        {currentQuestion.difficulty}
                    </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                    {currentQuestion.question}
                </h2>

                <div className="flex-1 min-h-75">
                    {currentQuestion.type === 'code' ? (
                        <CodeEditor
                            initialCode={currentQuestion.codeSnippet || ""}
                        />
                    ) : (
                        <div className="h-full bg-secondary/20 border-2 border-dashed border-border rounded-xl flex items-center justify-center p-10 text-muted-foreground">
                            <div className="text-center space-y-2">
                                <AlertCircle className="w-10 h-10 mx-auto opacity-50" />
                                <p>Think about your answer, or speak it out loud.</p>
                                <p className="text-sm">(Self-Evaluation Mode)</p>
                            </div>
                        </div>
                    )}
                </div>

            </main>

            {/* Controls */}
            <footer className="p-6 border-t border-border bg-background">
                <div className="max-w-4xl mx-auto grid grid-cols-2 gap-4">
                    <button
                        onClick={() => handleNext(false)}
                        className="py-4 rounded-xl border border-border font-semibold hover:bg-secondary text-muted-foreground transition-colors"
                    >
                        Review Later
                    </button>
                    <button
                        onClick={() => handleNext(true)}
                        className="py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg hover:bg-primary/90 flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        Next Question <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </footer>
        </div>
    );
}

export default function MockSessionPage() {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading session...</div>}>
            <MockSessionContent />
        </Suspense>
    );
}
