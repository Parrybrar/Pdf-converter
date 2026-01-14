"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileIcon } from "lucide-react";
import { motion } from "framer-motion";
import { validateFile } from "@/lib/utils/file-validation";

interface FileUploaderProps {
    onFilesSelected: (files: File[]) => void;
    accept?: Record<string, string[]>;
    multiple?: boolean;
    maxSize?: number;
}

export default function FileUploader({
    onFilesSelected,
    accept = { "application/pdf": [".pdf"] },
    multiple = true,
    maxSize = 100 * 1024 * 1024, // 100MB
}: FileUploaderProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const validFiles: File[] = [];

            for (const file of acceptedFiles) {
                const validation = validateFile(file, { maxSize });
                if (validation.valid) {
                    validFiles.push(file);
                } else {
                    alert(`${file.name}: ${validation.error}`);
                }
            }

            if (validFiles.length > 0) {
                onFilesSelected(validFiles);
            }
        },
        [maxSize, onFilesSelected]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        multiple,
        maxSize,
    });

    return (
        <motion.div
            {...getRootProps()}
            className={`
        relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
        transition-all duration-300
        ${isDragActive
                    ? "border-accent bg-accent/10 scale-105"
                    : "border-accent/40 hover:border-accent hover:bg-accent/5"
                }
        bg-white dark:bg-cream-dark
      `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <input {...getInputProps()} />

            {/* Animated Icon */}
            <motion.div
                animate={isDragActive ? { y: -10 } : { y: 0 }}
                className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-accent/10"
            >
                {isDragActive ? (
                    <FileIcon className="h-10 w-10 text-accent animate-pulse" />
                ) : (
                    <Upload className="h-10 w-10 text-accent" />
                )}
            </motion.div>

            {/* Text */}
            <div>
                <p className="text-xl font-semibold text-navy dark:text-cream mb-2">
                    {isDragActive ? "Drop files here" : "Drag & drop files here"}
                </p>
                <p className="text-sm text-taupe dark:text-taupe-light mb-4">
                    or click to browse
                </p>
                <p className="text-xs text-taupe/70 dark:text-taupe-light/70">
                    Maximum file size: {maxSize / (1024 * 1024)}MB
                </p>
            </div>

            {/* Decorative Elements */}
            {isDragActive && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-accent/5 rounded-xl"
                />
            )}
        </motion.div>
    );
}
