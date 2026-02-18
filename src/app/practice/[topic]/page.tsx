import { QUESTIONS, Question, Category } from "@/data/mockData";
import { ArrowLeft, Code, BookOpen } from "lucide-react";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
    const { topic } = await params;
    const decodedTopic = decodeURIComponent(topic);

    return {
        title: `${decodedTopic} Interview Questions | Practice Arena`,
        description: `Master ${decodedTopic} with our collection of interactive interview questions and coding challenges. Prepare for your next ${decodedTopic} role with Prep-In.`,
        openGraph: {
            title: `${decodedTopic} Practice Arena - Prep-In`,
            description: `Boost your ${decodedTopic} skills with curated interview challenges.`,
        }
    };
}

export async function generateStaticParams() {
    const localDbPath = path.join(process.cwd(), 'public/local_db');
    if (!fs.existsSync(localDbPath)) return [];

    const topics = fs.readdirSync(localDbPath);
    return topics.map((topic) => ({
        topic: encodeURIComponent(topic),
    }));
}

async function getPracticeData(topic: string) {
    const localDbPath = path.join(process.cwd(), 'public/local_db');
    const indexPath = path.join(localDbPath, topic, 'practice/index.json');

    const dynamicQuestions: Question[] = [];

    if (fs.existsSync(indexPath)) {
        try {
            const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            for (const set of indexData.practice_sets) {
                const setPath = path.join(localDbPath, topic, 'practice', set.file);
                if (fs.existsSync(setPath)) {
                    const setData = JSON.parse(fs.readFileSync(setPath, 'utf8'));
                    const mapped = setData.map((q: any) => ({
                        ...q,
                        category: topic as Category
                    }));
                    dynamicQuestions.push(...mapped);
                }
            }
        } catch (e) {
            console.error(`Error loading practice for ${topic}:`, e);
        }
    }

    return dynamicQuestions;
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
    const { topic } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const dynamicQuestions = await getPracticeData(decodedTopic);

    const staticQuestions = QUESTIONS.filter(q => q.category === decodedTopic);
    const questions = [...staticQuestions, ...dynamicQuestions];

    if (questions.length === 0 && !fs.existsSync(path.join(process.cwd(), 'public/local_db', decodedTopic))) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4">
                <div className="max-w-3xl mx-auto flex items-center gap-4">
                    <Link
                        href="/practice"
                        className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold">{decodedTopic} Questions</h1>
                        <p className="text-sm text-muted-foreground">
                            {questions.length} Challenges
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-3xl mx-auto p-6 space-y-4">
                {questions.length === 0 ? (
                    <div className="text-center py-20 opacity-50">
                        <p>No questions found for {decodedTopic} yet.</p>
                    </div>
                ) : (
                    questions.map((q, idx) => (
                        <Link
                            key={q.id}
                            href={`/practice/${topic}/${q.id}`}
                            className="group bg-card border border-border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex gap-4"
                        >
                            <div className="mt-1">
                                {q.type === 'code' ? (
                                    <Code className="w-5 h-5 text-blue-500" />
                                ) : (
                                    <BookOpen className="w-5 h-5 text-emerald-500" />
                                )}
                            </div>

                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${q.difficulty === 'Senior' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                        q.difficulty === 'Mid' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                            'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        }`}>
                                        {q.difficulty}
                                    </span>
                                </div>

                                <h3 className="font-medium line-clamp-2 leading-relaxed">
                                    {q.question}
                                </h3>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
