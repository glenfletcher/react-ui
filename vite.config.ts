import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve",
    },
    plugins: [
        react(),
        tailwindcss(),
    ],
    build: {
        lib: {
            entry: resolve(import.meta.dirname, 'lib/index.ts'),
            formats: ["es"],
            fileName: "index",
        },
        rollupOptions: {
            external: ["react", "react-dom", "react/jsx-runtime", "lucide-react"],
        },
    },
});