import Markdown from "react-markdown";
import { readFileSync } from "node:fs";
export default function Resources() {
  return (
    <>
      <a href="https://nextjs.org/docs/app">App Router documentation ↗</a>
      <Markdown>{readFileSync("TROUBLESHOOTING.md", "utf8")}</Markdown>
    </>
  );
}
