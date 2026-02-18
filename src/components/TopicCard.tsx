import React from "react";
import { MoveRight } from "lucide-react";
import { motion } from "framer-motion";

interface TopicCardProps {
    title: string;
    count: number;
    progress?: number;
    icon?: React.ReactNode;
    onClick: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({
    title,
    count,
    progress = 0,
    icon,
    onClick,
}) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
                scale: 1.02,
                translateY: -5,
                transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="group relative glass shadow-xl hover:shadow-primary/20 p-6 rounded-3xl cursor-pointer overflow-hidden"
        >
            {/* Ambient Background Glow (Group Hover) */}
            <div className="absolute -inset-24 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                <div className="p-2 bg-primary/20 backdrop-blur-md rounded-full">
                    <MoveRight className="w-4 h-4 text-primary" />
                </div>
            </div>

            <div className="relative flex flex-col h-full justify-between space-y-5">
                <div className="flex items-start justify-between">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                        {icon || <span className="font-bold text-xl">{title[0]}</span>}
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-xl tracking-tight mb-1">{title}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{count} Professional Questions</p>
                </div>

                {progress > 0 ? (
                    <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            <span>Mastery</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full h-2 bg-secondary/30 rounded-full overflow-hidden backdrop-blur-sm">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full premium-gradient rounded-full"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="pt-2">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-primary bg-primary/10 px-4 py-2 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            Begin Mastery
                            <MoveRight className="w-3 h-3" />
                        </span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
