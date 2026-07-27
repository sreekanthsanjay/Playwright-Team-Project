// tests/searchProduct.spec.js
import { test, expect } from "@playwright/test"
import SearchProduct from "../login_POM/SearchProduct.page"

let search

test.describe.serial('Amazon search tests', () => {
  test.beforeEach(async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    search = new SearchProduct(page)
    await search.goto()
  })

  test('TC-01 search iphone', async ({ page }) => {
    await search.searchProduct('iphone')
    await search.verifyresult()
    const newpage = await search.openfirstproduct('iphone')
    await search.validateProduct(newpage, 'iphone')
  })

  test('TC-02 search laptop', async ({ page }) => {
    await search.searchProduct('laptop')
    await search.verifyresult()
    const newpage = await search.openfirstproduct('laptop')
    await search.validateProduct(newpage, 'laptop')
  })
  test.only('TC-03 verify sort by price Low to High',async({page}) => {
    await search.searchProduct('laptop')
    await search.verifyresult()
    await search.sortByPriceLowToHigh()
    const prices  =await search.getAllPrices()
    const sortedPrices = [...prices].sort((a, b) => a - b)
  })
})