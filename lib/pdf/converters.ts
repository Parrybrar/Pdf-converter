import * as pdfjsLib from "pdfjs-dist";
import jsPDF from "jspdf";

// Set up PDF.js worker - using v3 for better Next.js compatibility
if (typeof window !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

// PDF to Text
export async function pdfToText(
    file: File,
    onProgress?: (progress: number) => void
): Promise<string> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const numPages = pdf.numPages;
        let fullText = "";

        for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items
                .map((item: any) => item.str)
                .join(" ");

            fullText += pageText + "\n\n";

            if (onProgress) {
                onProgress((i / numPages) * 100);
            }
        }

        return fullText;
    } catch (error) {
        console.error("Error converting PDF to text:", error);
        throw new Error("Failed to extract text from PDF.");
    }
}

// PDF to Images (JPG/PNG)
export async function pdfToImages(
    file: File,
    format: "jpeg" | "png" = "jpeg",
    quality: number = 0.92,
    onProgress?: (progress: number) => void
): Promise<Blob[]> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const numPages = pdf.numPages;
        const images: Blob[] = [];

        for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const scale = 2.0; // Higher quality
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

            // Convert canvas to blob
            const blob = await new Promise<Blob>((resolve, reject) => {
                canvas.toBlob(
                    (blob) => {
                        if (blob) resolve(blob);
                        else reject(new Error("Failed to create blob"));
                    },
                    `image/${format}`,
                    quality
                );
            });

            images.push(blob);

            if (onProgress) {
                onProgress((i / numPages) * 100);
            }
        }

        return images;
    } catch (error) {
        console.error("Error converting PDF to images:", error);
        throw new Error("Failed to convert PDF to images.");
    }
}

// Images to PDF
export async function imagesToPdf(
    files: File[],
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const pdf = new jsPDF();
        let isFirstPage = true;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const imageData = await readFileAsDataURL(file);

            if (!isFirstPage) {
                pdf.addPage();
            }
            isFirstPage = false;

            // Get image dimensions
            const img = await loadImage(imageData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            // Calculate scaling to fit page
            const imgAspectRatio = img.width / img.height;
            const pageAspectRatio = pdfWidth / pdfHeight;

            let finalWidth: number, finalHeight: number;

            if (imgAspectRatio > pageAspectRatio) {
                finalWidth = pdfWidth;
                finalHeight = pdfWidth / imgAspectRatio;
            } else {
                finalHeight = pdfHeight;
                finalWidth = pdfHeight * imgAspectRatio;
            }

            const xOffset = (pdfWidth - finalWidth) / 2;
            const yOffset = (pdfHeight - finalHeight) / 2;

            pdf.addImage(imageData, "JPEG", xOffset, yOffset, finalWidth, finalHeight);

            if (onProgress) {
                onProgress(((i + 1) / files.length) * 100);
            }
        }

        const pdfBytes = pdf.output("blob");
        // Ensure the blob has the correct MIME type for proper download behavior
        const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
        return pdfBlob;
    } catch (error) {
        console.error("Error converting images to PDF:", error);
        throw new Error("Failed to convert images to PDF.");
    }
}

// Helper functions
function readFileAsDataURL(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// PDF to "Document" (HTML format for basic conversion)
export async function pdfToDocument(
    file: File,
    onProgress?: (progress: number) => void
): Promise<Blob> {
    try {
        const text = await pdfToText(file, onProgress);

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Converted Document</title>
  <style>
    body {
      font-family: 'Times New Roman', serif;
      max-width: 800px;
      margin: 40px auto;
      padding: 20px;
      line-height: 1.6;
      color: #333;
    }
    p {
      margin-bottom: 1em;
    }
  </style>
</head>
<body>
  <div>${text.split("\n\n").map((para) => `<p>${para}</p>`).join("")}</div>
</body>
</html>
    `;

        return new Blob([html], { type: "text/html" });
    } catch (error) {
        console.error("Error converting PDF to document:", error);
        throw new Error("Failed to convert PDF to document.");
    }
}
