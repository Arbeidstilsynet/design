// Renders the app in plain Node. Vite keeps dependencies external in SSR
// builds, so Node resolves the installed packages like a server would.
import { renderToString } from "react-dom/server";
import { App } from "./app.js";

console.error = (...args: unknown[]) => {
  throw new Error(args.map(String).join(" "));
};

const html = renderToString(<App />);

const expected = [
  'class="at-header',
  'class="ds-button"',
  'data-color="korall"',
  'class="ds-alert"',
  'class="at-filepicker',
];
const missing = expected.filter((part) => !html.includes(part));
if (missing.length > 0) {
  throw new Error(`SSR output is missing ${missing.join(", ")}:\n${html}`);
}
console.log(`SSR rendered ${html.length} characters`);
