import type { WindowOverlayTheme } from "@shared/types/window";
import type { BrowserWindow, IpcMain } from "electron";

const WINDOW_OVERLAY_HEIGHT = 46;

const windowChannels = {
  setOverlayTheme: "window:set-overlay-theme",
} as const;

const getOverlayColors = (
  theme: WindowOverlayTheme
): { color: string; symbolColor: string } => {
  if (theme === "dark") {
    return {
      color: "#171717",
      symbolColor: "#fafafa",
    };
  }

  return {
    color: "#fafafa",
    symbolColor: "#0a0a0a",
  };
};

export const registerWindowIpcHandlers = (
  ipcMain: IpcMain,
  getMainWindow: () => BrowserWindow | null
): void => {
  ipcMain.removeHandler(windowChannels.setOverlayTheme);

  ipcMain.handle(
    windowChannels.setOverlayTheme,
    (_event, rawTheme: unknown) => {
      if (rawTheme !== "dark" && rawTheme !== "light") {
        throw new Error("Window overlay theme is invalid.");
      }

      const mainWindow = getMainWindow();

      if (!mainWindow || mainWindow.isDestroyed()) {
        return;
      }

      if (process.platform !== "win32") {
        return;
      }

      const overlayColors = getOverlayColors(rawTheme);

      mainWindow.setTitleBarOverlay({
        color: overlayColors.color,
        height: WINDOW_OVERLAY_HEIGHT,
        symbolColor: overlayColors.symbolColor,
      });
    }
  );
};
