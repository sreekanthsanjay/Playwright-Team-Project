//import {test,expect} from "../customFixtures/searchFixture.js"
import {test,expect} from "../customFixtures/pomManager"
import testdata from "../testData.json"

test("Search Product", async({pomManager,page}) =>{
    await page.goto("https://www.amazon.in/ref=nav_signin");
    let category = testdata.category;
    let title = await pomManager.productValid.searchProduct(category,page);
    await expect(title).toContain(title);
})

test.only("Verify if Search results are available",async({pomManager,page}) =>{
    await page.goto("https://www.amazon.in/ref=nav_signin");
    let category = testdata.category;
    await pomManager.productValid.searchProduct(category,page);
    let resultsCount = await pomManager.productValid.verifyResultsVisible(page);
    await expect(resultsCount).toBeGreaterThanOrEqual(1);
})

test("Verify Puma brand shoes are availabe", async({pomManager,page}) => {
    await page.goto("https://www.amazon.in/ref=nav_signin");
    let category = testdata.category;
    let brand = testdata.brand;
    await pomManager.productValid.searchProduct(category,page);
    let brandRes = await pomManager.productValid.verifyBrand(brand,page);
    await expect(brandRes).toBeGreaterThanOrEqual(1);
})

test("Verify user can search using Product name", async({pomManager,page}) => {
    await page.goto("https://www.amazon.in/ref=nav_signin");
    let productName = testdata.productName;
    let brandRes = await pomManager.productValid.searchProductByName(productName,page);
    await expect(brandRes).toBeGreaterThanOrEqual(1);
})