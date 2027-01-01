import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/** Mọi trang dựng sẵn, đọc thẳng từ tệp tĩnh. Trang quản trị bấm Đăng thì dựng lại cả web (ADR-005). */
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
config.buildCommand = "npm run build:next";

export default config;
