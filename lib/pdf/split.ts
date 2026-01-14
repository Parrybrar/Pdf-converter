import { PDFDocument } from "pdf-lib";

export type SplitMode = "pages" | "range" | "all";

export interface SplitOptions {
    mode: SplitMode;
    ranges?: string; // e.g., "1-3,5,7-9"
    pagesPerFile?: number;
}

function parseRanges(rangeString: string, totalPages: number): number[][] {
    const ranges: number[][] = [];
    const parts = rangeString.split(",").map((s) => s.trim());

    for (const part of parts) {
        if (part.includes("-")) {
            const [start, end] = part.split("-").map((n) => parseInt(n.trim()));
            if (!isNaN(start) && !isNaN(end) && start >= 1 && end <= totalPages) {
                const range = [];
                for (let i = start; i <= end; i++) {
                    range.push(i - 1); // Convert to 0-indexed
                }
                ranges.push(range);
            }
        } else {
            const pageNum = parseInt(part);
            if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
                ranges.push([pageNum - 1]); // Convert to 0-indexed
            }
        }
    }

    return ranges;
}

export async function splitPdf(
    file: File,
    options: SplitOptions,
    onProgress?: (progress: number) => void
): Promise<Blob[]> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const totalPages = pdfDoc.getPageCount();
        const results: Blob[] = [];

        let pageGroups: number[][] = [];

        if (options.mode === "all") {
            // Split into individual pages
            pageGroups = Array.from({ length: totalPages }, (_, i) => [i]);
        } else if (options.mode === "pages" && options.pagesPerFile) {
            // Split into groups of N pages
            for (let i = 0; i < totalPages; i += options.pagesPerFile) {
                const group = [];
                for (let j = i; j < Math.min(i + options.pagesPerFile, totalPages); j++) {
                    group.push(j);
                }
                pageGroups.push(group);
            }
        } else if (options.mode === "range" && options.ranges) {
            // Split by ranges
            pageGroups = parseRanges(options.ranges, totalPages);
        }

        for (let i = 0; i < pageGroups.length; i++) {
            const newPdf = await PDFDocument.create();
            const pages = await newPdf.copyPages(pdfDoc, pageGroups[i]);
            pages.forEach((page) => newPdf.addPage(page));

            const pdfBytes = await newPdf.save();
            results.push(new Blob([pdfBytes], { type: "application/pdf" }));

            if (onProgress) {
                onProgress(((i + 1) / pageGroups.length) * 100);
            }
        }

        return results;
    } catch (error) {
        console.error("Error splitting PDF:", error);
        throw new Error("Failed to split PDF. Please check your input.");
    }
}
