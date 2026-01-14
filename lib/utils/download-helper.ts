export function downloadFile(blob: Blob, filename: string): void {
    // Ensure filename has proper extension
    if (!filename.toLowerCase().endsWith('.pdf') && blob.type === 'application/pdf') {
        filename = filename + '.pdf';
    }

    // Defensive: If blob is missing MIME type for PDF files, fix it
    let downloadBlob = blob;
    if (filename.toLowerCase().endsWith('.pdf') && blob.type !== 'application/pdf') {
        console.warn(`Blob MIME type mismatch. Expected 'application/pdf', got '${blob.type}'. Fixing...`);
        downloadBlob = new Blob([blob], { type: 'application/pdf' });
    }

    console.log(`Downloading file: ${filename}, size: ${downloadBlob.size} bytes, type: ${downloadBlob.type}`);

    const url = URL.createObjectURL(downloadBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename; // Use .download property for cleaner code
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();

    // Small delay before removing to ensure click is processed
    setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, 100);
}

export function downloadMultipleFiles(files: Array<{ blob: Blob; name: string }>): void {
    files.forEach((file, index) => {
        setTimeout(() => {
            downloadFile(file.blob, file.name);
        }, index * 100);
    });
}
