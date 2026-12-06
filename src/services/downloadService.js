import JSZip from "jszip";

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadAsZip(items, archiveName) {
  const zip = new JSZip();
  items
    .filter((item) => item.blob)
    .forEach((item) => zip.file(item.outputName, item.blob));
  const archive = await zip.generateAsync({ type: "blob" });
  downloadBlob(archive, archiveName);
}
