import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GripVertical, Plus, Trash2, Replace, Upload, ImageIcon, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export type ProductImage = {
  id: string;
  url: string;
  alt: string;
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const PLACEHOLDER_IMAGES: string[] = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=200&h=200&fit=crop",
];

export function generatePlaceholderImages(count: number): ProductImage[] {
  return Array.from({ length: count }, (_, i) => ({
    id: generateId(),
    url: PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length],
    alt: `Product image ${i + 1}`,
  }));
}

interface ImageManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: ProductImage[];
  onImagesChange: (images: ProductImage[]) => void;
  productTitle: string;
}

const ImageManager = ({ open, onOpenChange, images, onImagesChange, productTitle }: ImageManagerProps) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [replacingIdx, setReplacingIdx] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleDragStart = (idx: number) => {
    setDragIdx(idx);
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    setDragOverIdx(idx);
  };

  const handleDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) {
      setDragIdx(null);
      setDragOverIdx(null);
      return;
    }
    const updated = [...images];
    const [moved] = updated.splice(dragIdx, 1);
    updated.splice(idx, 0, moved);
    onImagesChange(updated);
    setDragIdx(null);
    setDragOverIdx(null);
    toast({ title: "Reordered", description: "Image order updated." });
  };

  const handleDragEnd = () => {
    setDragIdx(null);
    setDragOverIdx(null);
  };

  const handleFileDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
      if (!files.length) return;
      const newImages: ProductImage[] = files.map((f) => ({
        id: generateId(),
        url: URL.createObjectURL(f),
        alt: f.name,
      }));
      onImagesChange([...images, ...newImages]);
      toast({ title: "Added", description: `${files.length} image(s) added.` });
    },
    [images, onImagesChange, toast]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    if (replacingIdx !== null) {
      const file = files[0];
      const updated = [...images];
      updated[replacingIdx] = {
        ...updated[replacingIdx],
        url: URL.createObjectURL(file),
        alt: file.name,
      };
      onImagesChange(updated);
      setReplacingIdx(null);
      toast({ title: "Replaced", description: "Image replaced." });
    } else {
      const newImages: ProductImage[] = files.map((f) => ({
        id: generateId(),
        url: URL.createObjectURL(f),
        alt: f.name,
      }));
      onImagesChange([...images, ...newImages]);
      toast({ title: "Added", description: `${files.length} image(s) added.` });
    }
    e.target.value = "";
  };

  const removeImage = (idx: number) => {
    onImagesChange(images.filter((_, i) => i !== idx));
    toast({ title: "Removed", description: "Image removed." });
  };

  const startReplace = (idx: number) => {
    setReplacingIdx(idx);
    replaceInputRef.current?.click();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            Images — {productTitle}
          </DialogTitle>
        </DialogHeader>

        <div
          className="min-h-[120px] border-2 border-dashed border-border rounded-lg p-4 transition-colors hover:border-primary/40"
          onDragOver={(e) => {
            e.preventDefault();
            if (dragIdx === null) e.currentTarget.classList.add("border-primary", "bg-primary/5");
          }}
          onDragLeave={(e) => {
            if (dragIdx === null) e.currentTarget.classList.remove("border-primary", "bg-primary/5");
          }}
          onDrop={(e) => {
            e.currentTarget.classList.remove("border-primary", "bg-primary/5");
            if (dragIdx === null) handleFileDrop(e);
          }}
        >
          {images.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-muted-foreground">
              <Upload className="h-8 w-8" />
              <p className="text-sm">Drag & drop images here or click Add</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <div
                  key={img.id}
                  draggable
                  onDragStart={() => handleDragStart(idx)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDrop={() => handleDrop(idx)}
                  onDragEnd={handleDragEnd}
                  className={`relative group rounded-lg border overflow-hidden aspect-square transition-all cursor-grab active:cursor-grabbing ${
                    dragOverIdx === idx ? "ring-2 ring-primary scale-[1.02]" : "border-border"
                  } ${dragIdx === idx ? "opacity-40" : ""} ${idx === 0 ? "ring-2 ring-primary/30" : ""}`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  {idx === 0 && (
                    <span className="absolute top-1 left-1 bg-primary text-primary-foreground text-[10px] font-semibold px-1.5 py-0.5 rounded">
                      Main
                    </span>
                  )}
                  <div className="absolute top-1 left-1">
                    <GripVertical className="h-4 w-4 text-background drop-shadow opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors" />
                  <div className="absolute bottom-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startReplace(idx)}
                      className="p-1 rounded bg-background/80 hover:bg-background text-foreground"
                      title="Replace"
                    >
                      <Replace className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => removeImage(idx)}
                      className="p-1 rounded bg-background/80 hover:bg-destructive/90 hover:text-destructive-foreground text-foreground"
                      title="Remove"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground">
            {images.length} image{images.length !== 1 ? "s" : ""} · Drag to reorder · First image is main
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setReplacingIdx(null);
              fileInputRef.current?.click();
            }}
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Images
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileSelect}
        />
        <input
          ref={replaceInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ImageManager;
