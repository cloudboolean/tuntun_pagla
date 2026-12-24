import { StrictMode } from "react";
import { prerender } from "react-dom/static";
export { pageSource } from "./App";
import { StaticRouter } from "react-router-dom";
import { App } from "./App";
import { getAppBasePath } from "./utils/assetUrl";

export { routes, redirects, notFound } from "./seo/routes";
export { renderHead } from "./seo/head";
export { SITE_CONFIG as site } from "./data/site";
export { SERVICES as services } from "./data/services";
export { CASE_STUDIES as projects } from "./data/portfolio";
export { FAQS as faqs } from "./data/faqs";

export const basePath = getAppBasePath();

export async function render(path: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter basename={basePath} location={basePath + path.slice(1)}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { onError(error) { throw error; } },
  );
  return new Response(prelude).text();
}
