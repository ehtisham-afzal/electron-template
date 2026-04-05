import type { ElectronAPI } from "@electron-toolkit/preload";
import type { TodoApi } from "@shared/types/todo";
import type { WindowApi } from "@shared/types/window";

declare global {
  interface Window {
    api: {
      todo: TodoApi;
      window: WindowApi;
    };
    electron: ElectronAPI;
  }
}
