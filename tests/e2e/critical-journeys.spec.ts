import { expect, test } from "playwright/test";

test("home identifies Perttos Digital and links to selected work", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("link", { name: "Perttos Digital home" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Build what's next. Grow what matters.",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "View Selected Work" }).click();

  await expect(page).toHaveURL("/work");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Results built around real business goals.",
    }),
  ).toBeVisible();
});

test("work lists, filters, and opens projects with responsive galleries", async ({
  page,
}) => {
  await page.goto("/work");

  const projectHeadings = page.locator("main article h2");
  await expect(projectHeadings).toHaveCount(7);

  await page.getByRole("button", { name: "Web Apps" }).click();
  await expect(projectHeadings).toHaveCount(5);
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Client Account Mobile App",
    }),
  ).toHaveCount(0);

  await page.getByRole("button", { name: "Mobile Apps" }).click();
  await expect(projectHeadings).toHaveCount(2);
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Pastor Tibi Peters Online Mobile App",
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Web Apps" }).click();
  const projectLink = page
    .getByRole("link", {
      name: "Benue Subeb Data Capture Tool - BSDC",
      exact: true,
    });
  await Promise.all([
    page.waitForURL("**/work/bsdc"),
    projectLink.click(),
  ]);

  await expect(page).toHaveURL("/work/bsdc");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Benue Subeb Data Capture Tool - BSDC",
    }),
  ).toBeVisible();

  const desktopViews = page.getByRole("button", { name: "Desktop Views" });
  const mobileViews = page.getByRole("button", {
    name: "Mobile Responsive Views",
  });

  await expect(desktopViews).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("img", {
      name: "Benue Subeb Data Capture Tool - BSDC desktop screenshot 1",
    }),
  ).toBeVisible();

  await mobileViews.click();
  await expect(mobileViews).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("img", {
      name: "Benue Subeb Data Capture Tool - BSDC mobile screenshot 1",
    }),
  ).toBeVisible();

  await desktopViews.click();
  await expect(desktopViews).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("img", {
      name: "Benue Subeb Data Capture Tool - BSDC desktop screenshot 1",
    }),
  ).toBeVisible();
});

test("blog lists the published insight", async ({ page }) => {
  await page.goto("/blog");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Ideas for building and growing online.",
    }),
  ).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(1);
  await expect(
    page.getByRole("link", {
      name: "A Practical Guide to Increasing Ecommerce Conversions",
    }),
  ).toHaveAttribute(
    "href",
    "/blog/increasing-ecommerce-conversions",
  );
});

test("contact validates empty inquiries and accepts a valid lead", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send project inquiry" }).click();

  await expect(page.getByText("Please enter your full name.")).toBeVisible();
  await expect(
    page.getByText("Please enter a valid email address."),
  ).toBeVisible();
  await expect(page.getByText("Please choose a service.")).toBeVisible();
  await expect(page.getByText("Please choose a budget range.")).toBeVisible();
  await expect(
    page.getByText("Please provide at least 20 characters about your project."),
  ).toBeVisible();

  await page.getByLabel("Full name").fill("Taylor Example");
  await page.getByLabel("Work email").fill("taylor@example.com");
  await page.getByLabel("Service needed").selectOption("web-mobile-app");
  await page.getByLabel("Estimated budget").selectOption("5000-15000");
  await page
    .getByLabel("Tell us about your project")
    .fill("We need a responsive web app to manage client projects.");
  await page.getByRole("button", { name: "Send project inquiry" }).click();

  await expect(page.locator('main p[role="status"]')).toHaveText(
    "Thank you! Your inquiry has been received.",
  );
});
