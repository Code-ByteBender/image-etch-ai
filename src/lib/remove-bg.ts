/**
 * SnapCut AI — n8n webhook client.
 *
 * Set VITE_N8N_WEBHOOK_URL in your env to your n8n Production Webhook URL.
 * The webhook should accept a multipart/form-data POST with field `image`
 * and return JSON: { success: boolean, processedImage: string, error?: string }.
 */

export const WEBHOOK_URL =
  (import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined) ?? "";

export interface RemoveBgResponse {
  success: boolean;
  processedImage?: string;
  error?: string;
}

export async function removeBackground(file: File, onProgress?: (p: number) => void): Promise<RemoveBgResponse> {
  if (!WEBHOOK_URL) {
    throw new Error(
      "Webhook not configured. Set VITE_N8N_WEBHOOK_URL to your n8n webhook URL.",
    );
  }

  const form = new FormData();
  form.append("image", file, file.name);
  form.append("filename", file.name);

  // XHR is used to get real upload progress events.
  return new Promise<RemoveBgResponse>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", WEBHOOK_URL);
    xhr.responseType = "json";

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onerror = () => reject(new Error("Network error contacting webhook"));
    xhr.ontimeout = () => reject(new Error("Webhook timed out"));

    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        reject(new Error(`Webhook returned ${xhr.status}`));
        return;
      }
      const data = (xhr.response ?? {}) as RemoveBgResponse;
      if (!data.success || !data.processedImage) {
        reject(new Error(data.error ?? "Processing failed"));
        return;
      }
      resolve(data);
    };

    xhr.send(form);
  });
}

export function downloadImage(url: string, filename = "snapcut-result.png") {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}