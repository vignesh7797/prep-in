import { ArrowLeft, ChevronRight, BookOpen, FileText, ClipboardList, Rocket, LucideIcon, Clock } from "lucide-react";
import { Metadata } from "next";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";

// Icon mapping for dynamic icon rendering
const ICON_MAP: Record<string, LucideIcon> = {
    FileText,
    ClipboardList,
    Rocket,
};

interface Topic {
    id: string;
    title: string;
    file: string;
    estimatedTime: string;
    difficulty: string;
}

interface Category {
    id: string;
    title: string;
    difficulty: string;
    color: string;
    icon: string;
    topics: Topic[];
}

interface StudyIndex {
    language: string;
    categories: Category[];
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
    const { topic } = await params;
    const decodedTopic = decodeURIComponent(topic);

    return {
        title: `Master ${decodedTopic} | Prep-In Study Materials`,
        description: `Comprehensive guide to ${decodedTopic} interview questions, theory, and coding examples. Learn ${decodedTopic} basics and advanced concepts step-by-step.`,
        openGraph: {
            title: `${decodedTopic} Interview Preparation | Prep-In`,
            description: `Start learning ${decodedTopic} with our interactive flashcards and study guides.`,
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

async function getStudyData(topic: string): Promise<StudyIndex | null> {
    const filePath = path.join(process.cwd(), `public/local_db/${topic}/study_material/index.json`);
    if (!fs.existsSync(filePath)) return null;

    try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        return JSON.parse(fileContent);
    } catch (e) {
        return null;
    }
}

export default async function StudyTopicPage({ params }: { params: Promise<{ topic: string }> }) {
    const { topic } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const studyData = await getStudyData(decodedTopic);

    if (!studyData) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Header */}
            <div className="flex items-center gap-4 px-5 py-3 border-b border-border bg-muted/20">
                <Link href="/study" className="p-2 hover:bg-secondary rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-xl font-bold text-muted-foreground">Choose a {decodedTopic} topic to start learning</h1>
            </div>

            <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-8">
                {studyData.categories.map((category) => {
                    const IconComponent = ICON_MAP[category.icon] || FileText;
                    const totalTime = category.topics.reduce((acc, t) => acc + (parseInt(t.estimatedTime) || 0), 0);

                    return (
                        <section key={category.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                            {/* Category Header */}
                            <div className="p-4 border-b border-border bg-muted/30 flex items-center gap-3">
                                <div className="p-2 rounded-lg" style={{ backgroundColor: category.color + "15" }}>
                                    <IconComponent className="w-5 h-5" style={{ color: category.color }} />
                                </div>
                                <div>
                                    <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                                        {category.title}
                                        <span
                                            className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                                            style={{ backgroundColor: category.color + "15", color: category.color }}
                                        >
                                            {category.difficulty}
                                        </span>
                                    </h2>
                                    <p className="text-xs text-muted-foreground font-medium">
                                        {category.topics.length} topics • ~{totalTime} min total
                                    </p>
                                </div>
                            </div>

                            {/* Topics List */}
                            <div className="divide-y divide-border/50">
                                {category.topics.map((t, index) => (
                                    <Link
                                        key={t.id}
                                        href={`/study/${topic}/${t.id}`}
                                        className="p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors group"
                                    >
                                        <div className="flex items-center gap-3 sm:gap-4">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-muted-foreground text-[10px] sm:text-xs font-bold flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                {index + 1}
                                            </span>
                                            <div>
                                                <h3 className="text-sm sm:text-base font-medium group-hover:text-primary transition-colors">{t.title}</h3>
                                                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {t.estimatedTime}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 opacity-0 sm:group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                            <span className="hidden sm:inline text-xs font-medium text-primary">Start Learning</span>
                                            <ChevronRight className="w-4 h-4 text-primary" />
                                        </div>
                                        {/* Mobile Arrow */}
                                        <ChevronRight className="sm:hidden w-4 h-4 text-muted-foreground" />
                                    </Link>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
