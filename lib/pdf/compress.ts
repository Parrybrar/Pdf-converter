import { PDFDocument } from "pdf-lib";

export async function compressPdf(
    file: File,
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);

        if (onProgress) onProgress(50);

        // Save with compression options
        const pdfBytes = await pdfDoc.save({
            useObjectStreams: true,
            addDefaultPage: false,
        });

        if (onProgress) onProgress(100);

        return new Blob([pdfBytes], { type: "application/pdf" });
    } catch (error) {
        console.error("Error compressing PDF:", error);
        throw new Error("Failed to compress PDF.");
    }
}

export function calculateCompressionRatio(originalSize: number, compressedSize: number): number {
    if (originalSize === 0) return 0;
    return Math.round((1 - compressedSize / originalSize) * 100);
}
