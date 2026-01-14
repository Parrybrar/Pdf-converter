import Link from "next/link";
import { FileText, Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-accent/20 bg-navy dark:bg-navy-midnight text-cream mt-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <FileText className="h-8 w-8 text-accent" />
                            <span className="text-xl font-playfair font-bold">
                                PDF<span className="text-accent">Toolkit</span>
                            </span>
                        </div>
                        <p className="text-sm text-taupe-light">
                            Transform your PDFs effortlessly with our premium toolkit.
                            Privacy-first, client-side processing.
                        </p>
                    </div>

                    {/* Tools */}
                    <div>
                        <h3 className="font-playfair font-semibold text-accent mb-4">Tools</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/tools/merge-pdf" className="text-taupe-light hover:text-accent transition-colors">
                                    Merge PDF
                                </Link>
                            </li>
                            <li>
                                <Link href="/tools/split-pdf" className="text-taupe-light hover:text-accent transition-colors">
                                    Split PDF
                                </Link>
                            </li>
                            <li>
                                <Link href="/tools/compress-pdf" className="text-taupe-light hover:text-accent transition-colors">
                                    Compress PDF
                                </Link>
                            </li>
                            <li>
                                <Link href="/tools/pdf-to-jpg" className="text-taupe-light hover:text-accent transition-colors">
                                    PDF to JPG
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-playfair font-semibold text-accent mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/about" className="text-taupe-light hover:text-accent transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-taupe-light hover:text-accent transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-taupe-light hover:text-accent transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-taupe-light hover:text-accent transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="font-playfair font-semibold text-accent mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-taupe-light hover:text-accent transition-colors"
                            >
                                <Github className="h-5 w-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-taupe-light hover:text-accent transition-colors"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-taupe-light hover:text-accent transition-colors"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a
                                href="mailto:contact@pdftoolkit.com"
                                className="text-taupe-light hover:text-accent transition-colors"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                        <p className="text-xs text-taupe-light mt-6">
                            Made with care for your documents
                        </p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-accent/20 text-center text-sm text-taupe-light">
                    <p>&copy; {currentYear} PDFToolkit. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
