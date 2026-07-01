/**
 * SnapCut AI — n8n webhook client.
 *
 * Sends image in binary format to n8n Production Webhook URL.
 * The webhook should accept binary image data (application/octet-stream)
 * and return JSON: { url: string }.
 */

export const WEBHOOK_URL =
  "https://yogrishi14.app.n8n.cloud/webhook/remove%20background";

export interface RemoveBgResponse {
  success: boolean;
  processedImage?: string;
  error?: string;
}

export interface HistoryItem {
  id: string;
  originalImageUrl: string;
  processedImageUrl: string;
  timestamp: number;
  fileName: string;
}

interface N8nResponse {
  url: string;
}

const HISTORY_KEY = "snapcut-history";

export function addToHistory(item: HistoryItem): void {
  try {
    const history = getHistory();
    history.unshift(item); // Add to beginning
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50))); // Keep last 50
  } catch (err) {
    console.error("Failed to save to history:", err);
  }
}

export function getHistory(): HistoryItem[] {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("Failed to load history:", err);
    return [];
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (err) {
    console.error("Failed to clear history:", err);
  }
}

export async function removeBackground(file: File, onProgress?: (p: number) => void): Promise<RemoveBgResponse> {
  if (!WEBHOOK_URL) {
    throw new Error(
      "Webhook URL not configured.",
    );
  }

  // Read file as binary data
  const fileBuffer = await file.arrayBuffer();

  // XHR is used to get real upload progress events.
  return new Promise<RemoveBgResponse>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", WEBHOOK_URL);
    xhr.responseType = "json";
    
    // Set header to indicate binary image data
    xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");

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
      const data = (xhr.response ?? {}) as N8nResponse;
      if (!data.url) {
        reject(new Error("Processing failed: no URL in response"));
        return;
      }
      resolve({
        success: true,
        processedImage: data.url,
      });
    };

    // Send binary data
    xhr.send(fileBuffer);
  });
}

export function downloadImage(url: string, filename = "snapcut-result.png") {
  try {
    const xhr = new XMLHttpRequest();
    xhr.responseType = "blob";
    xhr.onload = () => {
      const blob = xhr.response;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);
    };
    xhr.onerror = () => {
      throw new Error("Failed to download image");
    };
    xhr.open("GET", url);
    xhr.send();
  } catch (err) {
    console.error("Download error:", err);
    throw err;
  }
}