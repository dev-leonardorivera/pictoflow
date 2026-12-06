const SUPPORTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function isCompressibleImage(file) {
  return SUPPORTED_TYPES.has(file.type);
}

export function compressImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const sourceUrl = URL.createObjectURL(file);

    image.onload = () => {
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");

      if (!context) {
        URL.revokeObjectURL(sourceUrl);
        reject(new Error("error.compressionCanvas"));
        return;
      }

      if (file.type === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
      }
      context.drawImage(image, 0, 0, width, height);

      const quality = file.type === "image/webp" ? 0.92 : 0.9;
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(sourceUrl);
          if (!blob || blob.type !== file.type) {
            reject(new Error("error.unsupportedFormat"));
            return;
          }

          // Keep the original when re-encoding would increase the file size.
          resolve({
            blob: blob.size < file.size ? blob : file,
            width,
            height,
            originalSize: file.size,
            compressedSize: Math.min(blob.size, file.size),
            reduced: blob.size < file.size,
          });
        },
        file.type,
        file.type === "image/png" ? undefined : quality,
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("error.readImage"));
    };
    image.src = sourceUrl;
  });
}
