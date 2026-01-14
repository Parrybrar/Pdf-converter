import JSZip from "jszip";

export async function createZip(
    files: Array<{ blob: Blob; name: string }>
): Promise<Blob> {
    const zip = new JSZip();

    files.forEach((file) => {
        zip.file(file.name, file.blob);
    });

    return await zip.generateAsync({ type: "blob" });
}

export async function createZipFromUrls(
    files: Array<{ url: string; name: string }>
): Promise<Blob> {
    const zip = new JSZip();

    for (const file of files) {
        const response = await fetch(file.url);
        const blob = await response.blob();
        zip.file(file.name, blob);
    }

    return await zip.generateAsync({ type: "blob" });
}
