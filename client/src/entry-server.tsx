import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export { pages, notFoundMeta, headTags } from "./lib/seo";
export { answers, ANSWER_CATEGORIES } from "./lib/answers";

export function render(url: string) {
  return renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>,
  );
}
