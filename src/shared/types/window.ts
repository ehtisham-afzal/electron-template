export type WindowOverlayTheme = "dark" | "light";

export interface WindowApi {
  setOverlayTheme(theme: WindowOverlayTheme): Promise<void>;
}
