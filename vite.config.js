// Vite is the tool that runs and builds our React project.
// This file just tells Vite to understand React code (JSX).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
