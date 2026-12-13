import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { existsSync } from "node:fs";
import { destinations } from "../src/data/destinations";
import { tours } from "../src/data/tours";
import { articles } from "../src/data/blog";
import { calculatePrice } from "../src/utils/pricing";
import { dateKey, parseDate } from "../src/utils/format";

const pages = [
  ["/", "Explore the World."],
  ["/destinations", "Find your somewhere."],
  ["/destinations/bali", "Bali. Stay a little longer."],
  ["/tours", "Go beyond the ordinary."],
  ["/tours/bali-escape", "Bali, Beyond the Ordinary"],
  ["/booking/bali-escape", "Make this journey yours."],
  ["/experiences", "Follow what moves you."],
  ["/about", "A world worth exploring."],
  ["/blog", "Stories for a more curious world."],
  ["/blog/the-art-of-slow-travel", "The art of slowing down in Bali"],
  ["/contact", "Where are you dreaming of going?"],
  ["/faq", "Good questions. Thoughtful answers."],
];

test("complete datasets, local photos, and safe date and price calculations", async () => {
  expect(destinations).toHaveLength(18);
  expect(tours).toHaveLength(18);
  expect(articles).toHaveLength(12);
  for (const destination of destinations) {
    expect(destination.gallery.length).toBeGreaterThanOrEqual(3);
    expect(existsSync(`public${destination.image}`)).toBeTruthy();
    for (const image of destination.gallery) expect(existsSync(`public${image.src}`)).toBeTruthy();
  }
  for (const tour of tours) {
    expect(tour.itinerary).toHaveLength(tour.duration);
    expect(destinations.some((destination) => destination.id === tour.destinationId)).toBeTruthy();
  }
  const estimate = calculatePrice(tours[0], {
    adults: 2,
    children: 1,
    room: "premium",
    extras: ["transfer", "dinner", "photography"],
  });
  expect(estimate).toEqual({
    adultSubtotal: 2380,
    childRate: 714,
    childSubtotal: 714,
    roomSubtotal: 180,
    extrasSubtotal: 425,
    total: 3699,
  });
  expect(dateKey(parseDate("2030-12-20")!)).toBe("2030-12-20");
  expect(parseDate("2030-02-30")).toBeNull();
});

test("all twelve page types render without runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const titles = new Set<string>();
  for (const [path, heading] of pages) {
    await page.goto(path);
    await expect(page.locator("h1")).toContainText(heading);
    await expect(page).toHaveTitle(/Tripora Travel/);
    titles.add(await page.title());
    expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    ).toBeTruthy();
  }
  expect(titles.size).toBe(12);
  expect(errors).toEqual([]);
});

test("all dynamic destination, tour, and article routes resolve", async ({ page }) => {
  for (const destination of destinations) {
    await page.goto(`/destinations/${destination.id}`);
    await expect(page.locator("h1")).toContainText(destination.name);
  }
  for (const tour of tours) {
    await page.goto(`/tours/${tour.id}`);
    await expect(page.locator("h1")).toHaveText(tour.name);
  }
  for (const article of articles) {
    await page.goto(`/blog/${article.id}`);
    await expect(page.locator("h1")).toHaveText(article.title);
  }
});

test("destination search, region, country, category, pagination, and reset work", async ({
  page,
}) => {
  await page.goto("/destinations");
  await expect(page.locator(".detailed-destinations .destination-card")).toHaveCount(9);
  await page.getByRole("button", { name: "Page 2", exact: true }).click();
  await expect(page.locator(".detailed-destinations .destination-card").first()).toContainText(
    "Tokyo",
  );
  await page.getByRole("searchbox", { name: "Search destinations" }).fill("Kyoto");
  await expect(page.locator(".detailed-destinations .destination-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Clear filters", exact: true }).click();
  await page.getByLabel("Filter by country", { exact: true }).selectOption("Japan");
  await expect(page.locator(".detailed-destinations .destination-card")).toHaveCount(2);
  await page.getByRole("button", { name: "Europe", exact: true }).click();
  await expect(page.locator(".empty-state")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  await page.getByLabel("Filter by travel category", { exact: true }).selectOption("Honeymoon");
  await expect(page.locator(".detailed-destinations .destination-card")).toHaveCount(2);
});

test("tour filters, sorting, pagination, and grid/list view work together", async ({ page }) => {
  await page.goto("/tours");
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(6);
  await page.getByLabel("Sort tours").selectOption("price-asc");
  await expect(page.locator(".tour-results .tour-card").first()).toContainText(
    "A Taste of Bangkok",
  );
  await page.getByRole("button", { name: "List view", exact: true }).click();
  await expect(page.locator(".tour-list-card")).toHaveCount(6);
  await page.getByRole("button", { name: "Grid view", exact: true }).click();
  await page.getByRole("searchbox", { name: "Search tours" }).fill("Bali");
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(1);
  await page.getByRole("searchbox", { name: "Search tours" }).fill("");
  await page.getByLabel("Time to explore").selectOption("long");
  await page.getByLabel("Your budget").press("Home");
  for (let index = 0; index < 20; index++) await page.getByLabel("Your budget").press("ArrowRight");
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(1);
  await expect(page.locator(".tour-results .tour-card")).toContainText("Bali");
  await page.getByRole("button", { name: "Reset all filters" }).click();
  await page.getByRole("button", { name: "Page 2", exact: true }).click();
  await expect(page.locator(".tour-results .tour-card").first()).toContainText("Desert Dreams");
  await page.getByLabel("Journeys with special offers").check();
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(5);
});

test("saved journeys and theme survive reload, and the drawer is keyboard dismissible", async ({
  page,
}) => {
  await page.goto("/tours");
  await page.getByRole("button", { name: "Save this trip", exact: true }).first().click();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Open saved trips, 1 saved" }).click();
  await expect(page.getByRole("dialog")).toContainText("Bali, Beyond the Ordinary");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Open saved trips, 1 saved" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Remove from saved trips" }).click();
  await expect(page.getByRole("dialog")).toContainText("Your next story is out there.");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
});

test("gallery opens, advances with keyboard, and restores scrolling on close", async ({ page }) => {
  await page.goto("/destinations/bali");
  await page.getByRole("button", { name: "View Bali photo 1 fullscreen" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const first = await page.getByRole("dialog").locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog").locator("img")).not.toHaveAttribute("src", first!);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});

test("homepage search carries date and travelers through to the planner", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Where to?", { exact: true }).fill("Bali");
  await page.locator("#home-travel-date").fill("Dec 20, 2030");
  await page.locator("#home-travel-date").press("Tab");
  await page.getByRole("button", { name: "2 travelers", exact: true }).click();
  await page.getByRole("button", { name: "Increase children", exact: true }).click();
  await page.getByRole("button", { name: "All set", exact: true }).click();
  await page.getByRole("button", { name: "Find my journey" }).click();
  await expect(page).toHaveURL(/date=2030-12-20/);
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(1);
  await page.getByRole("link", { name: "View details of Bali, Beyond the Ordinary" }).click();
  await page.getByRole("link", { name: "Make this journey yours" }).click();
  await expect(page.locator("#booking-date")).toHaveValue("Dec 20, 2030");
  await expect(page.getByTestId("booking-total")).toHaveText("$3,094");
});

test("booking calculates child prices, room upgrades, extras, and downloads an honest demo", async ({
  page,
}) => {
  const outgoing: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") outgoing.push(request.url());
  });
  await page.goto("/booking/bali-escape");
  await expect(page.getByTestId("booking-total")).toHaveText("$2,380");
  await page.getByRole("button", { name: "Continue to your details" }).click();
  await expect(page.locator("#booking-date")).toBeVisible();
  await page.locator("#booking-date").fill("Dec 20, 2030");
  await page.locator("#booking-date").press("Tab");
  await page.getByRole("button", { name: "Increase children", exact: true }).click();
  await page.getByRole("radio", { name: /Premium room/ }).check();
  await page.getByRole("checkbox", { name: /Private airport transfers/ }).check();
  await page.getByRole("checkbox", { name: /A taste of somewhere new/ }).check();
  await page.getByRole("checkbox", { name: /A personal photo session/ }).check();
  await expect(page.getByTestId("booking-total")).toHaveText("$3,699");
  await page.getByRole("button", { name: "Continue to your details" }).click();
  await page.getByLabel("Full name").fill("Alex Morgan");
  await page.getByLabel("Email address", { exact: false }).fill("alex@example.com");
  await page.getByLabel("Phone number").fill("+44 7700 900123");
  await page.getByRole("checkbox", { name: /I understand this is a demo/ }).check();
  await page.getByRole("button", { name: "Create demo itinerary" }).click();
  await expect(page.getByText("This is not a reservation.", { exact: true })).toBeVisible();
  await expect(page.getByTestId("booking-total")).toHaveText("$3,699");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download demo itinerary" }).click();
  expect((await downloadEvent).suggestedFilename()).toBe("tripora-bali-demo.txt");
  expect(outgoing).toEqual([]);
  const storage = await page.evaluate(() => JSON.stringify(localStorage));
  expect(storage).not.toContain("alex@example.com");
  await page.getByRole("button", { name: "Edit this demo itinerary" }).click();
  await expect(page.getByRole("radio", { name: /Premium room/ })).toBeChecked();
});

test("booking group limits sanitize invalid URL preferences", async ({ page }) => {
  await page.goto("/booking/bali-escape?adults=999&children=999&date=2020-01-01");
  await expect(page.getByRole("button", { name: "Increase adults", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Increase children", exact: true })).toBeDisabled();
  await expect(page.locator("#booking-date")).toHaveValue("");
  await expect(page.getByTestId("booking-total")).toHaveText("$9,520");
  await page.getByRole("button", { name: "Decrease adults", exact: true }).click();
  await page.getByRole("button", { name: "Increase children", exact: true }).click();
  await expect(page.getByRole("button", { name: "Increase children", exact: true })).toBeDisabled();
});

test("contact validates and confirms without sending a message", async ({ page }) => {
  const outgoing: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") outgoing.push(request.url());
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Preview your enquiry" }).click();
  await expect(page.locator(".contact-success")).toHaveCount(0);
  await page.getByLabel("Your name").fill("Alex Morgan");
  await page.getByLabel("Email address").fill("alex@example.com");
  await page.getByLabel("What brings you here?").selectOption("A journey enquiry");
  await page.getByLabel("Your kind of travel").selectOption("Adventure");
  await page
    .getByLabel("A little about your plans")
    .fill("We would love to explore Bali for a week with our family.");
  await page.getByRole("button", { name: "Preview your enquiry" }).click();
  await expect(page.getByText("No message has been sent.", { exact: true })).toBeVisible();
  expect(outgoing).toEqual([]);
  await page.getByRole("button", { name: "Try another demo enquiry" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("");
});

test("journal search, category filters, pagination, and sharing work", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/blog");
  await page.getByRole("button", { name: "Page 2", exact: true }).click();
  await expect(page.locator(".journal-listing .blog-card")).toHaveCount(6);
  await page.getByRole("searchbox", { name: "Search articles" }).fill("Kyoto");
  await expect(page.locator(".journal-listing .blog-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Clear filters", exact: true }).click();
  await page.getByRole("button", { name: "Travel Tips", exact: true }).click();
  await expect(page.locator(".journal-listing .blog-card")).toHaveCount(3);
  await page.goto("/blog/the-art-of-slow-travel");
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByRole("button", { name: "Link copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "/blog/the-art-of-slow-travel",
  );
});

test("FAQ search and categorized accordions work", async ({ page }) => {
  await page.goto("/faq");
  await page.getByRole("button", { name: "Payments", exact: true }).click();
  await expect(page.locator(".faq-item")).toHaveCount(3);
  await page.getByRole("button", { name: "Will I be charged for a demo booking?" }).click();
  await expect(page.getByRole("region")).toContainText("Never.");
  await page.getByRole("button", { name: "Will I be charged for a demo booking?" }).click();
  await expect(page.getByRole("region")).toHaveCount(0);
  await page
    .getByRole("searchbox", { name: "Search frequently asked questions" })
    .fill("not-a-real-query");
  await expect(page.locator(".empty-state")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  await expect(page.locator(".faq-item")).toHaveCount(18);
});

test("testimonial carousel and newsletter demo respond", async ({ page }) => {
  await page.goto("/");
  const before = await page.locator(".testimonial-stage blockquote").textContent();
  await page.getByRole("button", { name: "Next testimonial" }).click();
  await expect(page.locator(".testimonial-stage blockquote")).not.toHaveText(before!);
  await page.getByRole("button", { name: "Previous testimonial" }).click();
  await expect(page.locator(".testimonial-stage blockquote")).toHaveText(before!);
  await page.getByLabel("Email address", { exact: true }).fill("reader@example.com");
  await page.getByRole("button", { name: "Preview newsletter signup" }).click();
  await expect(page.getByText("Demo complete. No subscription was created.")).toBeVisible();
});

test("mobile navigation, filters, and every page have no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Tours", exact: true })
    .click();
  await expect(page).toHaveURL("/tours");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  await page.getByRole("button", { name: "Toggle tour filters" }).click();
  await page.getByLabel("Your travel style", { exact: true }).selectOption("Honeymoon");
  await expect(page.locator(".tour-results .tour-card")).toHaveCount(2);
  for (const [path] of pages) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `Overflow on ${path}`,
    ).toBeTruthy();
  }
});

test("invalid routes show a useful recovery screen", async ({ page }) => {
  for (const path of [
    "/no-such-page",
    "/destinations/no-such-place",
    "/tours/no-such-tour",
    "/booking/no-such-tour",
    "/blog/no-such-story",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toContainText("Let's find your way back.");
    await expect(page.getByRole("link", { name: "Back to somewhere beautiful" })).toHaveAttribute(
      "href",
      "/",
    );
  }
});

test("key page types have no serious or critical accessibility violations", async ({ page }) => {
  for (const path of ["/", "/tours", "/booking/bali-escape", "/contact", "/faq"]) {
    await page.goto(path);
    await page.waitForTimeout(700);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(
      serious.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => node.target),
      })),
      path,
    ).toEqual([]);
  }
});

test("dark theme maintains accessible contrast across every page type", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  for (const [path] of pages) {
    await page.goto(path);
    await page.waitForTimeout(400);
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations
        .filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))
        .map((violation) => violation.id),
      path,
    ).toEqual([]);
  }
});

test("experience collections and animated statistics reflect the editable data", async ({
  page,
}) => {
  await page.goto("/experiences?style=Honeymoon#explore");
  await expect(page.locator("h1")).toContainText("Honeymoon");
  await expect(page.locator(".tour-card")).toHaveCount(2);
  await page.getByRole("button", { name: "Explore every style" }).click();
  await expect(page.locator("h1")).toHaveText("Follow what moves you.");
  await page.goto("/about");
  await page.locator(".about-stats").scrollIntoViewIfNeeded();
  await expect(page.locator(".stat strong")).toHaveText(["18", "18", "8", "1"]);
});

test("compact mobile popovers and legal dialogs remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/");
  await page.locator("#home-travel-date").click();
  await expect(page.locator(".react-datepicker")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "2 travelers", exact: true }).click();
  await expect(page.getByRole("group", { name: "Traveler counts" })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("group", { name: "Traveler counts" })).toHaveCount(0);
  await page.getByRole("button", { name: "Privacy & demo data", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("Your data, in this demo.");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Template terms", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("Editable license placeholder");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
});
