import { component$ } from "@builder.io/qwik";
import { type RequestHandler } from "@builder.io/qwik-city";

/**
 * Legacy route — the portfolio is now the site's main page at `/`.
 * Permanently redirect old `/portfolio` links.
 */
export const onGet: RequestHandler = async ({ redirect }) => {
  throw redirect(308, "/");
};

export default component$(() => null);
