import { useState, useRef, useCallback } from "react";
import { Upload, FileText, Image, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadBoxProps {
  accept: string;
  onFileSelect: (file: File) => void;
  title?: string;
  description?: string;
  maxSizeMB?: number;
  className?: string;
}

export default function UploadBox({
  accept,
  onFileSelect,
  title = "Upload File",
  description = "Drag & drop or click to upload",
  maxSizeMB = 10,
  className,
}: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isImageAccept = accept.includes("image");

  const handleFile = useCallback((file: File) => {
    setError(null);

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    setIsLoading(true);
    setSelectedFile(file);

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      setIsLoading(false);
    }

    onFileSelect(file);
  }, [maxSizeMB, onFileSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const clearFile = useCallback(() => {
    setSelectedFile(null);
    setPreview(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative rounded-xl border-2 border-dashed p-8 transition-all duration-200 cursor-pointer",
          isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
          selectedFile && "border-solid border-primary/30 bg-muted/30"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !selectedFile && inputRef.current?.click()}
        data-testid="upload-dropzone"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="hidden"
          data-testid="input-file-upload"
        />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-12 w-12 text-primary animate-spin" />
            <p className="mt-4 text-sm text-muted-foreground">Processing file...</p>
          </div>
        ) : selectedFile ? (
          <div className="flex flex-col items-center gap-4">
            {preview ? (
              <div className="relative">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-48 rounded-lg object-contain"
                  data-testid="img-preview"
                />
              </div>
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10">
                <FileText className="h-10 w-10 text-primary" />
              </div>
            )}
            <div className="text-center">
              <p className="font-medium text-foreground" data-testid="text-filename">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                clearFile();
              }}
              data-testid="button-clear-file"
            >
              <X className="h-4 w-4 mr-2" />
              Remove
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              {isImageAccept ? (
                <Image className="h-8 w-8 text-primary" />
              ) : (
                <Upload className="h-8 w-8 text-primary" />
              )}
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-foreground">{title}</p>
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Max file size: {maxSizeMB}MB
              </p>
            </div>
          </div>
        )}

        {error && (
          <p className="mt-4 text-center text-sm text-destructive" data-testid="text-upload-error">{error}</p>
        )}
      </div>
    </div>
  );
}
