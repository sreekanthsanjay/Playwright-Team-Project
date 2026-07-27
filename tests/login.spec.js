import {test,expect} from "@playwright/test"
import testdata from "../testData.json"
import Login from "../login_POM/login.page"

test("Valid Login", {tag:"@smoke"}, async({page}) =>{
  let url = testdata.url;
  let username = testdata.username;
  let password = testdata.password;
  await page.goto(url);
  let login = new Login(page);
  await login.login(username,password);
})

test("Invalid Password", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    let password = testdata.wrongPassword1;
    await page.goto(url);
    let login = new Login(page);
    await login.login(username,password);
    let errMsg = await page.locator("//div[contains(text(),'password is incorrect')]");
    await expect(errMsg).toContainText("Your password is incorrect")
})

test("Empty Credentials", async({page}) =>{
    let url = testdata.url;
    let username = "";
    let password = "";
    await page.goto(url);
    let login = new Login(page);
    await login.login_emptyCredentials(page)
    let errMsg = await page.locator("//div[contains(text(),'Enter your mobile number or email')]");
    await expect(errMsg).toContainText("Enter your mobile number or email");
})

test("Empty Password", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    let password = "";
    await page.goto(url);
    let login = new Login(page);
    await login.login(username,password,page)
    let errMsg = await page.locator("//div[contains(text(),'Enter your password')]");
    await expect(errMsg).toContainText("Enter your password");
})
test("Empty Username", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    let password = "";
    await page.goto(url);
    let login = new Login(page);
    await login.login_emptyCredentials(page)
    let errMsg = await page.locator("//div[@id='empty-claim-alert']");
    await expect(errMsg).toContainText("Enter your mobile number or email");
})
test("Forgot Password", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    await page.goto(url);
    let login = new Login(page);
    await login.login_forgotPassword(username,page)
    let heading = await page.getByRole("heading",{name:/Password assistance/});
    await expect(heading).toContainText("Password assistance");
})
test("Logout", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    let password = testdata.password;
    await page.goto(url);
    let login = new Login(page);
    await login.login(username,password,page)
    await login.logout(page);
    let heading = await page.getByRole("heading",{name:/Sign in or create account/});
    await expect(heading).toContainText("Sign in or create account");
})
test("Session persistence", async({page}) =>{
    let url = testdata.url;
    let username = testdata.username;
    let password = testdata.password;
    await page.goto(url);
    let login = new Login(page);
    await login.login(username,password,page)
    await page.reload({waitUntil:"load"})
    let title = await page.title()
    await expect(title).toContain("Your Amazon.in");
    await login.logout(page);
})