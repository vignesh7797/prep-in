import Link from "next/link";
import { BookOpen, Code2, FileJson, Globe, Layers, Server, LucideIcon } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Study Materials | Prep-In",
    description: "Deep dive into frontend interview topics with our interactive study guides. Master HTML, CSS, JavaScript, React, and more.",
};

const ICON_MAP: Record<string, LucideIcon> = {
    Globe,
    Layers,
    FileJson,
    Code2,
    Server,
    BookOpen
};

const TOPICS = [
    { id: "html", title: "HTML", icon: "Globe", color: "bg-orange-500" },
    { id: "css", title: "CSS", icon: "Layers", color: "bg-blue-500" },
    { id: "javascript", title: "JavaScript", icon: "FileJson", color: "bg-yellow-500" },
    { id: "react", title: "React", icon: "Code2", color: "bg-cyan-500" },
    { id: "nextjs", title: "Next.js", icon: "Server", color: "bg-gray-800" },
    { id: "nodejs", title: "Node.js", icon: "Server", color: "bg-green-600" },
];

export default function StudyLandingPage() {
    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-primary" />
                        Study Materials
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Learn concepts with flashcard-style lessons
                    </p>
                </div>
            </header>

            <main className="max-w-4xl mx-auto p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {TOPICS.map((topic) => {
                        const Icon = ICON_MAP[topic.icon] || Globe;
                        return (
                            <Link
                                key={topic.id}
                                href={`/study/${topic.title}`}
                                className="group cursor-pointer bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg transition-all active:scale-95 block"
                            >
                                <div className={`w-12 h-12 rounded-xl ${topic.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold mb-1">{topic.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                    Interactive lessons & examples
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
