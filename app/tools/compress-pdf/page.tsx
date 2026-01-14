"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { Minimize2 } from "lucide-react";
import { compressPdf, calculateCompressionRatio } from "@/lib/pdf/compress";

export default function CompressPdfPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);
    const [compressionRatio, setCompressionRatio] = useState<number>(0);

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleRemove = () => {
        setFiles([]);
    };

    const handleCompress = async () => {
        if (files.length === 0) {
            alert("Please select a PDF file");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const file = files[0];
            const compressedBlob = await compressPdf(file, (prog) => {
                setProgress(prog);
            });

            const ratio = calculateCompressionRatio(file.size, compressedBlob.size);
            setCompressionRatio(ratio);

            setProcessedFiles([
                {
                    blob: compressedBlob,
                    name: file.name.replace(".pdf", "-compressed.pdf"),
                },
            ]);
            setStatus("complete");
        } catch (error) {
            console.error("Compression error:", error);
            setStatus("error");
            alert("Failed to compress PDF. Please try again.");
        }
    };

    const handleReset = () => {
        setFiles([]);
        setProgress(0);
        setStatus("idle");
        setProcessedFiles([]);
        setCompressionRatio(0);
    };

    return (
        <div className="min-h-screen bg-cream dark:bg-navy-midnight py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Minimize2 className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Compress PDF Files
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Reduce your PDF file size while maintaining quality.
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

                                    <Button
                                        onClick={handleCompress}
                                        size="lg"
                                        className="w-full"
                                    >
                                        <Minimize2 className="h-5 w-5 mr-2" />
                                        Compress PDF
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar
                            progress={progress}
                            status={status}
                            message="Compressing your PDF..."
                        />
                    )}

                    {status === "complete" && (
                        <>
                            {compressionRatio > 0 && (
                                <div className="p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                                    <p className="text-lg font-semibold text-green-800 dark:text-green-400">
                                        Size reduced by {compressionRatio}%
                                    </p>
                                    <p className="text-sm text-green-600 dark:text-green-500 mt-1">
                                        Your PDF is ready for download
                                    </p>
                                </div>
                            )}
                            <DownloadSection files={processedFiles} onReset={handleReset} />
                        </>
                    )}
                </div>

                {/* Features */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Smart Compression
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Optimizes file size automatically
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            Quality Preserved
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Maintains document readability
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                        <h3 className="font-semibold text-navy dark:text-cream mb-2">
                            No Upload Needed
                        </h3>
                        <p className="text-sm text-taupe dark:text-taupe-light">
                            Everything happens in your browser
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
