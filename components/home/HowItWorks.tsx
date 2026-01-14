"use client";

import { motion } from "framer-motion";
import { Upload, Settings, Wand2, Download } from "lucide-react";

const steps = [
    {
        number: 1,
        title: "Upload Files",
        description: "Drag and drop or click to select your PDF files",
        icon: Upload,
    },
    {
        number: 2,
        title: "Choose Tool",
        description: "Select from our suite of professional PDF tools",
        icon: Settings,
    },
    {
        number: 3,
        title: "Process",
        description: "Let our client-side engine work its magic",
        icon: Wand2,
    },
    {
        number: 4,
        title: "Download",
        description: "Get your processed files instantly",
        icon: Download,
    },
];

export default function HowItWorks() {
    return (
        <section className="py-20 bg-white dark:bg-cream-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        How It Works
                    </h2>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Four simple steps to transform your PDFs
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative text-center"
                        >
                            {/* Connecting Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold to-taupe" />
                            )}

                            {/* Step Number Badge */}
                            <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                                <div className="absolute inset-0 bg-accent-gradient rounded-full animate-gold-glow" />
                                <div className="relative w-20 h-20 bg-white dark:bg-cream-dark rounded-full flex items-center justify-center border-4 border-accent">
                                    <span className="text-2xl font-playfair font-bold text-accent">
                                        {step.number}
                                    </span>
                                </div>
                            </div>

                            {/* Icon */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                className="mb-4 flex justify-center"
                            >
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                                    <step.icon className="h-6 w-6 text-accent" />
                                </div>
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-xl font-playfair font-semibold text-navy dark:text-cream mb-2">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-taupe dark:text-taupe-light">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
