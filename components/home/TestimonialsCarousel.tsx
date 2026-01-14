"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Marketing Director",
        content: "This PDF toolkit has become an essential part of my workflow. The client-side processing means I never have to worry about document security.",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Freelance Designer",
        content: "Absolutely stunning interface and incredibly fast processing. The merge and compress tools save me hours every week.",
        rating: 5,
    },
    {
        name: "Emma Williams",
        role: "Legal Assistant",
        content: "Finally, a PDF tool that respects privacy. The fact that everything is processed locally gives me peace of mind when handling sensitive documents.",
        rating: 5,
    },
    {
        name: "David Rodriguez",
        role: "Business Owner",
        content: "The premium quality matches paid services, but it's completely free. The old money aesthetic is chef's kiss.",
        rating: 5,
    },
    {
        name: "Lisa Anderson",
        role: "Academic Researcher",
        content: "Converting hundreds of PDFs to images for my research has never been easier. Batch processing works flawlessly.",
        rating: 5,
    },
];

export default function TestimonialsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const previous = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-20 bg-navy-gradient dark:bg-navy-midnight">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-playfair font-bold text-cream mb-4">
                        What Our Users Say
                    </h2>
                    <p className="text-taupe-light max-w-2xl mx-auto">
                        Trusted by professionals worldwide
                    </p>
                </motion.div>

                {/* Carousel */}
                <div className="max-w-4xl mx-auto relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white/10 backdrop-blur-lg border border-accent/30 rounded-2xl p-8 md:p-12"
                        >
                            {/* Quote Icon */}
                            <Quote className="h-12 w-12 text-accent mb-6" />

                            {/* Content */}
                            <p className="text-lg md:text-xl text-cream mb-6 leading-relaxed">
                                "{testimonials[currentIndex].content}"
                            </p>

                            {/* Rating */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 fill-gold"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Author */}
                            <div>
                                <p className="text-accent font-semibold">
                                    {testimonials[currentIndex].name}
                                </p>
                                <p className="text-taupe-light text-sm">
                                    {testimonials[currentIndex].role}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex justify-center gap-4 mt-8">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={previous}
                            className="bg-transparent border-accent text-accent hover:bg-accent hover:text-navy"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>

                        {/* Dots */}
                        <div className="flex items-center gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                            ? "bg-accent w-8"
                                            : "bg-accent/30 hover:bg-accent/50"
                                        }`}
                                />
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={next}
                            className="bg-transparent border-accent text-accent hover:bg-accent hover:text-navy"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
