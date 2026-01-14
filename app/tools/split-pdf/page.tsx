"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { Scissors } from "lucide-react";
import { splitPdf, type SplitOptions } from "@/lib/pdf/split";

export default function SplitPdfPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);
    const [splitMode, setSplitMode] = useState<"all" | "range">("all");
    const [rangeInput, setRangeInput] = useState("");

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleRemove = () => {
        setFiles([]);
    };

    const handleSplit = async () => {
        if (files.length === 0) {
            alert("Please select a PDF file");
            return;
        }

        if (splitMode === "range" && !rangeInput.trim()) {
            alert("Please enter page ranges (e.g., 1-3,5,7-9)");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const file = files[0];
            const options: SplitOptions = {
                mode: splitMode,
                ranges: splitMode === "range" ? rangeInput : undefined,
            };

            const splitBlobs = await splitPdf(file, options, (prog) => {
                setProgress(prog);
            });

            const processedFilesList = splitBlobs.map((blob, index) => ({
                blob,
                name: `split-${index + 1}.pdf`,
            }));

            setProcessedFiles(processedFilesList);
            setStatus("complete");
        } catch (error) {
            console.error("Split error:", error);
            setStatus("error");
            alert("Failed to split PDF. Please check your page ranges and try again.");
        }
    };

    const handleReset = () => {
        setFiles([]);
        setProgress(0);
        setStatus("idle");
        setProcessedFiles([]);
        setRangeInput("");
    };

    return (
        <div className="min-h-screen bg-cream dark:bg-navy-midnight py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Scissors className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Split PDF Files
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Extract pages from your PDF into separate documents.
                    </p>
                </div>

                {/* Main Content */}
                <div className="space-y-6">
                    {status === "idle" && (
                        <>
                            <FileUploader
                                onFilesSelected={handleFilesSelected}
                                accept={{ "application/pdf": [".pdf"] }}
                                multiple={false}
                            />

                            {files.length > 0 && (
                                <>
                                    <FileList
                                        files={files}
                                        onRemove={handleRemove}
                                        showThumbnails={true}
                                        reorderable={false}
                                    />

                                    {/* Split Mode Selection */}
                                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20 space-y-4">
                                        <h3 className="font-semibold text-navy dark:text-cream">
                                            Split Mode
                                        </h3>

                                        <div className="space-y-3">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="splitMode"
                                                    value="all"
                                                    checked={splitMode === "all"}
                                                    onChange={(e) => setSplitMode(e.target.value as "all")}
                                                    className="w-4 h-4 text-accent accent-accent"
                                                />
                                                <span className="text-sm text-navy dark:text-cream">
                                                    Split into individual pages
                                                </span>
                                            </label>

                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="splitMode"
                                                    value="range"
                                                    checked={splitMode === "range"}
                                                    onChange={(e) => setSplitMode(e.target.value as "range")}
                                                    className="w-4 h-4 text-accent accent-accent"
                                                />
                                                <span className="text-sm text-navy dark:text-cream">
                                                    Extract specific page ranges
                                                </span>
                                            </label>
                                        </div>

                                        {splitMode === "range" && (
                                            <div>
                                                <input
                                                    type="text"
                                                    placeholder="e.g., 1-3,5,7-9"
                                                    value={rangeInput}
                                                    onChange={(e) => setRangeInput(e.target.value)}
                                                    className="w-full px-4 py-2 rounded-lg border border-accent/30 bg-cream dark:bg-navy-dark text-navy dark:text-cream focus:outline-none focus:ring-2 focus:ring-gold"
                                                />
                                                <p className="text-xs text-taupe dark:text-taupe-light mt-2">
                                                    Enter page numbers and ranges separated by commas
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    <Button
                                        onClick={handleSplit}
                                        size="lg"
                                        className="w-full"
                                    >
                                        <Scissors className="h-5 w-5 mr-2" />
                                        Split PDF
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar
                            progress={progress}
                            status={status}
                            message="Splitting your PDF..."
                        />
                    )}

                    {status === "complete" && (
                        <DownloadSection files={processedFiles} onReset={handleReset} />
                    )}
                </div>

                {/* Features */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Flexible Ranges
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Extract any page combination
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Preserve Quality
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            No quality loss during split
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Instant Results
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Fast client-side processing
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
