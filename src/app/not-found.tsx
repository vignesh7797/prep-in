"use client";

import { useRouter } from "next/navigation";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                {/* 404 Animation */}
                <div className="relative">
                    <h1 className="text-9xl font-black text-primary/10">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl animate-bounce">🔍</div>
                    </div>
                </div>

                {/* Message */}
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold">Page Not Found</h2>
                    <p className="text-muted-foreground text-lg">
                        Oops! The page you're looking for doesn't exist or has been moved.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-secondary hover:bg-secondary/80 rounded-xl font-semibold transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go Back
                    </button>
                    <button
                        onClick={() => router.push("/")}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold transition-colors"
                    >
                        <Home className="w-4 h-4" />
                        Home Page
                    </button>
                </div>

                {/* Suggestions */}
                <div className="pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4">Popular Pages:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                        <button
                            onClick={() => router.push("/practice")}
                            className="px-4 py-2 bg-card border border-border hover:border-primary/50 rounded-lg text-sm transition-colors"
                        >
                            Practice
                        </button>
                        <button
                            onClick={() => router.push("/study")}
                            className="px-4 py-2 bg-card border border-border hover:border-primary/50 rounded-lg text-sm transition-colors"
                        >
                            Study
                        </button>
                        <button
                            onClick={() => router.push("/mock")}
                            className="px-4 py-2 bg-card border border-border hover:border-primary/50 rounded-lg text-sm transition-colors"
                        >
                            Mock Interview
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
