class login{
    constructor(page){
        this.username = page.locator("//input[@id='ap_email_login']");
        this.continueBtn = page.locator("//span[@id='continue']");
        this.password = page.locator("//input[@id='ap_password']");
        this.signInBtn = page.locator("//input[@id='signInSubmit']");
        this.forgotPassword = page.getByRole("link",{name:"Forgot password?"});
        this.profileIcon = page.locator("//span[contains(text(),'Hello')]");
        this.logoutBtn = page.locator("//span[contains(text(),'Sign Out')]");
    }
    async login(username,password,page){
        await this.username.fill(username);
        await this.continueBtn.click();
        await this.password.fill(password);
        await this.signInBtn.click();
    }
    async login_emptyCredentials(page){
        await this.username.fill("");
        await this.continueBtn.click();
        //await this.password.fill("");
        //await this.signInBtn.click();
    }
    async login_forgotPassword(username,page){
        await this.username.fill(username);
        await this.continueBtn.click();
        await this.forgotPassword.click();
    }
    async logout(page){
        await this.profileIcon.hover();
        await this.logoutBtn.click();
    }
}
export default login

 