import {test,expect} from "@playwright/test"
import testdata from "../testData.json"
import Login from "../login_POM/login.page"

test("products Search", async({page}) => {
    let url = testdata.url;
    // let username = testdata.username;
    // let password = testdata.password;
    await page.goto("https://www.amazon.in/ref=nav_signin");
    // let login = new Login(page);
    // await login.login(username,password);
    await page.locator("#twotabsearchtextbox").nth(0).fill("shoes");
    await page.locator("#nav-search-submit-button").click();
    await page.locator("//span[text()='Men']");
    let lower = await page.locator("//input[@id='p_36/range-slider_slider-item_lower-bound-slider']");
    let upper = await page.locator("//input[@id='p_36/range-slider_slider-item_upper-bound-slider']");
    await lower.evaluate((el) => {
    el.value = 26;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await upper.evaluate((el) => {
    el.value = 41;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    let slider = await page.locator("//div[@id='p_36/range-slider_slider-item']");
    await slider.screenshot({path:"C:/Users/Priya Raman/OneDrive/Desktop/Amazon Mock Project/Amazon_Automation/screenshots/slider.png"})
    });