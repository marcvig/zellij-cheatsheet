import { defineConfig, triggers } from "cf/config";

export default defineConfig({
	accountId: "bfa4711584d3d98cc3e1f036346dbdf6",
	worker: {
		name: "zellij-cheatsheet",
		compatibilityDate: "2025-09-27",
		observability: {
			enabled: true,
		},
		// Add domains and routes here, not in the dashboard: a deploy replaces the live list with this one.
		domains: ["zellijcheatsheet.dev"],
		triggers: [
			triggers.fetch({ pattern: "*.zellijcheatsheet.dev/*", zone: "zellijcheatsheet.dev" }),
		],
		// Defaults to false once a domain is set. Keep it on.
		workersDev: true,
		// Keep false: preview URLs also serve old versions, and some of those published the whole repo.
		previewUrls: false,
	},
});
