// oxlint-disable-next-line t3code/no-global-process-runtime -- Reject unsupported desktop hosts before the Electron and Effect runtimes load.
if (process.platform !== "darwin" || process.arch !== "arm64") {
  throw new Error("This personal desktop build requires macOS on Apple Silicon (arm64).");
}

require("./compileCache.cjs");
require("./main.cjs");
