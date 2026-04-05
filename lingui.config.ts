import { defineConfig } from "@lingui/conf";

export default defineConfig({
	locales: ["en", "ur", "ru"],
	sourceLocale: "en",
	catalogs: [
		{
			path: "src/renderer/src/locales/{locale}/messages",
			include: ["src/renderer"],
		},
	],
	format: "po",
	compileNamespace: "es",
});
