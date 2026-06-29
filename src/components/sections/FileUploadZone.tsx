import { useState, type ChangeEvent } from "react";
import { UploadCloud, FileCheck2, X } from "lucide-react";

interface FileUploadZoneProps {
  label: string;
  hint?: string;
}

export function FileUploadZone({ label, hint }: FileUploadZoneProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (files && files[0]) setFileName(files[0].name);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1.5">{label}</label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`relative rounded-xl border-2 border-dashed transition-colors duration-200
          ${isDragging ? "border-primary bg-primary/5" : "border-border bg-white"}
          ${fileName ? "border-secondary/40 bg-secondary/5" : ""}`}
      >
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label={label}
        />
        <div className="flex flex-col items-center justify-center text-center px-4 py-8 pointer-events-none">
          {fileName ? (
            <>
              <FileCheck2 size={26} className="text-secondary mb-2" />
              <p className="text-sm font-medium text-ink truncate max-w-full">{fileName}</p>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setFileName(null);
                }}
                className="pointer-events-auto mt-2 text-xs text-ink-faint hover:text-red-500 flex items-center gap-1"
              >
                <X size={12} /> Remove
              </button>
            </>
          ) : (
            <>
              <UploadCloud size={26} className="text-ink-faint mb-2" />
              <p className="text-sm font-medium text-ink">Drag a file here or click to browse</p>
              {hint && <p className="text-xs text-ink-faint mt-1">{hint}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
