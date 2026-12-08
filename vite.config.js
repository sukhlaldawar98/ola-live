import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Deploy the independent Ola Live app inside /olalive/ on the existing domain.
  base: "/olalive/"
});
