self.onmessage = async ({ data }) => {
  try {
    self.postMessage({ type: "status", message: "Loading Python runtime…" });
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.js");
    const pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/",
    });

    self.fetch = () => Promise.reject(new Error("Network access is unavailable in Python scripts."));
    self.XMLHttpRequest = undefined;
    self.WebSocket = undefined;
    self.EventSource = undefined;
    self.WebTransport = undefined;
    self.RTCPeerConnection = undefined;
    self.BroadcastChannel = undefined;
    self.importScripts = undefined;

    self.postMessage({ type: "status", message: "Running Python script…" });
    pyodide.FS.writeFile("/input.json", JSON.stringify(data.pages));
    pyodide.runPython(
      'import sys\nsys.argv = ["script.py", "/input.json", "/output.json"]',
    );
    await pyodide.runPythonAsync(data.script);

    if (!pyodide.FS.analyzePath("/output.json").exists) {
      throw new Error("Script did not write the result to sys.argv[2] (/output.json).");
    }
    const output = pyodide.FS.readFile("/output.json", { encoding: "utf8" });
    self.postMessage({ type: "result", output });
  } catch (error) {
    self.postMessage({
      type: "error",
      message: error instanceof Error ? error.message : String(error),
    });
  }
};
