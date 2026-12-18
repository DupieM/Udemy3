import react from '@vitejs/plugin-react'
import { resolve } from 'path/win32'
import { defineConfig } from 'vite'
import postCssNesting from 'postcss-nesting';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2023',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        another: resolve(__dirname, 'another-route/index.html')
      }
    }
  },
  css: {
    postcss: {
      plugins: [postCssNesting()]
    }
  }
})


// export default defineConfig((args) => {
//   const { command, mode } = args;
//   if (command === 'serve') {
//     return {
//       plugins: [react()],
//       base: "production.url",
//     }
//   } else {
//     return {
//       plugins: [react()],
//     }
//   }
// })
