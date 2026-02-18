'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { 
    Search, BookOpen, Code, FileQuestion, X, Command, 
    CornerDownLeft, ArrowRight, Loader2, TrendingUp, Clock 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SearchResult {
    id: string;
    title: string;
    type: "study" | "practice" | "code";
    topic: string;
    url: string;
    snippet?: string;
    difficulty?: string;
}

interface GlobalSearchProps {
    onClose?: () => void;
    variant?: "modal" | "embedded";
}

const DEBOUNCE_DELAY = 300;
const MAX_RESULTS = 10;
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
            ].slice(0, 6);
            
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
                        snippet: `${q.difficulty} • ${q.type === "theory" ? "Theory Question" : "Coding Challenge"}`,
                        difficulty: q.difficulty
                    });
                });
                
                setSearchIndex(index);
            } catch (err) {
                console.error("Failed to build search index:", err);
            } finally {
                setIsLoading(false);
            }
        };
        
        buildIndex();
        inputRef.current?.focus();
    }, []);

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
            
            // Advanced search with scoring
            const scored = searchIndex.map((item) => {
                let score = 0;
                const titleLower = item.title.toLowerCase();
                const topicLower = item.topic.toLowerCase();
                const snippetLower = item.snippet?.toLowerCase() || '';

                // Title exact match (highest priority)
                if (titleLower === searchQuery) score += 100;
                // Title starts with query
                else if (titleLower.startsWith(searchQuery)) score += 75;
                // Title contains query
                else if (titleLower.includes(searchQuery)) score += 50;
                
                // Topic match
                if (topicLower === searchQuery) score += 60;
                else if (topicLower.includes(searchQuery)) score += 30;
                
                // Snippet match
                if (snippetLower.includes(searchQuery)) score += 20;

                // Boost recent searches
                if (recentSearches.includes(item.title)) score += 10;

                return { ...item, score };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score);

            setResults(scored.slice(0, MAX_RESULTS));
            setSelectedIndex(0);
        }, DEBOUNCE_DELAY);

        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, [query, searchIndex, recentSearches]);

    // Enhanced keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // ESC - Close modal (highest priority)
            if (e.key === "Escape") {
                e.preventDefault();
                e.stopPropagation();
                onClose?.();
                return;
            }
            
            // Arrow navigation
            if (e.key === "ArrowDown") {
                e.preventDefault();
                const newIndex = results.length > 0 ? (selectedIndex + 1) % results.length : 0;
                setSelectedIndex(newIndex);
                scrollToResult(newIndex);
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                const newIndex = results.length > 0 ? (selectedIndex - 1 + results.length) % results.length : 0;
                setSelectedIndex(newIndex);
                scrollToResult(newIndex);
            } 
            // Enter - Select result
            else if (e.key === "Enter" && results[selectedIndex]) {
                e.preventDefault();
                handleResultClick(results[selectedIndex]);
            }
            // CMD+K or CTRL+K - Focus search
            else if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                inputRef.current?.focus();
                inputRef.current?.select();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [results, selectedIndex, onClose]);

    // Handle result click with analytics
    const handleResultClick = useCallback((result: SearchResult) => {
        saveRecentSearch(result.title);
        router.push(result.url);
        onClose?.();
    }, [router, onClose, saveRecentSearch]);

    // Clear search
    const handleClear = useCallback(() => {
        setQuery("");
        setResults([]);
        setSelectedIndex(0);
        inputRef.current?.focus();
    }, []);

    // Quick search tag selection
    const handleQuickSearch = useCallback((searchTerm: string) => {
        setQuery(searchTerm);
        inputRef.current?.focus();
    }, []);

    // Scroll to selected result
    const scrollToResult = useCallback((index: number) => {
        const element = resultRefs.current[index];
        if (element && resultsContainerRef.current) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'nearest'
            });
        }
    }, []);

    // Type-based styling helpers
    const getTypeStyles = useCallback((type: string, isSelected: boolean) => {
        if (isSelected) {
            return "bg-white/20 text-white border-white/30";
        }

        const styles = {
            study: "bg-primary/10 text-primary border-primary/20",
            practice: "bg-accent/10 text-accent-foreground border-accent/20",
            code: "bg-secondary/10 text-secondary-foreground border-secondary/20",
        };

        return styles[type as keyof typeof styles] || "bg-muted text-muted-foreground border-border";
    }, []);

    const getTypeIcon = useCallback((type: string) => {
        const icons = {
            study: <BookOpen className="w-4 h-4" />,
            practice: <FileQuestion className="w-4 h-4" />,
            code: <Code className="w-4 h-4" />,
        };

        return icons[type as keyof typeof icons] || <Search className="w-4 h-4" />;
    }, []);

    // Variant detection
    const isModal = variant === "modal";

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={cn(
                "w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border transition-colors duration-200",
                isModal 
                    ? "bg-background border-border" 
                    : "bg-card/80 border-border backdrop-blur-2xl"
            )}
            role="dialog"
            aria-label="Global search"
        >
            {/* Search Input Header */}
            <div className={cn(
                "relative p-6 border-b transition-colors duration-200",
                isModal 
                    ? "bg-muted/30 border-border" 
                    : "bg-background border-border"
            )}>
                <div className="relative">
                    <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-primary pointer-events-none" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search questions, topics, or study materials..."
                        className={cn(
                            "w-full pl-9 pr-24 py-3 bg-transparent text-lg font-semibold text-foreground",
                            "placeholder:text-muted-foreground/60 focus:outline-none transition-colors"
                        )}
                        autoComplete="off"
                        aria-label="Search input"
                        aria-autocomplete="list"
                        aria-controls="search-results"
                        aria-expanded={results.length > 0}
                    />
                    
                    {/* Right side controls */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        {isLoading && (
                            <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
                        )}
                        
                        {query ? (
                            <motion.button
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                onClick={handleClear}
                                className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                                aria-label="Clear search"
                            >
                                <X className="w-4 h-4 text-muted-foreground" />
                            </motion.button>
                        ) : (
                            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 bg-muted border border-border rounded-md text-xs font-bold text-muted-foreground">
                                <Command className="w-3 h-3" />
                                <span>K</span>
                            </kbd>
                        )}
                    </div>
                </div>
                
                {/* Search stats */}
                {query.length >= MIN_QUERY_LENGTH && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 text-xs font-medium text-muted-foreground"
                    >
                        {results.length > 0 
                            ? `Found ${results.length} result${results.length === 1 ? '' : 's'}`
                            : 'No results found'
                        }
                    </motion.div>
                )}
            </div>

            {/* Results Container */}
            <div 
                ref={resultsContainerRef}
                id="search-results"
                className={cn(
                    "max-h-120 overflow-y-auto p-3 custom-scrollbar transition-colors duration-200",
                    isModal ? "bg-background" : "bg-card/30"
                )}
                role="listbox"
            >
                <AnimatePresence mode="wait">
                    {/* Loading State */}
                    {isLoading && query.length < MIN_QUERY_LENGTH && (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center justify-center py-16"
                        >
                            <div className="text-center space-y-3">
                                <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
                                <p className="text-sm font-medium text-muted-foreground">
                                    Building search index...
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Results List */}
                    {!isLoading && results.length > 0 && (
                        <motion.div
                            key="results-list"
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: { 
                                    opacity: 1, 
                                    transition: { staggerChildren: 0.03 } 
                                }
                            }}
                            className="space-y-2"
                        >
                            {results.map((result, idx) => (
                                <motion.div
                                    key={`${result.type}-${result.id}`}
                                    ref={(el) => { resultRefs.current[idx] = el; }}
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    onClick={() => handleResultClick(result)}
                                    onMouseEnter={() => setSelectedIndex(idx)}
                                    className={cn(
                                        "group relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer",
                                        "transition-all duration-200 border",
                                        selectedIndex === idx
                                            ? "bg-primary shadow-lg shadow-primary/20 scale-[1.02] border-primary/50 text-primary-foreground"
                                            : "hover:bg-muted/50 hover:border-border/50 border-transparent hover:scale-[1.01]"
                                    )}
                                    role="option"
                                    aria-selected={selectedIndex === idx}
                                >
                                    {/* Icon */}
                                    <div className={cn(
                                        "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all border",
                                        selectedIndex === idx 
                                            ? "bg-white/20 border-white/30 text-white" 
                                            : "bg-muted border-border text-primary"
                                    )}>
                                        {getTypeIcon(result.type)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        {/* Meta info */}
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className={cn(
                                                "text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                                                getTypeStyles(result.type, selectedIndex === idx)
                                            )}>
                                                {result.type}
                                            </span>
                                            <span className={cn(
                                                "text-xs font-medium truncate",
                                                selectedIndex === idx 
                                                    ? "text-primary-foreground/80" 
                                                    : "text-muted-foreground"
                                            )}>
                                                {result.topic}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h4 className={cn(
                                            "font-semibold text-sm leading-tight line-clamp-2 mb-1",
                                            selectedIndex === idx 
                                                ? "text-primary-foreground" 
                                                : "text-foreground"
                                        )}>
                                            {result.title}
                                        </h4>

                                        {/* Snippet */}
                                        {result.snippet && (
                                            <p className={cn(
                                                "text-xs line-clamp-1",
                                                selectedIndex === idx 
                                                    ? "text-primary-foreground/70" 
                                                    : "text-muted-foreground"
                                            )}>
                                                {result.snippet}
                                            </p>
                                        )}
                                    </div>

                                    {/* Action indicator */}
                                    {selectedIndex === idx ? (
                                        <motion.div
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex items-center gap-2 text-primary-foreground/80"
                                        >
                                            <span className="text-xs font-bold hidden sm:block">Enter</span>
                                            <CornerDownLeft className="w-4 h-4" />
                                        </motion.div>
                                    ) : (
                                        <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {/* No Results */}
                    {!isLoading && query.length >= MIN_QUERY_LENGTH && results.length === 0 && (
                        <motion.div
                            key="no-results"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex flex-col items-center justify-center py-16 px-6 text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mb-4">
                                <Search className="w-8 h-8 text-muted-foreground/50" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-foreground">
                                No results for "{query}"
                            </h3>
                            <p className="text-sm text-muted-foreground max-w-xs mb-4">
                                Try searching for common topics like JavaScript, React, or CSS
                            </p>
                            <button
                                onClick={handleClear}
                                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                            >
                                Clear search
                            </button>
                        </motion.div>
                    )}

                    {/* Empty State - Show suggestions */}
                    {!isLoading && query.length < MIN_QUERY_LENGTH && (
                        <motion.div
                            key="empty-state"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="py-6 px-4"
                        >
                            {/* Recent Searches */}
                            {recentSearches.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                                        <Clock className="w-3.5 h-3.5" />
                                        Recent Searches
                                    </h3>
                                    <div className="space-y-2">
                                        {recentSearches.slice(0, 4).map((search, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleQuickSearch(search)}
                                                className="w-full flex items-center gap-3 p-3 rounded-xl border border-border bg-muted/30 hover:bg-muted/60 hover:border-border/80 transition-all text-left group"
                                            >
                                                <Clock className="w-4 h-4 text-muted-foreground/60 group-hover:text-primary transition-colors" />
                                                <span className="flex-1 text-sm font-medium text-foreground truncate">
                                                    {search}
                                                </span>
                                                <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quick Searches */}
                            <div>
                                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                    Popular Topics
                                </h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {["JavaScript Basics", "React Hooks", "CSS Flexbox", "Next.js Routing", "HTML Forms", "Node.js APIs"].map((tag) => (
                                        <button
                                            key={tag}
                                            onClick={() => handleQuickSearch(tag)}
                                            className="flex items-center gap-2 p-3 rounded-xl border border-border bg-muted/30 hover:bg-primary/10 hover:border-primary/30 transition-all text-left group"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-muted-foreground/40 group-hover:bg-primary transition-colors" />
                                            <span className="text-sm font-medium text-foreground truncate">{tag}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <div className={cn(
                "px-6 py-3 border-t flex items-center justify-between transition-colors duration-200",
                isModal 
                    ? "bg-muted/30 border-border" 
                    : "bg-background/50 border-border"
            )}>
                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                    <span className="hidden sm:flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-muted rounded border border-border text-foreground font-mono text-xs">ESC</kbd>
                        <span>Close</span>
                    </span>
                    <span className="hidden sm:flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-muted rounded border border-border text-foreground font-mono text-xs">↑↓</kbd>
                        <span>Navigate</span>
                    </span>
                    <span className="hidden md:flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-muted rounded border border-border text-foreground font-mono text-xs">↵</kbd>
                        <span>Select</span>
                    </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <span className="hidden sm:block">Powered by</span>
                    <span className="font-bold text-primary">Prep-In</span>
                </div>
            </div>
        </motion.div>
    );
}
