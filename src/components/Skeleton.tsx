// Loading skeleton components for better UX

export function CardSkeleton() {
    return (
        <div className="bg-card border border-border rounded-xl p-6 animate-pulse">
            <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-secondary rounded-xl"></div>
                <div className="text-right space-y-2">
                    <div className="w-16 h-3 bg-secondary rounded"></div>
                    <div className="w-12 h-6 bg-secondary rounded"></div>
                </div>
            </div>
            <div className="space-y-3">
                <div className="w-24 h-5 bg-secondary rounded"></div>
                <div className="w-full h-4 bg-secondary rounded"></div>
                <div className="w-3/4 h-4 bg-secondary rounded"></div>
            </div>
        </div>
    );
}

export function QuestionCardSkeleton() {
    return (
        <div className="bg-card border border-border rounded-xl p-5 animate-pulse flex gap-4">
            <div className="mt-1">
                <div className="w-5 h-5 bg-secondary rounded"></div>
            </div>
            <div className="flex-1 space-y-3">
                <div className="w-1/4 h-4 bg-secondary rounded"></div>
                <div className="w-full h-4 bg-secondary rounded"></div>
                <div className="w-3/4 h-4 bg-secondary rounded"></div>
            </div>
        </div>
    );
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <QuestionCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function PageSkeleton() {
    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header skeleton */}
                <div className="space-y-3 animate-pulse">
                    <div className="w-48 h-8 bg-secondary rounded"></div>
                    <div className="w-64 h-4 bg-secondary rounded"></div>
                </div>

                {/* Content skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                </div>
            </div>
        </div>
    );
}

export function StatCardSkeleton() {
    return (
        <div className="bg-card border border-border rounded-xl p-4 animate-pulse">
            <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 bg-secondary rounded"></div>
                <div className="w-24 h-3 bg-secondary rounded"></div>
            </div>
            <div className="w-16 h-8 bg-secondary rounded"></div>
        </div>
    );
}

export function CodeEditorSkeleton() {
    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden animate-pulse">
            <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-muted" />
                    <div className="w-3 h-3 rounded-full bg-muted" />
                    <div className="w-3 h-3 rounded-full bg-muted" />
                </div>
                <div className="w-20 h-3 bg-muted rounded"></div>
            </div>
            <div className="p-4 space-y-3 h-96">
                <div className="w-1/3 h-4 bg-secondary rounded"></div>
                <div className="w-1/2 h-4 bg-secondary rounded ml-4"></div>
                <div className="w-2/3 h-4 bg-secondary rounded ml-8"></div>
                <div className="w-1/2 h-4 bg-secondary rounded ml-4"></div>
                <div className="w-1/3 h-4 bg-secondary rounded"></div>
            </div>
        </div>
    );
}

export function ProgressBarSkeleton() {
    return (
        <div className="space-y-2 animate-pulse">
            <div className="flex items-center justify-between">
                <div className="w-24 h-4 bg-secondary rounded"></div>
                <div className="w-10 h-4 bg-secondary rounded"></div>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full"></div>
        </div>
    );
}
