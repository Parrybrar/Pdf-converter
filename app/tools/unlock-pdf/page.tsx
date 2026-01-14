"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUploader from "@/components/tools/FileUploader";
import FileList from "@/components/tools/FileList";
import ProgressBar from "@/components/tools/ProgressBar";
import DownloadSection from "@/components/tools/DownloadSection";
import { Unlock } from "lucide-react";
import { unlockPdf } from "@/lib/pdf/protect";

export default function UnlockPdfPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");
    const [processedFiles, setProcessedFiles] = useState<Array<{ blob: Blob; name: string }>>([]);
    const [password, setPassword] = useState("");

    const handleFilesSelected = (newFiles: File[]) => {
        setFiles(newFiles);
    };

    const handleRemove = () => {
        setFiles([]);
    };

    const handleUnlock = async () => {
        if (files.length === 0) {
            alert("Please select a PDF file");
            return;
        }

        if (!password.trim()) {
            alert("Please enter the password");
            return;
        }

        setStatus("processing");
        setProgress(0);

        try {
            const file = files[0];
            const unlockedBlob = await unlockPdf(file, password, (prog) => {
                setProgress(prog);
            });

            setProcessedFiles([
                {
                    blob: unlockedBlob,
                    name: file.name.replace(".pdf", "-unlocked.pdf"),
                },
            ]);
            setStatus("complete");
            setPassword(""); // Clear password after processing
        } catch (error) {
            console.error("Unlock error:", error);
            setStatus("error");
            alert("Failed to unlock PDF. Please check your password and try again.");
        }
    };

    const handleReset = () => {
        setFiles([]);
        setProgress(0);
        setStatus("idle");
        setProcessedFiles([]);
        setPassword("");
    };

    return (
        <div className="min-h-screen bg-cream dark:bg-navy-midnight py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Unlock className="h-8 w-8 text-accent" />
                    </div>
                    <h1 className="text-4xl font-playfair font-bold text-navy dark:text-cream mb-4">
                        Unlock PDF
                    </h1>
                    <p className="text-taupe dark:text-taupe-light max-w-2xl mx-auto">
                        Remove password protection from your PDF document.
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
                                        <label className="block font-semibold text-navy dark:text-cream mb-3">
                                            Enter Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Enter the PDF password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full px-4 py-3 rounded-lg border border-accent/30 bg-cream dark:bg-navy-dark text-navy dark:text-cream focus:outline-none focus:ring-2 focus:ring-gold"
                                        />
                                    </div>

                                    <Button onClick={handleUnlock} size="lg" className="w-full" disabled={!password.trim()}>
                                        <Unlock className="h-5 w-5 mr-2" />
                                        Unlock PDF
                                    </Button>
                                </>
                            )}
                        </>
                    )}

                    {(status === "processing" || status === "error") && (
                        <ProgressBar progress={progress} status={status} message="Unlocking your PDF..." />
                    )}

                    {status === "complete" && <DownloadSection files={processedFiles} onReset={handleReset} />}
                </div>
            </div>
        </div>
    );
}
