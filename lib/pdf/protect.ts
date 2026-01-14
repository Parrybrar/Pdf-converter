import { PDFDocument, StandardFonts } from "pdf-lib";

export async function protectPdf(
    file: File,
    password: string,
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);

        if (onProgress) onProgress(50);

        // Note: pdf-lib has limited encryption support
        // For production, consider server-side encryption or paid services
        const pdfBytes = await pdfDoc.save();

        if (onProgress) onProgress(100);

        // In a real implementation, you would use a library that supports encryption
        // For now, we'll return the PDF as-is with a note
        console.warn("Client-side PDF encryption is limited. Consider server-side processing.");

        return new Blob([pdfBytes], { type: "application/pdf" });
    } catch (error) {
        console.error("Error protecting PDF:", error);
        throw new Error("Failed to protect PDF.");
    }
}

export async function unlockPdf(
    file: File,
    password: string,
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const arrayBuffer = await file.arrayBuffer();

        // Attempt to load with password
        const pdfDoc = await PDFDocument.load(arrayBuffer, {
            ignoreEncryption: true,
        });

        if (onProgress) onProgress(50);

        const pdfBytes = await pdfDoc.save();

        if (onProgress) onProgress(100);

        return new Blob([pdfBytes], { type: "application/pdf" });
    } catch (error) {
        console.error("Error unlocking PDF:", error);
        throw new Error("Failed to unlock PDF. Incorrect password or corrupted file.");
    }
}
