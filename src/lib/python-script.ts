import type { Page } from "@/store/editor";

type WorkerMessage =
  | { type: "status"; message: string }
  | { type: "result"; output: string }
  | { type: "error"; message: string };

export async function runPythonScript(
  script: string,
  pages: Page[],
  onStatus: (message: string) => void,
  signal: AbortSignal,
): Promise<Page[]> {
  if (typeof Worker === "undefined") {
    throw new Error("Python scripts require a browser with Web Worker support.");
  }
  if (!script.trim()) {
    throw new Error("Enter a Python script before running it.");
  }
  if (signal.aborted) {
    throw new Error("Python script cancelled.");
  }

  const worker = new Worker("/python-script-worker.js");

  return new Promise<Page[]>((resolve, reject) => {
    let settled = false;
    const timeout = window.setTimeout(
      () => finish(() => reject(new Error("Python script timed out after 120 seconds."))),
      120_000,
    );

    const finish = (complete: () => void) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      signal.removeEventListener("abort", abort);
      worker.terminate();
      complete();
    };

    const abort = () => finish(() => reject(new Error("Python script cancelled.")));
    signal.addEventListener("abort", abort, { once: true });

    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const message = event.data;
      if (message.type === "status") {
        onStatus(message.message);
        return;
      }
      if (message.type === "error") {
        finish(() => reject(new Error(message.message)));
        return;
      }

      try {
        const output: unknown = JSON.parse(message.output);
        if (
          !Array.isArray(output) ||
          output.length === 0 ||
          output.some(
            (page) =>
              !page ||
              typeof page !== "object" ||
              !Array.isArray((page as { elements?: unknown }).elements),
          )
        ) {
          throw new Error("Python output must be a non-empty array of slides with elements.");
        }
        finish(() => resolve(output as Page[]));
      } catch (error) {
        finish(() =>
          reject(error instanceof Error ? error : new Error("Python output is not valid JSON.")),
        );
      }
    };

    worker.onerror = (event) =>
      finish(() => reject(new Error(event.message || "Python worker failed.")));
    worker.postMessage({ script, pages });
  });
}
