/** Pages answer with and without a trailing slash; one URL per page keeps Google from seeing duplicates. */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  if (url.pathname.length > 1 && url.pathname.endsWith("/") && !url.pathname.startsWith("/api/")) {
    return sendRedirect(event, url.pathname.replace(/\/+$/, "") + url.search, 301);
  }
});
