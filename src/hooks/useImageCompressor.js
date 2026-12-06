import { useEffect, useRef, useState } from "react";
import { compressImage, isCompressibleImage } from "../services/imageCompressor.js";
import { downloadAsZip, downloadBlob } from "../services/downloadService.js";
import { useTranslation } from "../i18n/LanguageContext.jsx";

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function uniqueOutputNames(items) {
  const usedNames = new Map();
  return items.map((item) => {
    const filename = item.file.name;
    const dotIndex = filename.lastIndexOf(".");
    const base = dotIndex > 0 ? filename.slice(0, dotIndex) : filename;
    const extension = dotIndex > 0 ? filename.slice(dotIndex) : "";
    const count = usedNames.get(filename) || 0;
    usedNames.set(filename, count + 1);
    return {
      ...item,
      outputName: count ? `${base}-${count + 1}${extension}` : filename,
    };
  });
}

export function useImageCompressor() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const itemsRef = useRef(items);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(
    () => () => itemsRef.current.forEach((item) => URL.revokeObjectURL(item.preview)),
    [],
  );

  function addFiles(fileList) {
    const selected = Array.from(fileList);
    const valid = selected.filter(isCompressibleImage);
    const added = valid
      .filter(
        (file) =>
          !itemsRef.current.some(
            (item) =>
              item.file.name === file.name &&
              item.file.size === file.size &&
              item.file.lastModified === file.lastModified,
          ),
      )
      .map((file) => ({
        id: createId(),
        file,
        preview: URL.createObjectURL(file),
        blob: null,
        outputName: file.name,
        result: null,
        error: null,
      }));

    if (added.length) setItems((current) => [...current, ...added]);
    return { addedCount: added.length, rejectedCount: selected.length - valid.length };
  }

  function removeItem(id) {
    const item = itemsRef.current.find((entry) => entry.id === id);
    if (item) URL.revokeObjectURL(item.preview);
    setItems((current) => current.filter((entry) => entry.id !== id));
  }

  function clearItems() {
    itemsRef.current.forEach((item) => URL.revokeObjectURL(item.preview));
    setItems([]);
  }

  async function compressAll() {
    if (!itemsRef.current.length || isCompressing) return { compressed: 0, unchanged: 0, failed: 0 };
    const initialItems = uniqueOutputNames(itemsRef.current);
    setItems(initialItems.map((item) => ({ ...item, blob: null, result: null, error: null })));
    setIsCompressing(true);

    let compressed = 0;
    let unchanged = 0;
    let failed = 0;
    try {
      for (const item of initialItems) {
        try {
          const result = await compressImage(item.file);
          if (result.reduced) compressed += 1;
          else unchanged += 1;
          setItems((current) =>
            current.map((entry) =>
              entry.id === item.id ? { ...entry, blob: result.blob, result, error: null } : entry,
            ),
          );
        } catch (error) {
          failed += 1;
          setItems((current) =>
            current.map((entry) =>
              entry.id === item.id
                ? { ...entry, error: error instanceof Error ? t(error.message) : t("error.compression") }
                : entry,
            ),
          );
        }
      }
    } finally {
      setIsCompressing(false);
    }
    return { compressed, unchanged, failed };
  }

  async function downloadZip() {
    const ready = itemsRef.current.filter((item) => item.blob);
    if (!ready.length) throw new Error(t("error.noCompressedImages"));
    await downloadAsZip(ready, "imagenes-comprimidas.zip");
  }

  function downloadOne(item) {
    if (item.blob) downloadBlob(item.blob, item.outputName);
  }

  return {
    items,
    isCompressing,
    addFiles,
    removeItem,
    clearItems,
    compressAll,
    downloadZip,
    downloadOne,
  };
}
