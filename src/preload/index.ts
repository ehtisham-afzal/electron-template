import { electronAPI } from "@electron-toolkit/preload";
import type { TodoApi } from "@shared/types/todo";
import type { WindowApi } from "@shared/types/window";
import { contextBridge, ipcRenderer } from "electron";

const api = {
  todo: {
    add: (title: string) =>
      ipcRenderer.invoke("todo:add", title) as ReturnType<TodoApi["add"]>,
    clearCompleted: () =>
      ipcRenderer.invoke("todo:clear-completed") as ReturnType<
        TodoApi["clearCompleted"]
      >,
    list: () => ipcRenderer.invoke("todo:list") as ReturnType<TodoApi["list"]>,
    remove: (id: string) =>
      ipcRenderer.invoke("todo:remove", id) as ReturnType<TodoApi["remove"]>,
    toggle: (id: string) =>
      ipcRenderer.invoke("todo:toggle", id) as ReturnType<TodoApi["toggle"]>,
  },
  window: {
    setOverlayTheme: (theme) =>
      ipcRenderer.invoke("window:set-overlay-theme", theme) as ReturnType<
        WindowApi["setOverlayTheme"]
      >,
  },
} satisfies { todo: TodoApi; window: WindowApi };

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  // @ts-expect-error (define in dts)
  window.electron = electronAPI;
  // @ts-expect-error (define in dts)
  window.api = api;
}
