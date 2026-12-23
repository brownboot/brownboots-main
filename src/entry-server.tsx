import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Writable } from "node:stream";
import { AppShell } from "./App";
import "./index.css";

type HelmetContext = {
  helmet?: {
    title: { toString(): string };
    priority: { toString(): string };
    meta: { toString(): string };
    link: { toString(): string };
    script: { toString(): string };
  };
};

function renderToStringAsync(url: string, helmetContext: HelmetContext): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
    });

    writable.on("finish", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    writable.on("error", reject);

    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppShell />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(writable);
        },
        onError(error) {
          reject(error);
        },
      },
    );
  });
}

export async function render(url: string) {
  const helmetContext: HelmetContext = {};
  const html = await renderToStringAsync(url, helmetContext);
  const helmet = helmetContext.helmet;

  return {
    html,
    head: helmet
      ? [
          helmet.title.toString(),
          helmet.priority.toString(),
          helmet.meta.toString(),
          helmet.link.toString(),
          helmet.script.toString(),
        ]
          .filter(Boolean)
          .join("\n")
      : "",
  };
}
