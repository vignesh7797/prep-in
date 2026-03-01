'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from "framer-motion";
import GlobalSearch from "@/components/GlobalSearch";

interface SearchContextType {
    isOpen: boolean;
    openSearch: () => void;
    closeSearch: () => void;
    toggleSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    const openSearch = useCallback(() => setIsOpen(true), []);
    const closeSearch = useCallback(() => setIsOpen(false), []);
    const toggleSearch = useCallback(() => setIsOpen(prev => !prev), []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                toggleSearch();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggleSearch]);

    return (
        <SearchContext.Provider value={{ isOpen, openSearch, closeSearch, toggleSearch }}>
            {children}
            <SearchModal />
        </SearchContext.Provider>
    );
}

function SearchModal() {
    const { isOpen, closeSearch } = useSearch();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-100 flex items-start justify-center pt-[10vh] px-4 md:px-0">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeSearch}
                        className="absolute inset-0 bg-background/80 backdrop-blur-md"
                    />
                    <div className="relative z-10 w-full max-w-2xl">
                        <GlobalSearch variant="modal" onClose={closeSearch} />
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
}

export function useSearch() {
    const context = useContext(SearchContext);
    if (context === undefined) {
        throw new Error('useSearch must be used within a SearchProvider');
    }
    return context;
}
