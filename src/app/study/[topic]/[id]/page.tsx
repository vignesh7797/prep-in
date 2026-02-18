import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import StudyDetailClient from "@/components/StudyDetailClient";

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
    file: string;
    estimatedTime: string;
    difficulty: string;
}

interface Category {
    topics: Topic[];
}

interface StudyIndex {
    categories: Category[];
}

async function getStudyContent(topic: string, id: string) {
    const localDbPath = path.join(process.cwd(), 'public/local_db');
    const indexPath = path.join(localDbPath, topic, 'study_material/index.json');

    if (!fs.existsSync(indexPath)) return null;

    try {
        const indexData: StudyIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        let filePath = "";
        const allTopics: Topic[] = [];

        indexData.categories.forEach(category => {
            allTopics.push(...category.topics);
            const found = category.topics.find(t => t.id === id);
            if (found) filePath = found.file;
        });

        if (!filePath) return null;

        const contentPath = path.join(localDbPath, topic, 'study_material', filePath);
        if (!fs.existsSync(contentPath)) return null;

        const content: StudyContent = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
        const currentIndex = allTopics.findIndex(t => t.id === id);

        return { content, allTopics, currentIndex };
    } catch (e) {
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string, id: string }> }): Promise<Metadata> {
    const { topic, id } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const data = await getStudyContent(decodedTopic, id);

    if (!data) return { title: 'Topic Not Found' };

    return {
        title: `${data.content.title} | ${decodedTopic} Study Module`,
        description: data.content.theory[0]?.text.substring(0, 160) || `Learn about ${data.content.title} in our ${decodedTopic} study course.`,
        openGraph: {
            title: `${data.content.title} - Prep-In`,
            description: `Deep dive into ${data.content.title} with theory and code examples.`,
        }
    };
}

export async function generateStaticParams() {
    const localDbPath = path.join(process.cwd(), 'public/local_db');
    if (!fs.existsSync(localDbPath)) return [];

    const params: { topic: string, id: string }[] = [];
    const languages = fs.readdirSync(localDbPath);

    languages.forEach(lang => {
        const indexPath = path.join(localDbPath, lang, 'study_material/index.json');
        if (fs.existsSync(indexPath)) {
            const indexData: StudyIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            indexData.categories.forEach(cat => {
                cat.topics.forEach(topic => {
                    params.push({
                        topic: encodeURIComponent(lang),
                        id: topic.id
                    });
                });
            });
        }
    });

    return params;
}

export default async function StudyDetailPage({ params }: { params: Promise<{ topic: string, id: string }> }) {
    const { topic, id } = await params;
    const decodedTopic = decodeURIComponent(topic);
    const data = await getStudyContent(decodedTopic, id);

    if (!data) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "TechArticle",
                        "headline": data.content.title,
                        "description": data.content.theory[0]?.text.substring(0, 160) || `Learn about ${data.content.title} in our ${decodedTopic} study course.`,
                        "articleSection": decodedTopic,
                        "author": {
                            "@type": "Organization",
                            "name": "Prep-In"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "Prep-In",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://prep-in.com/logo.png"
                            }
                        }
                    })
                }}
            />
            <StudyDetailClient
                content={data.content}
                topic={decodedTopic}
                id={id}
                allTopics={data.allTopics}
                currentIndex={data.currentIndex}
            />
        </div>
    );
}
