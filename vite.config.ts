import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [dts({
    insertTypesEntry: true,
    outDir: 'dist/types',
  })],
  build: {
    lib: {
      entry: './src/main.ts',
      name: 'MyComponents',
      formats: ['es', 'umd', 'cjs'],
      fileName: (format, entryName) => {
        if (format === 'es') return `${entryName}.es.js`;
        if (format === 'cjs') return `${entryName}.cjs.js`;
        return `${entryName}.js`;
      },
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {},
      },
    },
  },
});
