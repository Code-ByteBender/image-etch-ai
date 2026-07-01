import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Trash2, Clock, FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getHistory, clearHistory, downloadImage, HistoryItem } from "@/lib/remove-bg";
import { BeforeAfter } from "./before-after";

export function History() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const history = getHistory();
    setItems(history);
  };

  const handleDownload = (item: HistoryItem) => {
    try {
      downloadImage(item.processedImageUrl, `snapcut-${item.fileName.replace(/\.[^.]+$/, "")}.png`);
      toast.success("Download started!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to download");
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear all history?")) {
      clearHistory();
      setItems([]);
      setSelectedId(null);
      toast.success("History cleared");
    }
  };

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-border bg-card p-12 text-center"
      >
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Clock className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">No history yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your processed images will appear here. Upload an image to get started!
        </p>
      </motion.div>
    );
  }

  const selectedItem = items.find((i) => i.id === selectedId);

  return (
    <div className="space-y-6">
      {selectedItem && (
        <motion.div
          key={selectedItem.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="space-y-4 rounded-3xl border border-border bg-background/70 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">{selectedItem.fileName}</h3>
              <p className="text-sm text-muted-foreground">
                {new Date(selectedItem.timestamp).toLocaleString()}
              </p>
            </div>
            <Button
              size="sm"
              className="bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95"
              onClick={() => handleDownload(selectedItem)}
            >
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </div>
          <BeforeAfter
            before={selectedItem.originalImageUrl}
            after={selectedItem.processedImageUrl}
            className="aspect-[4/3] md:aspect-[16/10]"
          />
        </motion.div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">All Results ({items.length})</h3>
          {items.length > 0 && (
            <Button size="sm" variant="ghost" onClick={handleClearHistory} className="text-destructive hover:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" /> Clear
            </Button>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedId(item.id === selectedId ? null : item.id)}
              className={`group relative overflow-hidden rounded-xl border-2 transition-all ${
                item.id === selectedId
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/60"
              }`}
            >
              <div className="aspect-square bg-checker">
                <img
                  src={item.processedImageUrl}
                  alt={item.fileName}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
                <FileImage className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <p className="truncate text-xs font-medium text-white">{item.fileName}</p>
                <p className="text-xs text-white/70">
                  {new Date(item.timestamp).toLocaleDateString()}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
