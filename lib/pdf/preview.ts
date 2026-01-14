import * as pdfjsLib from "pdfjs-dist";

// Set up PDF.js worker - using v3 for better Next.js compatibility
if (typeof window !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

export async function generatePdfThumbnail(
    file: File,
    pageNumber: number = 1
): Promise<string> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(pageNumber);

        const scale = 0.5;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not get canvas context");

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({
            canvasContext: context,
            viewport: viewport,
        }).promise;

        return canvas.toDataURL("image/png");
    } catch (error) {
        console.error("Error generating thumbnail:", error);
        throw error;
    }
}

export async function getPdfPageCount(file: File): Promise<number> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        return pdf.numPages;
    } catch (error) {
        console.error("Error getting page count:", error);
        return 0;
    }
}

export async function getAllPdfThumbnails(file: File): Promise<string[]> {
    try {
        const pageCount = await getPdfPageCount(file);
        const thumbnails: string[] = [];

        for (let i = 1; i <= Math.min(pageCount, 10); i++) {
            const thumbnail = await generatePdfThumbnail(file, i);
            thumbnails.push(thumbnail);
        }

        return thumbnails;
    } catch (error) {
        console.error("Error generating thumbnails:", error);
        return [];
    }
}
