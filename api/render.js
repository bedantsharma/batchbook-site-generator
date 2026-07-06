const { COLOR_PRESETS, DEFAULT_PRESET } = require("./colorPresets.js");

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInstitutePage(institute) {
  const colors = COLOR_PRESETS[institute.color_scheme] || DEFAULT_PRESET;
  const name = escapeHtml(institute.name);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${name}</title>
<style>
  :root {
    --primary: ${colors.primary};
    --accent: ${colors.accent};
    --background: ${colors.background};
  }
  body { font-family: system-ui, sans-serif; background: var(--background); color: #1a1a1a; margin: 0; padding: 0; }
  header { background: var(--primary); color: white; padding: 2rem 1.5rem; }
  main { max-width: 720px; margin: 0 auto; padding: 1.5rem; }
  h1 { margin: 0; }
  section { margin-bottom: 2rem; }
  h2 { color: var(--primary); border-bottom: 2px solid var(--accent); padding-bottom: 0.25rem; }
  .fee { font-weight: bold; color: var(--accent); }
</style>
</head>
<body>
<header><h1>${name}</h1><p>${escapeHtml(institute.city)}</p></header>
<main>
  <section>
    <h2>About</h2>
    <p>${escapeHtml(institute.description)}</p>
    <p class="fee">Fee: ${escapeHtml(institute.course_fee_display)}</p>
  </section>
  <section>
    <h2>Contact</h2>
    <p>Address: ${escapeHtml(institute.address)}</p>
    <p>Phone: ${escapeHtml(institute.phone_public)}</p>
    <p>Email: ${escapeHtml(institute.email_public)}</p>
  </section>
  <section>
    <h2>Refund &amp; Cancellation Policy</h2>
    <p>Fees paid for a given month are non-refundable once classes for that month have begun. Refund requests made before the first class of a month will be processed within 7 business days.</p>
  </section>
  <section>
    <h2>Terms &amp; Conditions</h2>
    <p>Enrollment is confirmed on receipt of payment. Course schedules may be adjusted with prior notice to enrolled students.</p>
  </section>
  <section>
    <h2>Privacy Policy</h2>
    <p>Student and parent contact information is used solely for enrollment, attendance, and fee communication, and is never sold or shared with third parties.</p>
  </section>
  <section>
    <h2>Grievance Redressal</h2>
    <p>For any complaint or concern, contact us directly at the phone number or email above. We aim to respond within 2 business days.</p>
  </section>
</main>
</body>
</html>`;
}

function renderNotFoundPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Site not found</title></head>
<body>
<h1>This site is not set up yet.</h1>
<p>If you're the institute owner, contact BatchBook support.</p>
</body>
</html>`;
}

module.exports = { renderInstitutePage, renderNotFoundPage };
