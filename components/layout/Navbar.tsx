"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import {
    FileText,
    Menu,
    X,
    Moon,
    Sun,
    ChevronDown,
    Globe
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const tools = {
    convert: [
        { name: "PDF to JPG", href: "/tools/pdf-to-jpg" },
        { name: "PDF to PNG", href: "/tools/pdf-to-png" },
        { name: "PDF to Text", href: "/tools/pdf-to-text" },
        { name: "JPG to PDF", href: "/tools/jpg-to-pdf" },
    ],
    edit: [
        { name: "Merge PDF", href: "/tools/merge-pdf" },
        { name: "Split PDF", href: "/tools/split-pdf" },
        { name: "Rotate PDF", href: "/tools/rotate-pdf" },
        { name: "Compress PDF", href: "/tools/compress-pdf" },
    ],
    security: [
        { name: "Protect PDF", href: "/tools/protect-pdf" },
        { name: "Unlock PDF", href: "/tools/unlock-pdf" },
    ],
};

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-accent/20 bg-white/95 dark:bg-navy/95 backdrop-blur-lg">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="relative">
                            <FileText className="h-8 w-8 text-accent group-hover:animate-float" />
                            <div className="absolute inset-0 bg-accent/20 blur-xl group-hover:bg-accent/40 transition-all" />
                        </div>
                        <span className="text-xl font-playfair font-bold text-navy dark:text-cream">
                            PDF<span className="text-accent">Toolkit</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {/* Tool Dropdowns */}
                        <ToolDropdown
                            title="Convert"
                            tools={tools.convert}
                            isActive={activeDropdown === "convert"}
                            onToggle={() =>
                                setActiveDropdown(activeDropdown === "convert" ? null : "convert")
                            }
                        />
                        <ToolDropdown
                            title="Edit"
                            tools={tools.edit}
                            isActive={activeDropdown === "edit"}
                            onToggle={() =>
                                setActiveDropdown(activeDropdown === "edit" ? null : "edit")
                            }
                        />
                        <ToolDropdown
                            title="Security"
                            tools={tools.security}
                            isActive={activeDropdown === "security"}
                            onToggle={() =>
                                setActiveDropdown(activeDropdown === "security" ? null : "security")
                            }
                        />
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* Language Selector */}
                        <Button variant="ghost" size="sm">
                            <Globe className="h-4 w-4 mr-2" />
                            EN
                            <ChevronDown className="h-3 w-3 ml-1" />
                        </Button>

                        {/* Dark Mode Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            className="rounded-full"
                        >
                            {mounted && (theme === "light" ? (
                                <Moon className="h-5 w-5" />
                            ) : (
                                <Sun className="h-5 w-5" />
                            ))}
                            {!mounted && <div className="h-5 w-5" />}
                        </Button>

                        {/* Auth Buttons */}
                        <Button variant="outline" size="sm">
                            Log In
                        </Button>
                        <Button size="sm">Sign Up</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-navy dark:text-cream"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-accent/20 bg-white dark:bg-navy overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-4">
                            <MobileToolSection title="Convert" tools={tools.convert} />
                            <MobileToolSection title="Edit" tools={tools.edit} />
                            <MobileToolSection title="Security" tools={tools.security} />

                            <div className="pt-4 border-t border-accent/20 space-y-2">
                                <Button variant="outline" className="w-full" size="sm">
                                    Log In
                                </Button>
                                <Button className="w-full" size="sm">Sign Up</Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function ToolDropdown({
    title,
    tools,
    isActive,
    onToggle,
}: {
    title: string;
    tools: Array<{ name: string; href: string }>;
    isActive: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="relative">
            <button
                className="flex items-center space-x-1 text-navy dark:text-cream hover:text-accent dark:hover:text-accent transition-colors font-medium"
                onClick={onToggle}
                onMouseEnter={onToggle}
            >
                <span>{title}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isActive ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-48 rounded-lg border border-accent/20 bg-white dark:bg-cream-dark premium-shadow dark:premium-shadow-dark overflow-hidden"
                        onMouseLeave={onToggle}
                    >
                        {tools.map((tool) => (
                            <Link
                                key={tool.href}
                                href={tool.href}
                                className="block px-4 py-3 text-sm text-navy dark:text-cream hover:bg-accent/10 hover:text-accent transition-colors"
                            >
                                {tool.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function MobileToolSection({
    title,
    tools,
}: {
    title: string;
    tools: Array<{ name: string; href: string }>;
}) {
    return (
        <div>
            <h3 className="font-semibold text-navy dark:text-cream mb-2">{title}</h3>
            <div className="space-y-2">
                {tools.map((tool) => (
                    <Link
                        key={tool.href}
                        href={tool.href}
                        className="block px-3 py-2 text-sm text-taupe dark:text-taupe-light hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
                    >
                        {tool.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}
