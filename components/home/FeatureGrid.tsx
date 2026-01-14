"use client";

import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Combine,
    Scissors,
    Minimize2,
    Image,
    FileText,
    RotateCw,
    Lock,
    Unlock,
    Download,
    ImagePlus
} from "lucide-react";

const tools = [
    {
        name: "Merge PDF",
        description: "Combine multiple PDFs into one document",
        icon: Combine,
        href: "/tools/merge-pdf",
        color: "from-gold to-gold-dark",
    },
    {
        name: "Split PDF",
        description: "Divide PDF into multiple files by pages or ranges",
        icon: Scissors,
        href: "/tools/split-pdf",
        color: "from-gold to-gold-light",
    },
    {
        name: "Compress PDF",
        description: "Reduce file size while maintaining quality",
        icon: Minimize2,
        href: "/tools/compress-pdf",
        color: "from-taupe to-taupe-light",
    },
    {
        name: "PDF to JPG",
        description: "Convert PDF pages to high-quality JPG images",
        icon: Image,
        href: "/tools/pdf-to-jpg",
        color: "from-gold to-taupe",
    },
    {
        name: "PDF to PNG",
        description: "Export PDF pages as PNG images",
        icon: Download,
        href: "/tools/pdf-to-png",
        color: "from-gold-light to-gold",
    },
    {
        name: "PDF to Text",
        description: "Extract all text content from your PDF",
        icon: FileText,
        href: "/tools/pdf-to-text",
        color: "from-taupe-light to-gold",
    },
    {
        name: "JPG to PDF",
        description: "Convert images to professional PDF documents",
        icon: ImagePlus,
        href: "/tools/jpg-to-pdf",
        color: "from-gold to-taupe-light",
    },
    {
        name: "Rotate PDF",
        description: "Rotate pages to the correct orientation",
        icon: RotateCw,
        href: "/tools/rotate-pdf",
        color: "from-gold-dark to-gold",
    },
    {
        name: "Protect PDF",
        description: "Add password protection to your PDF",
        icon: Lock,
        href: "/tools/protect-pdf",
        color: "from-taupe to-gold-dark",
    },
    {
        name: "Unlock PDF",
        description: "Remove password protection from PDF files",
        icon: Unlock,
        href: "/tools/unlock-pdf",
        color: "from-gold-light to-taupe",
    },
];

export default function FeatureGrid() {
    return (
        <section className="py-20 bg-cream dark:bg-navy-midnight">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Premium PDF Tools
                    </h2>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Everything you need to work with PDFs, all in one place
                    </p>
                </motion.div>

                {/* Tools Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool, index) => (
                        <motion.div
                            key={tool.href}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={tool.href}>
                                <Card className="group hover:scale-105 hover:border-accent hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden">
                                    <CardContent className="p-6">
                                        {/* Icon with Gradient Background */}
                                        <div className="relative mb-4">
                                            <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center group-hover:animate-float`}>
                                                <tool.icon className="h-7 w-7 text-white" />
                                            </div>
                                            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 blur-xl transition-all duration-300" />
                                        </div>

                                        {/* Tool Name */}
                                        <h3 className="text-xl font-playfair font-semibold text-navy dark:text-cream mb-2 group-hover:text-accent transition-colors">
                                            {tool.name}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-sm text-taupe dark:text-taupe-light opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all duration-300">
                                            {tool.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
