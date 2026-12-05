// Author: Vulcan CodeWorks
// The development proxy lets the browser call /api without hardcoding
// localhost:4000 in every component or introducing a CORS workaround.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:4000"
    }
  }
});
