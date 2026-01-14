export interface FileValidationResult {
    valid: boolean;
    error?: string;
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

export function validateFile(
    file: File,
    options: {
        maxSize?: number;
        allowedTypes?: string[];
    } = {}
): FileValidationResult {
    const maxSize = options.maxSize || MAX_FILE_SIZE;
    const allowedTypes = options.allowedTypes || [];

    // Check file size
    if (file.size > maxSize) {
        return {
            valid: false,
            error: `File size exceeds ${Math.round(maxSize / (1024 * 1024))}MB limit`,
        };
    }

    // Check file type if specified
    if (allowedTypes.length > 0) {
        const fileType = file.type;
        const fileExtension = file.name.split(".").pop()?.toLowerCase();

        const isValidType = allowedTypes.some((type) => {
            if (type.startsWith(".")) {
                return fileExtension === type.substring(1);
            }
            return fileType === type || fileType.startsWith(type);
        });

        if (!isValidType) {
            return {
                valid: false,
                error: `Invalid file type. Allowed types: ${allowedTypes.join(", ")}`,
            };
        }
    }

    return { valid: true };
}

export function isPdfFile(file: File): boolean {
    return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export function isImageFile(file: File): boolean {
    return file.type.startsWith("image/") || /\.(jpg|jpeg|png|gif|bmp|webp|tiff)$/i.test(file.name);
}
