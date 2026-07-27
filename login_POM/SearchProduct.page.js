import { expect } from "@playwright/test"

class SearchProduct {
  constructor(page) {
    this.page = page
    this.searchBox = page.locator('//input[@id="twotabsearchtextbox"]')
    this.searchBtn = page.locator('//input[@id="nav-search-submit-button"]')
  }

  async goto() {
    await this.page.goto("https://www.amazon.in/")
  }

  async searchProduct(product) {
    await this.searchBox.fill(product)
    await this.searchBtn.click()
  }

  async verifyresult() {
    await expect(this.page).toHaveURL(/amazon\.in\/s/)
    await this.page
      .locator('div[data-component-type="s-search-result"]')
      .first()
      .waitFor({ state: "visible" })
  }

  async openfirstproduct(searchTerm) {
    const pagePromise = this.page.context().waitForEvent('page')

    const matchingProduct = this.page
      .locator('div[data-component-type="s-search-result"]:not(:has(span:has-text("Sponsored")))')
      .filter({ hasText: new RegExp(searchTerm, 'i') })
      .first()
      .locator('a[href*="/dp/"]')
      .first()

    await matchingProduct.click()
    const newpage = await pagePromise
    await newpage.locator('span#productTitle').waitFor({ state: "visible" })
    return newpage
  }
  async getProductDetail(newpage) {
    const title = await newpage.locator('span#productTitle').innerText()
    return title.trim()
  }
  async validateProduct(newpage, searchTerm) {
    const title = await this.getProductDetail(newpage)
    console.log("Search Term:", searchTerm)
    console.log("Product Title:", title)
    expect(title.toLowerCase()).toContain(searchTerm.toLowerCase())
  }
  async sortByPriceLowToHigh() {
  await this.page.locator('#s-result-sort-select').selectOption({ label: 'Price: Low to High' })
  await this.page.waitForTimeout(3000)
}
 async getAllPrices() {
  const priceLocators = this.page.locator('span.a-price-whole')
  const count = await priceLocators.count()
  const prices = []

  for (let i = 0; i < count; i++) {
    const text = await priceLocators.nth(i).innerText()
    const price = parseInt(text.replace(/,/g, ''))
    if (!isNaN(price)) prices.push(price)
  }

  return prices
}
  }



export default SearchProduct