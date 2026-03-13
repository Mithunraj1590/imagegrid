"use client";

const ACCEPT = "image/*";

type Props = {
  images: string[];
  onFiles: (files: FileList | null) => void;
  onRemove: (index: number) => void;
  onClearAll: () => void;
};

export default function UploadTab({
  images,
  onFiles,
  onRemove,
  onClearAll,
}: Props) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  return (
    <div className="mx-auto max-w-6xl">
      <div
        className="rounded-xl border-2 border-dashed border-zinc-300 bg-white p-8 transition-colors hover:border-zinc-400"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <label className="flex cursor-pointer flex-col items-center gap-2 text-zinc-600">
          <span className="text-5xl">📷</span>
          <span className="text-lg font-medium">Drop images here or click to browse</span>
          <span className="text-sm">Any number of images supported</span>
          <input
            type="file"
            accept={ACCEPT}
            multiple
            onChange={handleInputChange}
            className="sr-only"
          />
        </label>
      </div>

      {images.length > 0 && (
        <>
          <div className="mt-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-800">
              Uploaded images ({images.length})
            </h2>
            <button
              type="button"
              onClick={onClearAll}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
            >
              Clear all
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {images.map((url, i) => (
              <div
                key={`${url}-${i}`}
                className="group relative aspect-square overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100"
              >
                <img
                  src={url}
                  alt={`Upload ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onRemove(i)}
                  className="absolute right-2 top-2 rounded bg-black/60 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label="Remove image"
                >
                  Remove
                </button>
                <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
                  #{i + 1}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
