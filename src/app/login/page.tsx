"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, Terminal } from "lucide-react";

export default function LoginPage() {
    const { user, login, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user && !isLoading) {
            router.push("/");
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 animate-in fade-in duration-500">
            <div className="w-full max-w-md bg-card border border-border shadow-2xl rounded-3xl p-8 space-y-8">

                {/* Logo / Header */}
                <div className="text-center space-y-2">
                    <div className="mx-auto w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 mb-6">
                        <Terminal className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-foreground tracking-tight">Welcome Back</h1>
                    <p className="text-muted-foreground">
                        Sign in to continue your preparation journey.
                    </p>
                </div>

                {/* Action */}
                <div className="space-y-4">
                    <button
                        onClick={login}
                        disabled={isLoading}
                        className="w-full py-4 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 hover:shadow-primary/25 transition-all active:scale-95 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            "Sign In with Demo Account"
                        )}
                    </button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">Or continue as guest</span>
                        </div>
                    </div>

                    <button className="w-full py-3 px-6 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-colors">
                        Explore Features first
                    </button>
                </div>
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground">
                © 2026 Prep-In. Designed for Senior Developers.
            </p>
        </div>
    );
}
