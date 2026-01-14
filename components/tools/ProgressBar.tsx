"use client";

import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";

interface ProgressBarProps {
    progress: number;
    status: "idle" | "processing" | "complete" | "error";
    message?: string;
}

export default function ProgressBar({ progress, status, message }: ProgressBarProps) {
    if (status === "idle") {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20"
        >
            {/* Status Icon & Text */}
            <div className="flex items-center gap-3 mb-4">
                {status === "processing" && (
                    <Loader2 className="h-5 w-5 text-accent animate-spin" />
                )}
                {status === "complete" && (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
                {status === "error" && (
                    <div className="h-5 w-5 rounded-full bg-red-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">!</span>
                    </div>
                )}

                <div className="flex-1">
                    <p className="text-sm font-medium text-navy dark:text-cream">
                        {status === "processing" && (message || "Processing...")}
                        {status === "complete" && "Complete!"}
                        {status === "error" && "Error occurred"}
                    </p>
                </div>

                <span className="text-2xl font-bold text-accent">
                    {Math.round(progress)}%
                </span>
            </div>

            {/* Progress Bar */}
            <Progress value={progress} className="h-2" />
        </motion.div>
    );
}
