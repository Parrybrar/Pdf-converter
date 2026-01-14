"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { Combine } from "lucide-react";
import { mergePdfs } from "@/lib/pdf/merge";

export default function MergePdfPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles((prev) => [...prev, ...newFiles]);
    };

    const handleRemove = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const handleReorder = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleMerge = async () => {
        if (files.length < 2) {
            alert("Please select at least 2 PDF files to merge");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const mergedBlob = await mergePdfs(files, (prog) => {
                setProgress(prog);
            });

            setProcessedFiles([
                {
                    blob: mergedBlob,
                    name: "merged-document.pdf",
                },
            ]);
            setStatus("complete");
        } catch (error) {
            console.error("Merge error:", error);
            setStatus("error");
            alert("Failed to merge PDFs. Please try again.");
        }
    };

    const handleReset = () => {
        setFiles([]);
        setProgress(0);
        setStatus("idle");
        setProcessedFiles([]);
    };

    return (
        <div className="min-h-screen bg-cream dark:bg-navy-midnight py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Combine className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Merge PDF Files
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Combine multiple PDF documents into one file. Drag to reorder pages before merging.
                    </p>
                </div>

                {/* Main Content */}
                <div className="space-y-6">
                    {status === "idle" && (
                        <>
                            <FileUploader
                                onFilesSelected={handleFilesSelected}
                                accept={{ "application/pdf": [".pdf"] }}
                                multiple={true}
                            />

                            {files.length > 0 && (
                                <>
                                    <FileList
                                        files={files}
                                        onRemove={handleRemove}
                                        onReorder={handleReorder}
                                        showThumbnails={true}
                                        reorderable={true}
                                    />

                                    <Button
                                        onClick={handleMerge}
                                        size="lg"
                                        className="w-full"
                                        disabled={files.length < 2}
                                    >
                                        <Combine className="h-5 w-5 mr-2" />
                                        Merge {files.length} PDFs
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar
                            progress={progress}
                            status={status}
                            message="Merging your PDF files..."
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
                            Unlimited Files
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Merge as many PDFs as you need
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Drag to Reorder
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Arrange files in any order
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            100% Secure
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            All processing happens locally
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
