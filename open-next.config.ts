import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serve prerendered pages from the build output instead of re-rendering them on
// every request. This cache is read-only: pages refresh when you redeploy.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
