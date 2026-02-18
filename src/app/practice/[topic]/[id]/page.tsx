import { QUESTIONS, Question, Category } from "@/data/mockData";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PracticeArena from "@/components/PracticeArena";

async function getQuestionData(topic: string, id: string) {
    const localDbPath = path.join(process.cwd(), 'public/local_db');

    // 1. Check static questions first
    const staticQ = QUESTIONS.find(q => q.id === id);
    const staticAll = QUESTIONS.filter(q => q.category === topic);

    let foundQ = staticQ || null;
    let allQs = [...staticAll];

    // 2. Load from dynamic local_db
    const indexPath = path.join(localDbPath, topic, 'practice/index.json');
    if (fs.existsSync(indexPath)) {
        try {
            const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            const dynamicQs: Question[] = [];

            for (const set of indexData.practice_sets) {
                const setPath = path.join(localDbPath, topic, 'practice', set.file);
                if (fs.existsSync(setPath)) {
                    const setData = JSON.parse(fs.readFileSync(setPath, 'utf8'));
                    const mapped = setData.map((q: any) => ({
                        ...q,
                        category: topic as Category
                    }));
                    dynamicQs.push(...mapped);
                }
            }

            allQs = [...allQs, ...dynamicQs];
            if (!foundQ) {
                foundQ = dynamicQs.find(q => q.id === id) || null;
            }
        } catch (e) {
            console.error(`Error loading practice for ${topic}:`, e);
        }
    }

    if (!foundQ) return null;

    const currentIndex = allQs.findIndex(q => q.id === id);
    return { question: foundQ, allQs, currentIndex };
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string, id: string }> }): Promise<Metadata> {
    const { topic, id } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const data = await getQuestionData(decodedTopic, id);

    if (!data) return { title: 'Question Not Found' };

    return {
        title: `${data.question.question} | ${decodedTopic} Practice`,
        description: data.question.explanation.substring(0, 160),
        openGraph: {
            title: `${data.question.question} - Prep-In`,
            description: `Solve this ${decodedTopic} interview question on Prep-In.`,
        }
    };
}

export async function generateStaticParams() {
    const localDbPath = path.join(process.cwd(), 'public/local_db');
    if (!fs.existsSync(localDbPath)) return [];

    const params: { topic: string, id: string }[] = [];

    // Static questions from mockData
    QUESTIONS.forEach(q => {
        params.push({
            topic: encodeURIComponent(q.category),
            id: q.id
        });
    });

    // Dynamic questions from local_db
    const languages = fs.readdirSync(localDbPath);
    languages.forEach(lang => {
        const indexPath = path.join(localDbPath, lang, 'practice/index.json');
        if (fs.existsSync(indexPath)) {
            const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            indexData.practice_sets.forEach((set: any) => {
                const setPath = path.join(localDbPath, lang, 'practice', set.file);
                if (fs.existsSync(setPath)) {
                    const setData = JSON.parse(fs.readFileSync(setPath, 'utf8'));
                    setData.forEach((q: any) => {
                        params.push({
                            topic: encodeURIComponent(lang),
                            id: q.id
                        });
                    });
                }
            });
        }
    });

    return params;
}

export default async function QuestionDetailPage({ params }: { params: Promise<{ topic: string, id: string }> }) {
    const { topic, id } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const data = await getQuestionData(decodedTopic, id);

    if (!data) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pb-24 flex flex-col pt-10">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "TechArticle",
                        "headline": data.question.question,
                        "description": data.question.explanation.substring(0, 160),
                        "articleSection": decodedTopic,
                        "author": {
                            "@type": "Organization",
                            "name": "Prep-In"
                        },
                        "educationalLevel": data.question.difficulty
                    })
                }}
            />
            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={`/practice/${topic}`}
                            className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </Link>
                        <h1 className="font-bold text-lg hidden sm:block">Practice Arena</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground mr-2">
                            Question {data.currentIndex + 1} of {data.allQs.length}
                        </span>
                    </div>
                </div>
            </div>

            <main className="flex-1 max-w-4xl mx-auto w-full p-4 space-y-6 mt-16">
                {/* Question Details */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${data.question.difficulty === 'Senior' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                            data.question.difficulty === 'Mid' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            }`}>
                            {data.question.difficulty}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold bg-secondary px-2 py-0.5 rounded">
                            {data.question.type === 'code' ? 'Coding' : 'Theory'}
                        </span>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold leading-tight">{data.question.question}</h1>

                    {data.question.type === 'theory' && (
                        <p className="text-muted-foreground leading-relaxed wrap-break-word">{data.question.explanation}</p>
                    )}
                </div>

                <PracticeArena
                    question={data.question}
                    topic={decodedTopic}
                    allTopicQuestions={data.allQs}
                    currentIndex={data.currentIndex}
                />
            </main>
        </div>
    );
}
