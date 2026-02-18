"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
    ArrowLeft,
    Moon,
    Sun,
    Bell,
    Target,
    Trash2,
    Download,
    Upload,
    Shield,
    Mail,
    User,
    Palette,
    Zap
} from "lucide-react";

export default function SettingsPage() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");
    const [dailyGoal, setDailyGoal] = useState(5);
    const [notifications, setNotifications] = useState({
        dailyReminder: true,
        streakReminder: true,
        achievements: true,
        weeklyReport: false,
    });

    useEffect(() => {
        // Load settings from localStorage
        const savedTheme = localStorage.getItem("theme") as "light" | "dark" | "system" || "dark";
        const savedGoal = parseInt(localStorage.getItem("dailyGoal") || "5");
        const savedNotifications = JSON.parse(localStorage.getItem("notifications") || "{}");

        setTheme(savedTheme);
        setDailyGoal(savedGoal);
        setNotifications({ ...notifications, ...savedNotifications });
    }, []);

    const handleThemeChange = (newTheme: "light" | "dark" | "system") => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        
        if (newTheme === "system") {
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            document.documentElement.classList.toggle("dark", prefersDark);
        } else {
            document.documentElement.classList.toggle("dark", newTheme === "dark");
        }
    };

    const handleDailyGoalChange = (goal: number) => {
        setDailyGoal(goal);
        localStorage.setItem("dailyGoal", goal.toString());
    };

    const handleNotificationToggle = (key: keyof typeof notifications) => {
        const updated = { ...notifications, [key]: !notifications[key] };
        setNotifications(updated);
        localStorage.setItem("notifications", JSON.stringify(updated));
    };

    const handleExportData = () => {
        const data = {
            user,
            progress: localStorage.getItem("prep_in_user"),
            bookmarks: localStorage.getItem("study_bookmarks"),
            studyProgress: localStorage.getItem("study_progress"),
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `prep-in-data-${new Date().toISOString()}.json`;
        a.click();
    };

    const handleClearData = () => {
        if (confirm("Are you sure? This will delete all your progress.")) {
            localStorage.clear();
            window.location.href = "/login";
        }
    };

    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4">
                <div className="max-w-4xl mx-auto flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold">Settings</h1>
                        <p className="text-sm text-muted-foreground">Customize your experience</p>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto p-6 space-y-8">
                {/* Account Section */}
                <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" />
                        Account
                    </h2>
                    <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">{user?.name || "Guest User"}</p>
                                <p className="text-sm text-muted-foreground">{user?.email || "Not signed in"}</p>
                            </div>
                            <button className="text-sm text-primary hover:underline">
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </section>

                {/* Appearance */}
                <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Palette className="w-5 h-5 text-primary" />
                        Appearance
                    </h2>
                    <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                        <div>
                            <label className="block font-semibold mb-3">Theme</label>
                            <div className="grid grid-cols-3 gap-3">
                                <button
                                    onClick={() => handleThemeChange("light")}
                                    className={`p-4 rounded-xl border-2 transition-all ${
                                        theme === "light"
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/50"
                                    }`}
                                >
                                    <Sun className="w-6 h-6 mx-auto mb-2" />
                                    <span className="text-sm font-semibold">Light</span>
                                </button>
                                <button
                                    onClick={() => handleThemeChange("dark")}
                                    className={`p-4 rounded-xl border-2 transition-all ${
                                        theme === "dark"
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/50"
                                    }`}
                                >
                                    <Moon className="w-6 h-6 mx-auto mb-2" />
                                    <span className="text-sm font-semibold">Dark</span>
                                </button>
                                <button
                                    onClick={() => handleThemeChange("system")}
                                    className={`p-4 rounded-xl border-2 transition-all ${
                                        theme === "system"
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/50"
                                    }`}
                                >
                                    <Zap className="w-6 h-6 mx-auto mb-2" />
                                    <span className="text-sm font-semibold">System</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Goals */}
                <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Target className="w-5 h-5 text-primary" />
                        Daily Goal
                    </h2>
                    <div className="bg-card border border-border rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="font-semibold">Questions per day</p>
                                <p className="text-sm text-muted-foreground">Set your daily target</p>
                            </div>
                            <span className="text-2xl font-bold text-primary">{dailyGoal}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            value={dailyGoal}
                            onChange={(e) => handleDailyGoalChange(parseInt(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                            <span>1 question</span>
                            <span>20 questions</span>
                        </div>
                    </div>
                </section>

                {/* Notifications */}
                <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-primary" />
                        Notifications
                    </h2>
                    <div className="bg-card border border-border rounded-xl divide-y divide-border">
                        {Object.entries(notifications).map(([key, value]) => (
                            <div key={key} className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="font-semibold capitalize">
                                        {key.replace(/([A-Z])/g, " $1").trim()}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {key === "dailyReminder" && "Remind me to practice daily"}
                                        {key === "streakReminder" && "Alert when streak is at risk"}
                                        {key === "achievements" && "Notify on new achievements"}
                                        {key === "weeklyReport" && "Send weekly progress summary"}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleNotificationToggle(key as keyof typeof notifications)}
                                    className={`relative w-12 h-6 rounded-full transition-colors ${
                                        value ? "bg-primary" : "bg-secondary"
                                    }`}
                                >
                                    <span
                                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                                            value ? "translate-x-6" : ""
                                        }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Data & Privacy */}
                <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" />
                        Data & Privacy
                    </h2>
                    <div className="bg-card border border-border rounded-xl divide-y divide-border">
                        <button
                            onClick={handleExportData}
                            className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                        >
                            <div className="flex items-center gap-3 text-left">
                                <Download className="w-5 h-5 text-blue-500" />
                                <div>
                                    <p className="font-semibold">Export Data</p>
                                    <p className="text-sm text-muted-foreground">Download all your progress</p>
                                </div>
                            </div>
                        </button>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center gap-3 text-left">
                                <Upload className="w-5 h-5 text-green-500" />
                                <div>
                                    <p className="font-semibold">Import Data</p>
                                    <p className="text-sm text-muted-foreground">Restore from backup</p>
                                </div>
                            </div>
                        </button>
                        <button
                            onClick={handleClearData}
                            className="w-full p-4 flex items-center justify-between hover:bg-red-500/10 transition-colors"
                        >
                            <div className="flex items-center gap-3 text-left">
                                <Trash2 className="w-5 h-5 text-red-500" />
                                <div>
                                    <p className="font-semibold text-red-500">Clear All Data</p>
                                    <p className="text-sm text-muted-foreground">Delete all progress (irreversible)</p>
                                </div>
                            </div>
                        </button>
                    </div>
                </section>

                {/* Sign Out */}
                <section>
                    <button
                        onClick={logout}
                        className="w-full bg-destructive/10 text-destructive hover:bg-destructive/20 px-6 py-4 rounded-xl font-semibold transition-colors"
                    >
                        Sign Out
                    </button>
                </section>

                {/* Footer */}
                <div className="text-center text-sm text-muted-foreground pt-8">
                    <p>Prep-In v1.0.0</p>
                    <p className="mt-2">
                        <a href="#" className="hover:text-primary">Privacy Policy</a>
                        {" • "}
                        <a href="#" className="hover:text-primary">Terms of Service</a>
                    </p>
                </div>
            </main>
        </div>
    );
}
