export class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginbtn = '//div[normalize-space(text())="Log in"]';
        this.mobileInput = '//input[@type="tel"]';
    }

    async login(mobileNumber) {
        await this.page.click(this.loginbtn);
        await this.page.fill(this.mobileInput, String(mobileNumber));
        //await this.page.waitForTimeout(30000); 
    }
} 