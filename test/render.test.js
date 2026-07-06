const test = require("node:test");
const assert = require("node:assert");
const { renderInstitutePage, renderNotFoundPage } = require("../api/render.js");

test("renderInstitutePage includes name, address, and description", () => {
  const html = renderInstitutePage({
    name: "Bedant Classes",
    city: "Gurugram",
    address: "123 MG Road, Gurugram",
    phone_public: "9999999999",
    email_public: "hi@example.com",
    description: "Chemistry tuition for Class 11-12",
    course_fee_display: "Rs 3000/month",
    color_scheme: "teal",
  });

  assert.ok(html.includes("Bedant Classes"));
  assert.ok(html.includes("123 MG Road, Gurugram"));
  assert.ok(html.includes("Chemistry tuition for Class 11-12"));
  assert.ok(html.includes("Rs 3000/month"));
});

test("renderInstitutePage inlines the resolved color preset's hex values", () => {
  const html = renderInstitutePage({
    name: "Test",
    city: "Delhi",
    address: "x",
    phone_public: "x",
    email_public: "x",
    description: "x",
    course_fee_display: "x",
    color_scheme: "maroon",
  });

  assert.ok(html.includes("#9F1239"));
});

test("renderInstitutePage includes required policy sections", () => {
  const html = renderInstitutePage({
    name: "Test",
    city: "Delhi",
    address: "x",
    phone_public: "x",
    email_public: "x",
    description: "x",
    course_fee_display: "x",
    color_scheme: "indigo",
  });

  assert.ok(html.includes("Refund"));
  assert.ok(html.includes("Terms"));
  assert.ok(html.includes("Privacy Policy"));
  assert.ok(html.includes("Grievance"));
});

test("renderNotFoundPage returns a plain not-set-up page", () => {
  const html = renderNotFoundPage();
  assert.ok(html.toLowerCase().includes("not"));
});

test("renderInstitutePage renders nullable fields as empty strings, not the literal 'null'", () => {
  const html = renderInstitutePage({
    name: "Bedant Classes",
    city: "Gurugram",
    address: null,
    phone_public: null,
    email_public: null,
    description: "Chemistry tuition for Class 11-12",
    course_fee_display: "Rs 3000/month",
    color_scheme: "teal",
  });

  assert.ok(!html.includes("null"));
  assert.ok(html.includes("<p>Address: </p>"));
  assert.ok(html.includes("<p>Phone: </p>"));
  assert.ok(html.includes("<p>Email: </p>"));
});
