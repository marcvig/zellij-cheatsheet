import { defineWranglerConfig } from "wrangler/experimental-config";

// Read by `cf`, which uses Wrangler to bundle this site. Worker settings live in cloudflare.config.ts.
export default defineWranglerConfig({
	assetsDirectory: "public",
});
