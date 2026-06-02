# vite-plugin-html-minify

`html-minifier-terser` plugin for vite.

## Usage

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { htmlMinifyPlugin } from "vite-plugin-html-minify";

export default defineConfig({
  // ...
  plugins: [
    // ...
    htmlMinifyPlugin(),
  ],
  // ...
});
```
