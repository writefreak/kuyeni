"use client";

import { useEffect, useState } from "react";
import { Trash2, Upload } from "lucide-react";

interface PreviewImage {
  id: string;
  url: string;
  isObjectUrl: boolean;
}

interface ImageUploaderProps {
  initialImages: string[];
}

export default function ImageUploader({ initialImages }: ImageUploaderProps) {
  const [previews, setPreviews] = useState<PreviewImage[]>(() =>
    initialImages.map((url, index) => ({
      id: `initial-${index}`,
      url,
      isObjectUrl: false,
    })),
  );

  useEffect(() => {
    return () => {
      for (const item of previews) {
        if (item.isObjectUrl) {
          URL.revokeObjectURL(item.url);
        }
      }
    };
  }, [previews]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const added: PreviewImage[] = Array.from(files).map((file, idx) => ({
      id: `upload-${Date.now()}-${idx}-${file.name}`,
      url: URL.createObjectURL(file),
      isObjectUrl: true,
    }));

    setPreviews((prev) => [...prev, ...added]);
    event.target.value = "";
  }

  function handleRemove(id: string) {
    setPreviews((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.isObjectUrl) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter((item) => item.id !== id);
    });
  }

  return (
    <div className="space-y-3">
      <label
        htmlFor="product-images-input"
        className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-bg-secondary hover:bg-bg-primary p-6 text-center cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-text-primary/20"
      >
        <Upload className="h-5 w-5 text-text-secondary" />
        <span className="text-sm font-semibold text-text-primary">
          Select product images
        </span>
        <span className="text-xs text-text-muted">
          Local preview only. Choose one or more picture files from your device.
        </span>
        <input
          id="product-images-input"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>

      {previews.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {previews.map((item, index) => (
            <div
              key={item.id}
              className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-bg-secondary"
            >
              <img
                src={item.url}
                alt={`Product preview ${index + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label={`Remove image ${index + 1}`}
                onClick={() => handleRemove(item.id)}
                className="absolute top-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-surface border border-border text-text-primary hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
