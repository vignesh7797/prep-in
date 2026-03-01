'use client';

import { Search, Command } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SearchTriggerProps {
    onClick: () => void;
    className?: string;
}

export default function SearchTrigger({ onClick, className }: SearchTriggerProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={onClick}
            className={cn(
                "group relative w-full max-w-2xl flex items-center gap-4 p-4 px-6 rounded-3xl",
                "bg-white/3 border border-white/10 backdrop-blur-xl transition-all duration-300",
                "hover:bg-white/6 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5",
                className
            )}
        >
            <div className="shrink-0 w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center transition-transform group-hover:scale-110">
                <Search className="w-5 h-5 text-primary" />
            </div>

            <span className="flex-1 text-left text-lg font-bold text-muted-foreground/40 group-hover:text-muted-foreground/60 transition-colors">
                What do you want to learn today?
            </span>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl">
                <Command className="w-3.5 h-3.5 text-muted-foreground/40" />
                <span className="text-xs font-black text-muted-foreground/40 tracking-widest uppercase">K</span>
            </div>

            {/* Ambient Glow */}
            <div className="absolute inset-0 rounded-3xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-2xl -z-10 transition-opacity" />
        </motion.button>
    );
}
