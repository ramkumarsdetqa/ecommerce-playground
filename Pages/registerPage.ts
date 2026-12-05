import {Locator, Page} from '@playwright/test';
export default class RegisterPage{

    readonly page : Page;
    readonly agreeCheckBox: Locator 

    constructor(page: Page){
        this.page = page;
        this.agreeCheckBox = page.locator('.form-check-input').nth(1);

    }

    async enterFirstName(firstName: string){
        await this.page.locator("#input-firstname").fill(firstName);
    }

    async enterLastName(lastName: string){
        await this.page.locator("#input-lastname").fill(lastName);
    }

    async enterEmailAddress(email: string){
        await this.page.locator("#input-email").fill(email);
    }

    async enterPassword(password: string){
        await this.page.locator("#input-password").fill(password)
    }

    async agreeTermsAndCondition(){
       await this.agreeCheckBox.check();
    }

    async clickToContinue(){
        await Promise.all([
            this.page.waitForNavigation({waitUntil: 'networkidle'}),
            this.page.getByRole("button", {name: "Continue"}).click()
        ])
    }
}