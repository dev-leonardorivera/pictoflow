export function convertImage(file, mimeType) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const sourceUrl = URL.createObjectURL(file);

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");

      if (!context) {
        URL.revokeObjectURL(sourceUrl);
        reject(new Error("error.conversionCanvas"));
        return;
      }

      // JPEG no soporta transparencia: se compone sobre un fondo blanco.
      if (mimeType === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      context.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(sourceUrl);
          if (!blob) {
            reject(new Error("error.unsupportedFormat"));
            return;
          }
          resolve(blob);
        },
        mimeType,
        0.92,
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("error.readImage"));
    };
    image.src = sourceUrl;
  });
}
