import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If deploying to GitHub Pages at https://<user>.github.io/<repo>/,
// uncomment and set base to '/<repo>/' — otherwise leave as '/'.
export default defineConfig({
  plugins: [react()],
  // base: "/saudi-youth-lens/",
});
