import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="is-loading">
      <Head />
      <body className="antialiased is-loading">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
