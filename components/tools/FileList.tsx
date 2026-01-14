"use client";

import { useEffect, useState } from "react";
import { X, FileIcon, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Reorder } from "framer-motion";
import { formatFileSize } from "@/lib/utils/cn";
import { generatePdfThumbnail } from "@/lib/pdf/preview";

interface FileItem {
    id: string;
    file: File;
    thumbnail?: string;
}

interface FileListProps {
    files: File[];
    onRemove: (index: number) => void;
    onReorder?: (files: File[]) => void;
    showThumbnails?: boolean;
    reorderable?: boolean;
}

export default function FileList({
    files,
    onRemove,
    onReorder,
    showThumbnails = true,
    reorderable = false,
}: FileListProps) {
    const [fileItems, setFileItems] = useState<FileItem[]>([]);

    useEffect(() => {
        const loadThumbnails = async () => {
            const items = await Promise.all(
                files.map(async (file, index) => {
                    let thumbnail: string | undefined;

                    if (showThumbnails && file.type === "application/pdf") {
                        try {
                            thumbnail = await generatePdfThumbnail(file);
                        } catch (error) {
                            console.error("Failed to generate thumbnail:", error);
                        }
                    } else if (showThumbnails && file.type.startsWith("image/")) {
                        thumbnail = URL.createObjectURL(file);
                    }

                    return {
                        id: `${file.name}-${index}`,
                        file,
                        thumbnail,
                    };
                })
            );

            setFileItems(items);
        };

        loadThumbnails();
    }, [files, showThumbnails]);

    const handleReorder = (newItems: FileItem[]) => {
        setFileItems(newItems);
        if (onReorder) {
            onReorder(newItems.map((item) => item.file));
        }
    };

    if (files.length === 0) {
        return null;
    }

    const FileItemComponent = reorderable ? Reorder.Item : motion.div;
    const ListComponent = reorderable ? Reorder.Group : "div";

    const listProps = reorderable
        ? { axis: "y" as const, values: fileItems, onReorder: handleReorder }
        : {};

    return (
        <div className="space-y-3">
            <h3 className="font-semibold text-navy dark:text-cream">
                {files.length} {files.length === 1 ? "file" : "files"} selected
            </h3>

            <ListComponent
                {...listProps}
                className="space-y-2"
            >
                {fileItems.map((item, index) => (
                    <FileItemComponent
                        key={item.id}
                        value={item}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.05 }}
                        className="file-drop-animation"
                    >
                        <div className="flex items-center gap-3 p-3 bg-white dark:bg-cream-dark rounded-lg border border-accent/20 hover:border-accent transition-colors group">
                            {/* Drag Handle */}
                            {reorderable && (
                                <div className="cursor-grab active:cursor-grabbing text-taupe dark:text-taupe-light">
                                    <GripVertical className="h-5 w-5" />
                                </div>
                            )}

                            {/* Thumbnail or Icon */}
                            <div className="flex-shrink-0 w-12 h-12 rounded bg-cream dark:bg-navy-dark flex items-center justify-center overflow-hidden">
                                {item.thumbnail ? (
                                    <img
                                        src={item.thumbnail}
                                        alt={item.file.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <FileIcon className="h-6 w-6 text-accent" />
                                )}
                            </div>

                            {/* File Info */}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-navy dark:text-cream truncate">
                                    {item.file.name}
                                </p>
                                <p className="text-xs text-taupe dark:text-taupe-light">
                                    {formatFileSize(item.file.size)}
                                </p>
                            </div>

                            {/* Remove Button */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onRemove(index)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-600"
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </FileItemComponent>
                ))}
            </ListComponent>
        </div>
    );
}
