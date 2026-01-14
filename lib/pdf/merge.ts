import { PDFDocument } from "pdf-lib";

export async function mergePdfs(
    files: File[],
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        console.log(`Starting merge of ${files.length} PDF files`);
        const mergedPdf = await PDFDocument.create();

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            console.log(`Processing file ${i + 1}/${files.length}: ${file.name}`);

            const arrayBuffer = await file.arrayBuffer();
            const pdf = await PDFDocument.load(arrayBuffer);
            const pageCount = pdf.getPageCount();
            console.log(`File has ${pageCount} pages`);

            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

            copiedPages.forEach((page) => {
                mergedPdf.addPage(page);
            });

            if (onProgress) {
                onProgress(((i + 1) / files.length) * 100);
            }
        }

        console.log(`Saving merged PDF with ${mergedPdf.getPageCount()} total pages`);
        const mergedPdfBytes = await mergedPdf.save();
        console.log(`Merged PDF size: ${mergedPdfBytes.length} bytes`);

        const blob = new Blob([mergedPdfBytes as any], { type: "application/pdf" });
        console.log(`Created blob with size: ${blob.size} bytes, type: ${blob.type}`);

        return blob;
    } catch (error) {
        console.error("Error merging PDFs:", error);
        throw new Error(`Failed to merge PDFs: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
