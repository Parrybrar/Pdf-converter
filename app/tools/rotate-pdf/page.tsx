"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { RotateCw } from "lucide-react";
import { rotatePdf } from "@/lib/pdf/rotate";

export default function RotatePdfPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);
    const [rotation, setRotation] = useState<90 | 180 | 270>(90);

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleRemove = () => {
        setFiles([]);
    };

    const handleRotate = async () => {
        if (files.length === 0) {
            alert("Please select a PDF file");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const file = files[0];
            const rotatedBlob = await rotatePdf(file, rotation, undefined, (prog) => {
                setProgress(prog);
            });

            setProcessedFiles([
                {
                    blob: rotatedBlob,
                    name: file.name.replace(".pdf", "-rotated.pdf"),
                },
            ]);
            setStatus("complete");
        } catch (error) {
            console.error("Rotation error:", error);
            setStatus("error");
            alert("Failed to rotate PDF. Please try again.");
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
                        <RotateCw className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Rotate PDF Pages
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Rotate all pages in your PDF to the correct orientation.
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

                                    <div className="p-6 bg-white dark:bg-cream-dark rounded-lg border border-accent/20">
                                        <h3 className="font-semibold text-navy dark:text-cream mb-4">Rotation Angle</h3>
                                        <div className="flex gap-3">
                                            {[90, 180, 270].map((deg) => (
                                                <button
                                                    key={deg}
                                                    onClick={() => setRotation(deg as 90 | 180 | 270)}
                                                    className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${rotation === deg
                                                            ? "border-accent bg-accent/10 text-accent"
                                                            : "border-accent/30 hover:border-accent/50 text-navy dark:text-cream"
                                                        }`}
                                                >
                                                    {deg}°
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <Button onClick={handleRotate} size="lg" className="w-full">
                                        <RotateCw className="h-5 w-5 mr-2" />
                                        Rotate {rotation}°
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar progress={progress} status={status} message="Rotating PDF pages..." />
                    )}

                    {status === "complete" && <DownloadSection files={processedFiles} onReset={handleReset} />}
                </div>
            </div>
        </div>
    );
}
