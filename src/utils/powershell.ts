import { execFile } from "node:child_process";

const TIMEOUT_MS = 10_000;

export function runPowerShell(script: string): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-Command", script],
      { timeout: TIMEOUT_MS, windowsHide: true },
      (error, stdout, stderr) => {
        if (error) {
          reject(new Error(`PowerShell error: ${error.message}\n${stderr}`));
        } else {
          resolve(stdout.trim());
        }
      }
    );
  });
}
