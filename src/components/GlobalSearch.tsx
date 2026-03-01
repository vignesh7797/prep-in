'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
    Search, BookOpen, Code, FileQuestion, X, Command,
    CornerDownLeft, ArrowRight, Loader2, TrendingUp, Clock,
    Target, Zap, Terminal, Sparkles, MoveRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SearchResult {
    id: string;
    title: string;
    type: "study" | "practice" | "code" | "mock";
    topic: string;
    url: string;
    snippet?: string;
    difficulty?: string;
    score?: number;
}

interface GlobalSearchProps {
    onClose?: () => void;
    variant?: "modal" | "embedded";
}

const DEBOUNCE_DELAY = 150;
const MAX_RESULTS = 8;
const MIN_QUERY_LENGTH = 2;
const RECENT_SEARCHES_KEY = 'prepin_recent_searches';

export default function GlobalSearch({ onClose, variant = "embedded" }: GlobalSearchProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [searchIndex, setSearchIndex] = useState<SearchResult[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const resultsContainerRef = useRef<HTMLDivElement>(null);
    const resultRefs = useRef<(HTMLDivElement | null)[]>([]);

    const isModal = variant === "modal";

    // Load recent searches from localStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
            if (stored) {
                setRecentSearches(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Failed to load recent searches:', error);
        }
    }, []);

    // Save recent search
    const saveRecentSearch = useCallback((searchQuery: string) => {
        if (!searchQuery.trim() || searchQuery.length < MIN_QUERY_LENGTH) return;

        try {
            const updated = [
                searchQuery,
                ...recentSearches.filter(s => s !== searchQuery)
            ].slice(0, 5);

            setRecentSearches(updated);
            localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Failed to save recent search:', error);
        }
    }, [recentSearches]);

    // Build search index on mount
    useEffect(() => {
        const buildIndex = async () => {
            setIsLoading(true);
            const index: SearchResult[] = [];

            try {
                const topics = ["JavaScript", "HTML", "CSS", "React", "Next.js", "Node.js"];

                // Load study materials
                await Promise.all(topics.map(async (topic) => {
                    try {
                        const indexRes = await fetch(`/local_db/${topic}/study_material/index.json`);
                        if (indexRes.ok) {
                            const indexData = await indexRes.json();
                            indexData.categories?.forEach((category: any) => {
                                category.topics?.forEach((studyTopic: any) => {
                                    index.push({
                                        id: studyTopic.id,
                                        title: studyTopic.title,
                                        type: "study",
                                        topic: topic,
                                        url: `/study/${topic}/${studyTopic.id}`,
                                        snippet: `${category.title} • ${studyTopic.estimatedTime || '5 min read'}`
                                    });
                                });
                            });
                        }
                    } catch (err) {
                        console.warn(`Failed to load study materials for ${topic}`);
                    }
                }));

                // Load practice questions
                const mockDataModule = await import("@/data/mockData");
                mockDataModule.QUESTIONS.forEach((q) => {
                    index.push({
                        id: q.id,
                        title: q.question,
                        type: q.type === "theory" ? "practice" : "code",
                        topic: q.category,
                        url: `/practice/${q.category}/${q.id}`,
                        snippet: `${q.difficulty} • ${q.type === "theory" ? "Interview Question" : "Coding Challenge"}`,
                        difficulty: q.difficulty
                    });
                });

                // Add Mock Interview result
                index.push({
                    id: "mock-interview",
                    title: "Mock Interview Simulator",
                    type: "mock",
                    topic: "Preparation",
                    url: "/mock",
                    snippet: "Timed simulation of real technical interviews"
                });

                setSearchIndex(index);
            } catch (err) {
                console.error("Failed to build search index:", err);
            } finally {
                setIsLoading(false);
            }
        };

        buildIndex();

        // Modal auto-focus
        if (isModal) {
            const timer = setTimeout(() => inputRef.current?.focus(), 100);
            return () => clearTimeout(timer);
        }
    }, [isModal]);

    // Debounced search logic
    useEffect(() => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        if (query.trim().length < MIN_QUERY_LENGTH) {
            setResults([]);
            setSelectedIndex(0);
            return;
        }

        debounceTimer.current = setTimeout(() => {
            const searchQuery = query.toLowerCase().trim();

            const scored = searchIndex.map((item) => {
                let score = 0;
                const titleLower = item.title.toLowerCase();
                const topicLower = item.topic.toLowerCase();
                const snippetLower = item.snippet?.toLowerCase() || '';

                if (titleLower === searchQuery) score += 100;
                else if (titleLower.startsWith(searchQuery)) score += 80;
                else if (titleLower.includes(searchQuery)) score += 50;

                if (topicLower === searchQuery) score += 60;
                else if (topicLower.includes(searchQuery)) score += 30;

                if (snippetLower.includes(searchQuery)) score += 10;

                return { ...item, score };
            })
                .filter(item => item.score > 0)
                .sort((a, b) => (b.score || 0) - (a.score || 0));

            setResults(scored.slice(0, MAX_RESULTS));
            setSelectedIndex(0);
        }, DEBOUNCE_DELAY);

        return () => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
        };
    }, [query, searchIndex]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose?.();
                return;
            }

            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex(prev => (results.length > 0 ? (prev + 1) % results.length : 0));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex(prev => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
            } else if (e.key === "Enter" && results[selectedIndex]) {
                e.preventDefault();
                handleResultClick(results[selectedIndex]);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [results, selectedIndex, onClose]);

    const handleResultClick = useCallback((result: SearchResult) => {
        saveRecentSearch(result.title);
        router.push(result.url);
        onClose?.();
    }, [router, onClose, saveRecentSearch]);

    const handleClear = useCallback(() => {
        setQuery("");
        setResults([]);
        setSelectedIndex(0);
        inputRef.current?.focus();
    }, []);

    const handleQuickSearch = useCallback((searchTerm: string) => {
        setQuery(searchTerm);
        inputRef.current?.focus();
    }, []);

    const getTypeConfig = useCallback((type: string, isSelected: boolean) => {
        const configs = {
            study: {
                label: "Study",
                icon: <BookOpen className="w-4 h-4" />,
                baseColor: "bg-blue-500",
                textColor: "text-blue-500",
                badgeClass: isSelected ? "bg-white/20 text-white" : "bg-blue-500/10 text-blue-500 border-blue-500/20"
            },
            practice: {
                label: "Practice",
                icon: <Target className="w-4 h-4" />,
                baseColor: "bg-emerald-500",
                textColor: "text-emerald-500",
                badgeClass: isSelected ? "bg-white/20 text-white" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
            },
            code: {
                label: "Code",
                icon: <Terminal className="w-4 h-4" />,
                baseColor: "bg-purple-500",
                textColor: "text-purple-500",
                badgeClass: isSelected ? "bg-white/20 text-white" : "bg-purple-500/10 text-purple-500 border-purple-500/20"
            },
            mock: {
                label: "Mock",
                icon: <Clock className="w-4 h-4" />,
                baseColor: "bg-orange-500",
                textColor: "text-orange-500",
                badgeClass: isSelected ? "bg-white/20 text-white" : "bg-orange-500/10 text-orange-500 border-orange-500/20"
            }
        };
        return configs[type as keyof typeof configs] || configs.study;
    }, []);

    return (
        <motion.div
            initial={isModal ? { opacity: 0, scale: 0.9, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={isModal ? { opacity: 0, scale: 0.9, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className={cn(
                "w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border",
                isModal
                    ? "bg-background border-border shadow-primary/5"
                    : "bg-card/40 backdrop-blur-3xl border-white/10"
            )}
        >
            {/* Search Input Area */}
            <div className="relative p-6 px-8 border-b border-border">
                <div className="flex items-center gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center">
                        <Search className="w-5 h-5 text-primary" />
                    </div>
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="What do you want to learn today?"
                        className="flex-1 bg-transparent text-xl font-bold text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                        autoComplete="off"
                    />
                    {query && (
                        <button onClick={handleClear} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                            <X className="w-5 h-5 text-muted-foreground/60" />
                        </button>
                    )}
                </div>
            </div>

            {/* Content Area */}
            <div className="max-h-[500px] overflow-y-auto custom-scrollbar p-3 px-4">
                <AnimatePresence mode="wait">
                    {/* Empty State / Suggestions */}
                    {query.length < MIN_QUERY_LENGTH ? (
                        <motion.div
                            key="suggestions"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="p-4 space-y-8"
                        >
                            {/* Recent Searches */}
                            {recentSearches.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-4 px-2">
                                        <Clock className="w-3 h-3" />
                                        <span>Recent Searches</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {recentSearches.map((s, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleQuickSearch(s)}
                                                className="flex items-center gap-3 p-3 px-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition-all text-left border border-border group"
                                            >
                                                <Search className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-primary transition-colors" />
                                                <span className="text-sm font-bold text-muted-foreground/80 group-hover:text-foreground line-clamp-1">{s}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Popular Topics */}
                            <div>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-4 px-2">
                                    <TrendingUp className="w-3 h-3" />
                                    <span>Popular Topics</span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[
                                        { label: "JavaScript", icon: <FileQuestion className="w-3.5 h-3.5" />, color: "bg-yellow-500" },
                                        { label: "React Hooks", icon: <Zap className="w-3.5 h-3.5" />, color: "bg-cyan-500" },
                                        { label: "Flexbox", icon: <Target className="w-3.5 h-3.5" />, color: "bg-blue-500" },
                                        { label: "Closures", icon: <Sparkles className="w-3.5 h-3.5" />, color: "bg-purple-500" },
                                        { label: "SSR", icon: <Zap className="w-3.5 h-3.5" />, color: "bg-gray-400" },
                                        { label: "Mock Test", icon: <Clock className="w-3.5 h-3.5" />, color: "bg-orange-500" }
                                    ].map((item) => (
                                        <button
                                            key={item.label}
                                            onClick={() => handleQuickSearch(item.label)}
                                            className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/50 hover:bg-secondary transition-all group border border-border"
                                        >
                                            <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center text-white/90 group-hover:scale-110 transition-transform", item.color)}>
                                                {item.icon}
                                            </div>
                                            <span className="text-xs font-bold text-muted-foreground/80 group-hover:text-foreground">{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ) : results.length > 0 ? (
                        /* Search Results */
                        <motion.div
                            key="results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-1.5"
                        >
                            {results.map((result, idx) => {
                                const cfg = getTypeConfig(result.type, selectedIndex === idx);
                                return (
                                    <button
                                        key={`${result.type}-${result.id}`}
                                        onClick={() => handleResultClick(result)}
                                        onMouseEnter={() => setSelectedIndex(idx)}
                                        className={cn(
                                            "w-full flex items-center gap-4 p-4 rounded-3xl transition-all border text-left group",
                                            selectedIndex === idx
                                                ? "bg-primary border-primary/20 shadow-xl shadow-primary/10"
                                                : "bg-transparent border-transparent hover:bg-secondary/80"
                                        )}
                                    >
                                        <div className={cn(
                                            "shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                                            selectedIndex === idx ? "bg-white/20 text-white" : cn("bg-muted border border-white/5", cfg.textColor)
                                        )}>
                                            {cfg.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={cn("text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border", cfg.badgeClass)}>
                                                    {cfg.label}
                                                </span>
                                                <span className={cn("text-[10px] font-bold opacity-60 uppercase tracking-wider", selectedIndex === idx ? "text-white" : "text-muted-foreground")}>
                                                    {result.topic}
                                                </span>
                                            </div>
                                            <h4 className={cn("text-base font-bold truncate transition-colors", selectedIndex === idx ? "text-white" : "text-foreground")}>
                                                {result.title}
                                            </h4>
                                            {result.snippet && (
                                                <p className={cn("text-xs font-medium opacity-60 truncate", selectedIndex === idx ? "text-white" : "text-muted-foreground")}>
                                                    {result.snippet}
                                                </p>
                                            )}
                                        </div>
                                        {selectedIndex === idx ? (
                                            <CornerDownLeft className="w-5 h-5 text-white/50" />
                                        ) : (
                                            <MoveRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-40 transition-all -translate-x-2 group-hover:translate-x-0" />
                                        )}
                                    </button>
                                );
                            })}
                        </motion.div>
                    ) : !isLoading && (
                        /* No Results State */
                        <motion.div
                            key="no-results"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-16 text-center space-y-4"
                        >
                            <div className="w-20 h-20 rounded-3xl bg-secondary border border-border flex items-center justify-center mx-auto mb-6">
                                <Search className="w-10 h-10 text-muted-foreground/20" />
                            </div>
                            <h3 className="text-xl font-bold">No results for "{query}"</h3>
                            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                                We couldn't find anything matching your search. Try adjusting your keywords.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer / Keyboard Shortcuts */}
            <div className="p-4 px-8 border-t border-border bg-background/50 flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1.5 group">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded-md border border-white/10 text-[10px] font-bold text-muted-foreground">↑↓</kbd>
                        <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Navigate</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded-md border border-white/10 text-[10px] font-bold text-muted-foreground">↵</kbd>
                        <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Select</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded-md border border-white/10 text-[10px] font-bold text-muted-foreground">ESC</kbd>
                        <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Close</span>
                    </div>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest italic">Ready to Prep-In</span>
                </div>
            </div>
        </motion.div>
    );
}
