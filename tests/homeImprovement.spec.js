import { test, expect } from "@playwright/test";
import HomeImprovement from "../login_POM/homeImprovement.page";

test("search kitchenware", async ({ browser }) => {
  const page = await browser.newPage();
  const searchKWPrd = new HomeImprovement(page);
  const brand = await searchKWPrd.searchKitchenware(page);
  console.log(brand);
  await expect.soft(brand).toContain("10X");
});
test.only("Read Review", async({page}) => {
    let rReview = new HomeImprovement(page);
    let review = await rReview.readReview(page);
    await expect(review).toContain("Great");
})