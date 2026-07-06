const { renderInstitutePage, renderNotFoundPage } = require("./render.js");

function extractSlug(host) {
  if (!host) return null;
  const hostname = host.split(":")[0];
  const parts = hostname.split(".");
  // e.g. "bedants-tuition.batchbook.in" -> "bedants-tuition"
  // Anything not matching the 3-label *.batchbook.in shape (e.g. bare
  // "batchbook.in", "localhost", or a Vercel preview URL) has no valid slug.
  if (parts.length !== 3) return null;
  return parts[0];
}

module.exports = async function handler(req, res) {
  const slug = extractSlug(req.headers.host);
  const apiBase = process.env.BATCHBOOK_API_BASE_URL;

  if (!slug || !apiBase) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(renderNotFoundPage());
    return;
  }

  let apiResponse;
  try {
    apiResponse = await fetch(`${apiBase}/public/institute/${encodeURIComponent(slug)}`);
  } catch (err) {
    res.statusCode = 502;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(renderNotFoundPage());
    return;
  }

  if (!apiResponse.ok) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(renderNotFoundPage());
    return;
  }

  let institute;
  try {
    institute = await apiResponse.json();
  } catch (err) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(renderNotFoundPage());
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(renderInstitutePage(institute));
};
