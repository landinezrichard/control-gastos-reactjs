import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { esmExternalRequirePlugin } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    esmExternalRequirePlugin(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
});
