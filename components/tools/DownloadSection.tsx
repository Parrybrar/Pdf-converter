"use client";

import { Button } from "@/components/ui/button";
import { Download, FileArchive } from "lucide-react";
import { motion } from "framer-motion";
import { formatFileSize } from "@/lib/utils/cn";
import { downloadFile, downloadMultipleFiles } from "@/lib/utils/download-helper";
import { createZip } from "@/lib/utils/zip-helper";
import { useState } from "react";

interface ProcessedFile {
    blob: Blob;
    name: string;
}

interface DownloadSectionProps {
    files: ProcessedFile[];
    onReset?: () => void;
}

export default function DownloadSection({ files, onReset }: DownloadSectionProps) {
    const [isZipping, setIsZipping] = useState(false);

    if (files.length === 0) {
        return null;
    }

    const totalSize = files.reduce((sum, file) => sum + file.blob.size, 0);

    const handleDownload = (file: ProcessedFile) => {
        downloadFile(file.blob, file.name);
    };

    const handleDownloadAll = async () => {
        if (files.length === 1) {
            downloadFile(files[0].blob, files[0].name);
        } else {
            setIsZipping(true);
            try {
                const zipBlob = await createZip(files);
                downloadFile(zipBlob, "pdftoolkit-files.zip");
            } catch (error) {
                console.error("Error creating zip:", error);
                alert("Failed to create zip file");
            } finally {
                setIsZipping(false);
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-gradient-to-br from-gold/10 to-transparent dark:from-gold/5 rounded-lg border border-accent/30"
        >
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-playfair font-semibold text-navy dark:text-cream">
                        Files Ready
                    </h3>
                    <p className="text-sm text-taupe dark:text-taupe-light">
                        {files.length} {files.length === 1 ? "file" : "files"} • {formatFileSize(totalSize)}
                    </p>
                </div>

                {files.length > 1 && (
                    <FileArchive className="h-8 w-8 text-accent" />
                )}
            </div>

            {/* File List */}
            <div className="space-y-2 mb-4">
                {files.map((file, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white dark:bg-cream-dark rounded-lg"
                    >
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-navy dark:text-cream truncate">
                                {file.name}
                            </p>
                            <p className="text-xs text-taupe dark:text-taupe-light">
                                {formatFileSize(file.blob.size)}
                            </p>
                        </div>

                        {files.length === 1 && (
                            <Button
                                size="sm"
                                onClick={() => handleDownload(file)}
                                className="ml-3"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                            </Button>
                        )}
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
                <Button
                    onClick={handleDownloadAll}
                    disabled={isZipping}
                    className="flex-1"
                    size="lg"
                >
                    <Download className="h-5 w-5 mr-2" />
                    {isZipping
                        ? "Creating ZIP..."
                        : files.length === 1
                            ? "Download"
                            : "Download All (ZIP)"}
                </Button>

                {onReset && (
                    <Button variant="outline" size="lg" onClick={onReset}>
                        Process More
                    </Button>
                )}
            </div>
        </motion.div>
    );
}
