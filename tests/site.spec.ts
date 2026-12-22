import { test, expect } from "@playwright/test";

test.describe("portfolio motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the cloud intro fades away and sections enter once while scrolling", async ({
    page,
  }) => {
    await page.goto("/");
    const boot = page.locator(".boot");
    await expect(boot).toBeVisible();
    await expect(boot.locator(".boot-stages span")).toHaveText([
      "Build",
      "Test",
      "Deploy",
    ]);
    await expect(boot).toHaveClass(/loaded/);
    await expect(boot).toBeHidden();
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");

    const heading = page.locator("#about .heading");
    const scrollToHeading = () =>
      heading.evaluate((el) => {
        window.scrollBy({
          top: el.getBoundingClientRect().top - innerHeight + 80,
          behavior: "instant",
        });
      });
    await scrollToHeading();
    await expect(heading).not.toHaveCSS("transform", "none");
    await expect(heading).toHaveCSS("transform", "none");
    await expect(heading).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(heading).not.toBeInViewport();
    await scrollToHeading();
    await expect(heading).toBeInViewport();
    expect(await heading.evaluate((el) => el.getAnimations().length)).toBe(0);
  });

  test("direct section links skip the intro", async ({ page }) => {
    await page.goto("/#projects");
    await expect(page.locator(".boot")).not.toHaveAttribute("data-start");
    await expect(page.locator("#projects .heading")).toBeInViewport();
  });

  test("the static portfolio remains available if the app fails to load", async ({
    page,
  }) => {
    await page.route("**/assets/*.js", (route) => route.abort());
    await page.goto("/");
    await expect(page.locator(".boot")).toBeVisible();
    await expect(page.locator(".boot")).toBeHidden();
    await expect(page.locator("h1")).toBeVisible();
  });
});

test("section shortcuts, reading progress and return to top follow the page", async ({
  page,
}) => {
  await page.goto("/");
  const shortcuts = page.getByRole("navigation", { name: "Page sections" });
  const top = page.locator(".to-top");
  const progress = () =>
    page
      .locator(".progress")
      .evaluate((bar) => bar.getBoundingClientRect().width / innerWidth);
  await expect(top).toBeHidden();
  await shortcuts.getByRole("link", { name: "Projects" }).click();
  await expect(shortcuts.locator("[aria-current]")).toHaveText("Projects");
  await expect(page.locator("header nav [aria-current]")).toHaveText(
    "Projects",
  );
  await expect(top).toBeVisible();
  const before = await progress();
  expect(before).toBeGreaterThan(0);
  await page.locator("summary").first().click();
  await expect.poll(progress).toBeLessThan(before);
  await shortcuts.getByRole("link", { name: "Contact" }).click();
  await expect(shortcuts.locator("[aria-current]")).toHaveText("Contact");
  await expect.poll(progress).toBeCloseTo(1);
  await expect(top.locator("svg.reading-ring")).toHaveCSS(
    "stroke-dashoffset",
    "0px",
  );
  await top.click();
  await expect(top).toBeHidden();
  await expect.poll(progress).toBe(0);
});

for (const width of [320, 375, 820, 1440]) {
  test("portfolio at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator(".boot")).not.toHaveAttribute("data-start");
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    await expect(page.locator("h1")).toHaveText("Mohamed Thoufiq K");
    await expect(page.locator(".stage")).toHaveCount(6);
    await expect(page.locator(".pipeline")).toContainText("Pipeline demo");
    await expect(page.locator(".hero .primary")).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (width < 1001) await page.getByLabel("Navigation menu").click();
    await page.locator("nav").getByText("About").click();
    const field = page.getByLabel("Terminal command");
    await expect(page.getByRole("log")).toContainText("available commands:");
    await expect(page.locator(".help strong").first()).toHaveText("whoami");
    await expect(page.locator(".shell")).toHaveCSS(
      "background-color",
      "rgb(14, 23, 40)",
    );
    await field.fill("projects");
    await field.press("Enter");
    await expect(page.getByRole("log")).toContainText("SecureBank");
    await field.fill("certifications");
    await field.press("Enter");
    await expect(page.getByRole("log")).toContainText("DevOps Fundamentals");
    await expect(page.getByRole("log")).toContainText("Exam scheduled");
    await field.fill("help");
    await field.press("Enter");
    await expect(page.getByRole("log")).toContainText("open résumé");
    await field.fill("who");
    await field.press("Tab");
    await expect(field).toHaveValue("whoami");
    await field.press("Enter");
    await expect(page.getByRole("log")).toContainText("Mohamed");
    await field.press("ArrowUp");
    await expect(field).toHaveValue("whoami");
    await field.fill("clear");
    await field.press("Enter");
    await expect(page.getByRole("log")).not.toContainText("Mohamed");
    for (const detail of await page.locator("summary").all())
      await detail.click();
    await expect(page.locator("details[open]")).toHaveCount(4);
    await expect(page.locator("#architecture .diagram")).toHaveCount(3);
    await page.getByRole("button", { name: "Incident response" }).click();
    await expect(page.locator("#architecture .diagram")).toHaveCount(1);
    await page
      .locator("#architecture")
      .getByRole("button", { name: "Lambda" })
      .click();
    await expect(page.locator("#architecture p")).toContainText("Processes");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page.evaluate(
        () =>
          Array.from(document.links).filter(
            (a) => a.hash && !document.getElementById(a.hash.slice(1)),
          ).length,
      ),
    ).toBe(0);
    expect(
      (await page.request.get("/resume.pdf")).headers()["content-type"],
    ).toContain("application/pdf");
    expect(errors).toEqual([]);
  });
}

test("production HTML includes the profile before client scripts run", async ({
  request,
}) => {
  const response = await request.get("/");
  const html = await response.text();
  expect(html).toContain("<h1>Mohamed Thoufiq K</h1>");
  expect(html).toContain("SecureBank");
  expect(html).not.toContain("How this site ships");
  expect(html).not.toContain("feature-strip");
  expect(html).not.toContain("#devops");
  expect(html).toContain('href="/resume.pdf"');
});

test("links to the supplied profiles, public credential and project folders", async ({
  page,
}) => {
  await page.goto("/");
  const profile = "https://github.com/Mohamedthoufiq31";
  const repo = profile + "/AWS-Projects";
  for (const where of [".intro", "#contact"]) {
    await expect(
      page.locator(where).getByRole("link", { name: "GitHub", exact: true }),
    ).toHaveAttribute("href", profile);
    await expect(
      page.locator(where).getByRole("link", { name: "LinkedIn", exact: true }),
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/mohamed-thoufiq-3665ba255",
    );
  }
  await expect(page.locator(".all-projects")).toHaveAttribute("href", repo);
  const paths = [
    "securebank-3-tier-devops",
    "enterprise-aws-production-observability",
    "enterprise-cloud-devops-platform-main",
  ];
  for (const [i, path] of paths.entries())
    await expect(page.locator(".repo-link").nth(i)).toHaveAttribute(
      "href",
      repo + "/tree/main/" + path,
    );
  for (const entry of [".aws", ".person-name a"])
    await expect(page.locator(entry)).toHaveAttribute(
      "href",
      "https://www.credly.com/users/mohamed-thoufiq.def6d00e",
    );
  await expect(
    page.getByRole("link", { name: "Verify on Credly" }),
  ).toHaveAttribute(
    "href",
    "https://www.credly.com/badges/4d3b7dfc-8e91-420d-b9a3-d0f03155d5a8/public_url",
  );
  const cards = page.locator(".credentials article");
  await expect(cards.locator("h3")).toHaveText([
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "DevOps Fundamentals",
  ]);
  const ibm = cards.nth(2);
  await expect(ibm).toContainText("IBM Skills Network");
  await expect(ibm.getByRole("link")).toHaveAttribute(
    "href",
    "https://courses.slainstitute.skillsnetwork.site/certificates/059aa3e55b654139b3fd1545ff7ac432",
  );
  const scheduled = cards.nth(1);
  await expect(scheduled.locator(".aws-badge")).toHaveAttribute(
    "src",
    "/aws-clf.png",
  );
  await expect(scheduled).toContainText("Exam scheduled");
  await expect(scheduled.getByRole("link")).toHaveCount(0);
});
test("light default, persistent dark mode and keyboard search", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.keyboard.press("Control+k");
  const field = page.getByLabel("Search sections and links");
  await field.fill("Architecture");
  await field.press("Enter");
  await expect(page).toHaveURL(/#architecture$/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("clicking each AWS project card opens its GitHub folder", async ({
  page,
}) => {
  await page.route("https://github.com/**", (route) =>
    route.fulfill({ body: "GitHub" }),
  );
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (let i = 0; i < 3; i++) {
      await page.goto("/#projects");
      const card = page.locator(".project:has(.repo-link)").nth(i);
      const url = await card.locator(".repo-link").getAttribute("href");
      await card
        .locator(i === 1 ? "p" : "h3")
        .first()
        .click({ force: true });
      await expect(page).toHaveURL(url!);
    }
  }
});
