"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { FileText } from "lucide-react";
import { pdfToText } from "@/lib/pdf/converters";

export default function PdfToTextPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleRemove = () => {
        setFiles([]);
    };

    const handleConvert = async () => {
        if (files.length === 0) {
            alert("Please select a PDF file");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const file = files[0];
            const text = await pdfToText(file, (prog) => {
                setProgress(prog);
            });

            const textBlob = new Blob([text], { type: "text/plain" });

            setProcessedFiles([
                {
                    blob: textBlob,
                    name: file.name.replace(".pdf", ".txt"),
                },
            ]);
            setStatus("complete");
        } catch (error) {
            console.error("Conversion error:", error);
            setStatus("error");
            alert("Failed to extract text from PDF. Please try again.");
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
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <FileText className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        PDF to Text Converter
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Extract all text content from your PDF document.
                    </p>
                </div>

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
                                    <FileList files={files} onRemove={handleRemove} showThumbnails={true} reorderable={false} />
                                    <Button onClick={handleConvert} size="lg" className="w-full">
                                        <FileText className="h-5 w-5 mr-2" />
                                        Extract Text
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar progress={progress} status={status} message="Extracting text from PDF..." />
                    )}

                    {status === "complete" && <DownloadSection files={processedFiles} onReset={handleReset} />}
                </div>
            </div>
        </div>
    );
}
