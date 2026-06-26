import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Loader2, Download, RotateCcw, Sparkles, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { removeBackground, downloadImage, WEBHOOK_URL } from "@/lib/remove-bg";
import { BeforeAfter } from "./before-after";

const ACCEPT = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
const MAX_MB = 12;

type Status = "idle" | "uploading" | "processing" | "done" | "error";

export function UploadZone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);

  const reset = useCallback(() => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setResultUrl(null);
    setStatus("idle");
    setProgress(0);
  }, [previewUrl]);

  const handleFile = useCallback(async (f: File) => {
    if (!ACCEPT.includes(f.type)) {
      toast.error("Unsupported format. Use PNG, JPG, or WEBP.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      toast.error(`File too large. Max ${MAX_MB}MB.`);
      return;
    }
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
    setResultUrl(null);
    setProgress(0);
    setStatus("uploading");

    try {
      const res = await removeBackground(f, (p) => {
        setProgress(p);
        if (p >= 100) setStatus("processing");
      });
      setResultUrl(res.processedImage!);
      setStatus("done");
      toast.success("Background removed!");
    } catch (err) {
      setStatus("error");
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files?.[0];
      if (f) void handleFile(f);
    },
    [handleFile],
  );

  return (
    <div className="w-full">
      {!WEBHOOK_URL && (
        <div className="mb-4 rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Heads up:</span>{" "}
          Set <code className="rounded bg-background px-1 py-0.5">VITE_N8N_WEBHOOK_URL</code> to your
          n8n production webhook URL to enable processing.
        </div>
      )}

      <AnimatePresence mode="wait">
        {status === "idle" && (
          <motion.div
            key="drop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={`group relative grid cursor-pointer place-items-center overflow-hidden rounded-3xl border-2 border-dashed p-10 text-center transition-all sm:p-16 ${
                dragOver
                  ? "border-primary bg-primary/5 scale-[1.01]"
                  : "border-border bg-card hover:border-primary/60 hover:bg-primary/5"
              }`}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-soft opacity-60" />
              <div className="relative flex flex-col items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand text-white shadow-elegant">
                  <UploadCloud className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                    Drop your image here
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    or click to browse — PNG, JPG, JPEG, WEBP up to {MAX_MB}MB
                  </p>
                </div>
                <Button className="bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95">
                  <ImageIcon className="mr-2 h-4 w-4" /> Choose Image
                </Button>
              </div>
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPT.join(",")}
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleFile(f);
                  e.target.value = "";
                }}
              />
            </div>
          </motion.div>
        )}

        {(status === "uploading" || status === "processing") && previewUrl && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
          >
            <div className="grid gap-0 md:grid-cols-2">
              <div className="relative bg-checker">
                <img src={previewUrl} alt="Uploaded preview" className="h-full max-h-[420px] w-full object-contain" />
              </div>
              <div className="flex flex-col items-center justify-center gap-5 p-8 text-center">
                <div className="relative grid h-16 w-16 place-items-center">
                  <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
                  <div className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-brand text-white shadow-elegant">
                    {status === "uploading" ? <UploadCloud className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {status === "uploading" ? "Uploading…" : "AI is removing the background…"}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {status === "uploading"
                      ? "Sending your image securely"
                      : "Crunching pixels — this usually takes a few seconds"}
                  </p>
                </div>
                <div className="w-full max-w-xs">
                  <Progress value={status === "uploading" ? progress : 100} className="h-2" />
                  <p className="mt-2 text-xs text-muted-foreground">
                    {status === "uploading" ? `${progress}%` : "Processing"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {status === "done" && previewUrl && resultUrl && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <BeforeAfter before={previewUrl} after={resultUrl} className="aspect-[4/3] md:aspect-[16/10]" />
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                className="bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95"
                onClick={() => downloadImage(resultUrl, `snapcut-${file?.name?.replace(/\.[^.]+$/, "") ?? "image"}.png`)}
              >
                <Download className="mr-2 h-4 w-4" /> Download Transparent PNG
              </Button>
              <Button size="lg" variant="outline" onClick={reset}>
                <RotateCcw className="mr-2 h-4 w-4" /> New Image
              </Button>
            </div>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            key="err"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="rounded-3xl border border-destructive/40 bg-destructive/5 p-8 text-center"
          >
            <Loader2 className="mx-auto h-6 w-6 text-destructive" />
            <h3 className="mt-3 text-lg font-semibold text-foreground">Processing failed</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Please try again with a different image.
            </p>
            <Button className="mt-4" onClick={reset}>Try again</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}