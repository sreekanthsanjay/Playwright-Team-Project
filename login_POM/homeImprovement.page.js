class HomeImprovement {
  constructor(page) {
    this.page = page;
    this.homeImprovementTab = page.getByRole("link", { name: "Home Improvement" });
    this.kitchenCarouselItem = page.locator("//img[@alt='Kitchen']");
    this.priceRange = page.locator("//span[contains(text(),'₹1,000')]").nth(0);
    this.safetySecurity = page.locator("//span[contains(text(),'Safety & Security')]");
    this.camera = page.locator("//img[contains(@alt,'Qubo Smart')]").nth(0);
    this.review = page.locator("//div[@class='_Y3Itd_relative_1SChh']").nth(0); 
  }

  async searchKitchenware(page) {
    await page.goto("https://www.amazon.in/ref=nav_signin");
    await this.homeImprovementTab.click();
    await this.kitchenCarouselItem.hover();
    await this.kitchenCarouselItem.click();
    await this.priceRange.click();

    //let context = this.page.context();
    let [newPage] = await Promise.all([
      page.waitForEvent("popup"),
      this.page.locator("//span[contains(text(),'BL-9876 Flexible Neck')]").nth(0).click()
    ]);
    await newPage.waitForLoadState();
    let imgEle = newPage.locator("//img[contains(@alt,'BL-9876 Flexible Neck')]").nth(0);
    await imgEle.screenshot({ path: "screenshots/kw.png" });
    await newPage.waitForSelector("//span[text()='10X']",{state:"visible"});
    await newPage.locator("//span[text()='10X']").nth(0).scrollIntoViewIfNeeded();
    let brand = await newPage.locator("//span[text()='10X']").nth(0).textContent();
    return brand;
  }
  async readReview(page){
    await page.goto("https://www.amazon.in/ref=nav_signin");
    await this.homeImprovementTab.click();
    await this.kitchenCarouselItem.hover();
    await this.kitchenCarouselItem.click();
    await this.safetySecurity.click();
    await this.camera.click();
    //await page.pause();
    let review = await this.review.innerText();
    return review;
  }
}

export default HomeImprovement