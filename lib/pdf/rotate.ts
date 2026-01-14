import { PDFDocument } from "pdf-lib";

export async function rotatePdf(
    file: File,
    degrees: 90 | 180 | 270,
    pageIndices?: number[], // 0-indexed, undefined = all pages
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const pages = pdfDoc.getPages();

        const pagesToRotate = pageIndices || pages.map((_, i) => i);

        pagesToRotate.forEach((pageIndex, i) => {
            if (pageIndex >= 0 && pageIndex < pages.length) {
                const page = pages[pageIndex];
                const currentRotation = page.getRotation().angle;
                page.setRotation({ type: "degrees", angle: (currentRotation + degrees) % 360 });
            }

            if (onProgress) {
                onProgress(((i + 1) / pagesToRotate.length) * 100);
            }
        });

        const pdfBytes = await pdfDoc.save();
        return new Blob([pdfBytes], { type: "application/pdf" });
    } catch (error) {
        console.error("Error rotating PDF:", error);
        throw new Error("Failed to rotate PDF.");
    }
}

export async function reorderPages(
    file: File,
    newOrder: number[], // 0-indexed array of page indices
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const newPdf = await PDFDocument.create();

        for (let i = 0; i < newOrder.length; i++) {
            const pageIndex = newOrder[i];
            const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageIndex]);
            newPdf.addPage(copiedPage);

            if (onProgress) {
                onProgress(((i + 1) / newOrder.length) * 100);
            }
        }

        const pdfBytes = await newPdf.save();
        return new Blob([pdfBytes], { type: "application/pdf" });
    } catch (error) {
        console.error("Error reordering pages:", error);
        throw new Error("Failed to reorder pages.");
    }
}
