// /**@type {import('vite').UserConfig} */
import swc from "unplugin-swc";
import path from "node:path";
import type { UserConfig } from "vite";

const projectRoot = path.resolve(import.meta.dirname, "static");
const sourceRoot = path.resolve(import.meta.dirname, "src");

export default {
	root: projectRoot,
	base: "./",
	logLevel: "info",

	build: {
		assetsInlineLimit: 0,
		chunkSizeWarningLimit: 2000,
		outDir: "../dist",
	},
	assetsInclude: ["**/*.ttf"],

	server: {
		watch: {
			usePolling: true,
			interval: 100,
		},
		port: 3000,
	},

	plugins : [
		swc.vite()
	],

	resolve: {
		extensions: [".ts", ".js", ".json"],
		alias: {
			"@": sourceRoot,
		},
	},
} satisfies UserConfig;
