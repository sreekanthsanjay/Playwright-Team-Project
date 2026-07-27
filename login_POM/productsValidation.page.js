class productsValidation{
    constructor(page){
        this.searchBox = page.locator("//input[@placeholder='Search Amazon.in']");
        this.submitIcon = page.locator("//input[@type='submit']");
        this.results = page.locator("//div[@role='listitem']");
        //this.brandChkbox = page.locator(`//span[@class='a-size-base a-color-base a-text-bold' and text()='${brandName}']`);
        this.brandResults = page.locator("//span[@class='a-size-base-plus a-color-base' and text()='PUMA']");
        this.nikeResults = page.locator("//span[text()='Nike Mens Downshifter 14 Running Shoes']");
    }
    async searchProduct(category,page){
        await this.searchBox.fill(category);
        await this.submitIcon.click();
        await page.waitForLoadState("domcontentloaded")
        let title = await page.title();
        return title;
    }
    async verifyResultsVisible(page){
        let results = await this.results.all();
        let resCount = await results.length;
        return await resCount;
    }
    async verifyBrand(brandName,page){
        await page.locator(`//span[@class='a-size-base a-color-base' and text()='${brandName}']`).click();
        await page.waitForLoadState("domcontentloaded");
        let brandResults = await this.brandResults.all();
        let resCount = await brandResults.length;
        return resCount;
    }
    async searchProductByName(productName,page){
        await this.searchBox.fill(productName);
        await this.submitIcon.click();
        await page.waitForLoadState("domcontentloaded");
        let results = await this.nikeResults.all();
        let resCount = results.length;
        return resCount;
    }

}

export default productsValidation;