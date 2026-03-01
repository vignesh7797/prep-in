"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Home, Target, BookOpen, Clock, LogOut, Terminal, Settings, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSearch } from "@/context/SearchContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const { openSearch } = useSearch();
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!user && pathname === "/login") return null;

    const links = [
        { href: "/", label: "Home", icon: Home },
        { href: "/practice", label: "Practice", icon: Target },
        { href: "/study", label: "Study", icon: BookOpen },
        { href: "/mock", label: "Mock", icon: Clock },
    ];

    const secondaryLinks = [
        { href: "/settings", label: "Settings", icon: Settings },
    ];

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 glass border-r border-white/5 p-6 z-20">
                <div className="flex items-center gap-3 mb-12 px-2">
                    <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <Terminal className="w-6 h-6" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter text-primary">Prep-In</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {/* Search Trigger */}
                    <button
                        onClick={openSearch}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all font-bold tracking-tight group mb-4 border border-white/5 bg-white/5"
                    >
                        <Search className="w-5 h-5 transition-transform group-hover:scale-110" />
                        <span>Search</span>
                        <kbd className="ml-auto text-[10px] font-black opacity-20 group-hover:opacity-40 transition-opacity">⌘K</kbd>
                    </button>

                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "relative flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold tracking-tight group",
                                    isActive
                                        ? "text-white"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 premium-gradient rounded-2xl -z-10 shadow-lg shadow-primary/20"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive && "text-white")} />
                                <span className={isActive ? "text-white" : ""}>{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {user && (
                    <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
                        {secondaryLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-semibold tracking-tight group",
                                        isActive
                                            ? "text-primary bg-primary/10"
                                            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    {link.label}
                                </Link>
                            );
                        })}
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-destructive hover:bg-destructive/10 w-full transition-all font-semibold tracking-tight"
                        >
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>
                )}
            </aside>

            {/* Mobile Bottom Bar */}
            <AnimatePresence>
                <motion.nav
                    initial={{ y: 0 }}
                    animate={{ y: isVisible ? 0 : 100 }}
                    transition={{ duration: 0.3 }}
                    className="lg:hidden fixed bottom-6 left-6 right-6 glass p-2 rounded-4xl border-white/10 z-50 shadow-2xl"
                >
                    <div className="flex items-center justify-around">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "relative flex flex-col items-center gap-1 p-4 rounded-2xl transition-all",
                                        isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="mobile-active"
                                            className="absolute inset-0 premium-gradient rounded-2xl -z-10 shadow-lg shadow-primary/20"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <Icon className={cn("w-6 h-6 transition-transform", isActive && "scale-110")} />
                                    <span className={cn("text-[10px] font-black uppercase tracking-widest", isActive && "text-white")}>{link.label}</span>
                                </Link>
                            )
                        })}
                        {/* Mobile Search Trigger */}
                        <button
                            onClick={openSearch}
                            className="relative flex flex-col items-center gap-1 p-4 rounded-2xl transition-all text-muted-foreground hover:text-foreground"
                        >
                            <Search className="w-6 h-6 transition-transform hover:scale-110" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Search</span>
                        </button>
                    </div>
                </motion.nav>
            </AnimatePresence>
        </>
    );
}
