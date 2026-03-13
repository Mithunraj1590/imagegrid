"use client";

import { useCallback, useRef, useState } from "react";
import UploadTab from "./UploadTab";
import GridTab from "./GridTab";

export type TabId = "upload" | "grid";

export default function ImageDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("upload");
  const [images, setImages] = useState<string[]>([]);
  const printRef = useRef<HTMLDivElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files?.length) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    setImages((current) => {
      const next = [...current];
      for (let i = 0; i < list.length; i++) {
        next.push(URL.createObjectURL(list[i]));
      }
      return next;
    });
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages((prev) => {
      const url = prev[index];
      URL.revokeObjectURL(url);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const clearAll = useCallback(() => {
    images.forEach(URL.revokeObjectURL);
    setImages([]);
  }, [images]);

  const navItems: { id: TabId; label: string }[] = [
    { id: "upload", label: "Upload & View" },
    { id: "grid", label: "A4 Grid" },
  ];

  return (
    <div className="min-h-screen bg-zinc-100">
      {/* Left sidebar navigation - fixed */}
      <aside className="fixed left-0 top-0 z-20 flex h-screen w-56 flex-col border-r border-zinc-200 bg-white print:hidden">
        <div className="border-b border-zinc-200 px-4 py-4">
          <h1 className="text-lg font-semibold text-zinc-800">Image Grid</h1>
        </div>
        <nav className="flex-1 p-2">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`mb-1 w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                activeTab === id
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="border-t border-zinc-200 p-3">
          <p className="text-xs text-zinc-500">
            {images.length} image{images.length !== 1 ? "s" : ""}
          </p>
        </div>
      </aside>

      {/* Right content area */}
      <main className="ml-56 min-h-screen min-w-0 px-6 py-6 print:ml-0 print:p-0 print:py-0">
        {activeTab === "upload" && (
          <UploadTab
            images={images}
            onFiles={handleFiles}
            onRemove={removeImage}
            onClearAll={clearAll}
          />
        )}
        {activeTab === "grid" && (
          <GridTab images={images} printRef={printRef} />
        )}
      </main>
    </div>
  );
}
