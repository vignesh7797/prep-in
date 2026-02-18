"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, Moon, Sun, User, Terminal, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import GlobalSearch from "./GlobalSearch";

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const { user } = useAuth();
    const [theme, setTheme] = useState<"light" | "dark">("dark");
    const [showSearch, setShowSearch] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Track scroll position
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 200);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Theme toggle
    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        document.documentElement.classList.toggle("dark", newTheme === "dark");
    };

    // Initialize theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") as "light" | "dark" || "dark";
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }, []);

    // Save theme to localStorage
    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    const isHomePage = pathname === "/";
    const showSearchIcon = !isHomePage || isScrolled;

    // Define main navigation pages
    const mainPages = [
        { path: "/", title: "Prep-In", showLogo: true },
        { path: "/practice", title: "Practice" },
        { path: "/study", title: "Study" },
        { path: "/mock", title: "Mock" },
        { path: "/settings", title: "Settings" },
    ];

    // Determine page title and back button logic
    const currentMainPage = mainPages.find(p => p.path === pathname);
    const isMainNavPage = !!currentMainPage;
    const isNestedPage = !isMainNavPage && pathname !== "/login" && pathname !== "/profile";

    // Get dynamic page title for nested pages
    const getNestedPageTitle = () => {
        // Practice topic detail page: /practice/JavaScript/j1
        if (pathname.match(/^\/practice\/[^/]+\/[^/]+$/)) {
            const topic = pathname.split('/')[2];
            return `${decodeURIComponent(topic)} Challenge`;
        }
        // Practice topic list page: /practice/JavaScript
        if (pathname.match(/^\/practice\/[^/]+$/)) {
            const topic = pathname.split('/')[2];
            return `${decodeURIComponent(topic)} Questions`;
        }
        // Study pages
        if (pathname.match(/^\/study\/[^/]+$/)) {
            const topic = pathname.split('/')[2];
            return `${decodeURIComponent(topic)} Study`;
        }
        if (pathname.match(/^\/study\/[^/]+\/[^/]+$/)) {
            const topic = pathname.split('/')[2];
            return `${decodeURIComponent(topic)} Topic`;
        }
        // Mock session
        if (pathname.startsWith("/mock/session")) {
            return "Interview Session";
        }
        // Profile
        if (pathname === "/profile") {
            return "Profile";
        }
        return "Back";
    };

    // Get dynamic page title
    const getPageTitle = () => {
        if (currentMainPage) {
            return currentMainPage.showLogo ? (
                <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    <span className="font-bold text-lg">Prep-In</span>
                </div>
            ) : (
                <span className="font-bold text-lg">{currentMainPage.title}</span>
            );
        }
        return null;
    };

    if (pathname === "/login") return null;

    return (
        <>
            {/* Header Bar */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border lg:left-64">
                <div className="flex items-center justify-between px-4 py-3">
                    {/* Left Section: Dynamic Back Button or App Logo */}
                    <div className="flex items-center gap-3 flex-1">
                        {isNestedPage ? (
                            <>
                                <button
                                    onClick={() => router.back()}
                                    className="p-2 hover:bg-secondary rounded-full transition-colors"
                                    aria-label="Go back"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <span className="font-bold text-base">{getNestedPageTitle()}</span>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Terminal className="w-5 h-5 text-primary" />
                                <span className="font-bold text-lg">Prep-In</span>
                            </div>
                        )}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-3">
                        {/* Search Icon */}
                        {showSearchIcon && (
                            <button
                                onClick={() => setShowSearch(true)}
                                className="p-2 hover:bg-secondary rounded-full transition-colors"
                                aria-label="Search"
                            >
                                <Search className="w-5 h-5" />
                            </button>
                        )}

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 hover:bg-secondary rounded-full transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-5 h-5" />
                            ) : (
                                <Moon className="w-5 h-5" />
                            )}
                        </button>

                        {/* Profile Avatar */}
                        <button
                            onClick={() => router.push("/profile")}
                            className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 hover:bg-primary/20 transition-colors"
                        >
                            {user?.avatar || "S"}
                        </button>
                    </div>
                </div>
            </header>

            {/* Search Modal */}
            <AnimatePresence>
                {showSearch && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-xl z-100 flex items-start justify-center pt-[15vh] px-4"
                        onClick={() => setShowSearch(false)}
                    >
                        <div
                            className="w-full max-w-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <GlobalSearch variant="modal" onClose={() => setShowSearch(false)} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
