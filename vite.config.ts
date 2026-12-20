import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // The built site is served from https://avingonzalesmarco187.github.io/Avin-Marco/
  // If you rename the repository, change this to match ('/<new-name>/').
  // `npm run dev` keeps using the plain localhost address; `npm run preview` matches GitHub.
  base: command === 'build' || isPreview ? '/Avin-Marco/' : '/',
  plugins: [react(), tailwindcss()],
}))
