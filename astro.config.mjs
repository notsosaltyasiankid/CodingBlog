import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: 'https://alexbons.com',
  base: '/blog',
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },
});
