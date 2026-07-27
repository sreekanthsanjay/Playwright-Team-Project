class products{
    constructor(page){
        this.searchTab = page.locator("#twotabsearchtextbox").nth(0);
        this.searchBtn = page.locator("#nav-search-submit-button");
        this.menFilter = page.locator("//span[text()='Men']");
    }

    async productSearch(page){
        await this.searchTab.fill("shoes");
        await this.searchBtn.click();
        await this.menFilter.click();
        let b1 = await page.locator("//input[@id='p_36/range-slider_slider-item_lower-bound-slider']").boundingBox();

    }
}
export default products;
