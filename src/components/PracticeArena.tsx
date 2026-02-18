"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CodeEditor } from "@/components/CodeEditor";
import { executeCode } from "@/lib/codeExecution";
import {
    ChevronRight,
    Eye,
    Play,
    RotateCcw,
    Check
} from "lucide-react";
import { Question } from "@/data/mockData";

interface PracticeArenaProps {
    question: Question;
    topic: string;
    allTopicQuestions: Question[];
    currentIndex: number;
}

export default function PracticeArena({ question, topic, allTopicQuestions, currentIndex }: PracticeArenaProps) {
    const router = useRouter();
    const [showAnswer, setShowAnswer] = useState(false);
    const [userCode, setUserCode] = useState(question.codeSnippet || "");
    const [output, setOutput] = useState<string | null>(null);

    const handleNext = () => {
        const nextQ = allTopicQuestions[currentIndex + 1];
        if (nextQ) {
            router.push(`/practice/${topic}/${nextQ.id}`);
        } else {
            router.push(`/practice/${topic}`);
        }
    };

    const runCode = async () => {
        setOutput("⏳ Running your code...");
        try {
            const result = await executeCode(userCode, question.testCases);
            if (result.success) {
                setOutput(`✅ Success!\n\n${result.output}\n\n⚡ Executed in ${result.executionTime.toFixed(2)}ms`);
            } else {
                setOutput(`❌ Error:\n\n${result.error || result.output}\n\n⏱️ Time: ${result.executionTime.toFixed(2)}ms`);
            }
        } catch (error) {
            setOutput(`❌ Execution failed: ${error instanceof Error ? error.message : String(error)}`);
        }
    };

    return (
        <div className="space-y-6">
            {question.type === 'code' ? (
                <div className="space-y-4">
                    <CodeEditor
                        initialCode={userCode}
                        onChange={setUserCode}
                    />

                    <div className="flex items-center justify-between bg-card border border-border p-3 rounded-xl gap-2">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => {
                                    setUserCode(question.codeSnippet || "");
                                    setOutput(null);
                                }}
                                className="p-2 text-muted-foreground hover:text-foreground flex items-center gap-2 hover:bg-secondary rounded-lg transition-colors"
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span className="text-sm hidden md:inline">Reset</span>
                            </button>
                            <button
                                onClick={() => {
                                    if (question.answer) {
                                        setUserCode(question.answer);
                                        setTimeout(() => {
                                            setOutput("✅ Correct Solution Loaded!\n> All tests passed!");
                                        }, 300);
                                    }
                                }}
                                className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950 flex items-center gap-2 rounded-lg transition-colors"
                            >
                                <Eye className="w-4 h-4" />
                                <span className="text-sm hidden md:inline">Reveal Answer</span>
                            </button>
                        </div>
                        <button
                            onClick={runCode}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-green-900/20 active:scale-95 transition-all"
                        >
                            <Play className="w-4 h-4 fill-current" />
                            <span className="hidden md:inline">Run Code</span>
                        </button>
                    </div>

                    {output && (
                        <div className="bg-black/90 text-green-400 font-mono text-sm p-4 rounded-xl border border-white/10 whitespace-pre-line">
                            {output}
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-6">
                    <div
                        className={`min-h-50 flex items-center justify-center p-8 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${showAnswer ? 'bg-green-50/50 border-green-200 dark:bg-green-900/10 dark:border-green-900' : 'bg-secondary/20 border-border hover:border-primary/50'}`}
                        onClick={() => setShowAnswer(!showAnswer)}
                    >
                        {showAnswer ? (
                            <div className="text-lg text-center animate-in zoom-in-50">
                                {question.answer}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-3 text-muted-foreground">
                                <Eye className="w-8 h-8 opacity-50" />
                                <span className="font-medium">Tap to reveal answer</span>
                            </div>
                        )}
                    </div>

                    {showAnswer && (
                        <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-bottom-2">
                            <button onClick={handleNext} className="py-4 rounded-xl border border-red-200 bg-red-50 text-red-700 font-bold hover:bg-red-100 transition-colors">
                                Hard / Review
                            </button>
                            <button onClick={handleNext} className="py-4 rounded-xl border border-green-200 bg-green-50 text-green-700 font-bold hover:bg-green-100 transition-colors">
                                Easy / Got it
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Floating Next (for code) */}
            {question.type === 'code' && (
                <div className="fixed bottom-6 right-6 lg:right-[calc(50%-320px)] z-30">
                    <button onClick={handleNext} className="w-14 h-14 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-600 hover:scale-105 transition-all">
                        <ChevronRight className="w-7 h-7" />
                    </button>
                </div>
            )}
        </div>
    );
}
