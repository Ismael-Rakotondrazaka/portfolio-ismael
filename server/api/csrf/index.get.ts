// A fresh token for the visitor's cookie: the one in the page's meta tag is stale when the
// visitor first opened a prerendered page, since that token was made at build time.
export default defineEventHandler(event => {
  setResponseHeader(event, 'cache-control', 'no-store');
  return { token: event.context.csrfToken as string };
});
