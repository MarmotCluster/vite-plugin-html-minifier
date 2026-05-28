// vite-plugin-html-minify.ts

import { minify } from "html-minifier-terser";

export interface HtmlMinifyOptions {
  minifyOptions?: Parameters<typeof minify>[1];
  filter?: (path: string) => boolean;
}

export function htmlMinifyPlugin(options: HtmlMinifyOptions = {}): any {
  const {
    filter,
    minifyOptions = {
      collapseWhitespace: true,
      removeComments: true,
      removeRedundantAttributes: true,
      removeEmptyAttributes: true,
      removeOptionalTags: true,
      useShortDoctype: true,
      minifyCSS: true,
      minifyJS: true,
    },
  } = options;

  return {
    name: "vite-plugin-html-minifier",

    enforce: "post",

    async generateBundle(_: any, bundle: any) {
      for (const fileName in bundle) {
        const chunk = bundle[fileName]!;

        if (chunk.type !== "asset") continue;
        if (!fileName.endsWith(".html")) continue;

        if (filter && !filter(fileName)) continue;

        const source =
          typeof chunk.source === "string"
            ? chunk.source
            : Buffer.from(chunk.source).toString("utf8");

        chunk.source = await minify(source, minifyOptions);
      }
    },
  };
}
