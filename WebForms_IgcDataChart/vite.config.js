import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    build: {
        outDir: path.resolve(__dirname, "Scripts/dist"),
        emptyOutDir: true,
        rollupOptions: {
            input: path.resolve(__dirname, "main.js"),
            output: {
                entryFileNames: "app.js",
                format: "es"
            }
        }
    }
});