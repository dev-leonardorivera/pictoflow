import { useEffect, useRef, useState } from "react";
import { DEFAULT_FORMAT, FORMATS } from "../constants/formats.js";
import { convertImage } from "../services/imageConverter.js";
import { downloadAsZip, downloadBlob } from "../services/downloadService.js";
import { useTranslation } from "../i18n/LanguageContext.jsx";

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function baseName(filename) {
  return filename.replace(/\.[^.]+$/, "") || "imagen";
}

function createOutputNames(items, extension) {
  const names = new Map();
  return items.map((item) => {
    const name = baseName(item.file.name);
    const count = names.get(name) || 0;
    names.set(name, count + 1);
    return {
      ...item,
      outputName: `${name}${count ? `-${count + 1}` : ""}.${extension}`,
    };
  });
}

export function useImageConverter() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [format, setFormat] = useState(DEFAULT_FORMAT);
  const [isConverting, setIsConverting] = useState(false);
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
    const valid = selected.filter((file) => file.type.startsWith("image/"));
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
        outputName: "",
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

  function changeFormat(nextFormat) {
    setFormat(nextFormat);
    setItems((current) =>
      current.map((item) => ({ ...item, blob: null, outputName: "", error: null })),
    );
  }

  async function convertAll() {
    if (!itemsRef.current.length || isConverting) return { converted: 0, failed: 0 };
    const { extension } = FORMATS[format];
    const initialItems = createOutputNames(itemsRef.current, extension);
    setItems(initialItems.map((item) => ({ ...item, blob: null, error: null })));
    setIsConverting(true);

    let converted = 0;
    let failed = 0;
    try {
      for (const item of initialItems) {
        try {
          const blob = await convertImage(item.file, format);
          converted += 1;
          setItems((current) =>
            current.map((entry) => (entry.id === item.id ? { ...entry, blob, error: null } : entry)),
          );
        } catch (error) {
          failed += 1;
          setItems((current) =>
            current.map((entry) =>
              entry.id === item.id
                ? { ...entry, error: error instanceof Error ? t(error.message) : t("error.conversion") }
                : entry,
            ),
          );
        }
      }
    } finally {
      setIsConverting(false);
    }
    return { converted, failed };
  }

  async function downloadZip() {
    const converted = itemsRef.current.filter((item) => item.blob);
    if (!converted.length) throw new Error(t("error.noConvertedImages"));
    await downloadAsZip(converted, "imagenes-convertidas.zip");
  }

  function downloadOne(item) {
    if (item.blob) downloadBlob(item.blob, item.outputName);
  }

  return {
    items,
    format,
    isConverting,
    addFiles,
    removeItem,
    clearItems,
    changeFormat,
    convertAll,
    downloadZip,
    downloadOne,
  };
}
