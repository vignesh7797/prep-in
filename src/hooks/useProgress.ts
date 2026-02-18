"use client";

import { useAuth } from "@/context/AuthContext";
import { UserProfile, QUESTIONS, Category } from "@/data/mockData";
import { useState, useEffect } from "react";

export function useProgress() {
    const { user, updateUser } = useAuth();
    const [stats, setStats] = useState<Record<Category, number> | null>(null);

    useEffect(() => {
        if (user) {
            setStats(user.progress);
        }
    }, [user]);

    const markAsSolved = (questionId: string, category: Category) => {
        if (!user) return;

        // Check if already solved to avoid double counting
        const currentProgress = user.progress[category] || 0;
        const newProgress = Math.min(currentProgress + 5, 100); // Increment 5% per question

        const updatedUser: UserProfile = {
            ...user,
            totalSolved: user.totalSolved + 1,
            progress: {
                ...user.progress,
                [category]: newProgress,
            }
        };

        // Update user via AuthContext (no reload needed!)
        updateUser(updatedUser);
        setStats(updatedUser.progress);
    };

    return {
        user,
        stats,
        markAsSolved,
    };
}
