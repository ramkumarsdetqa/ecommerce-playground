import {Page} from '@playwright/test';
export default class RegisterPage{

    constructor(public page: Page){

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
        await this.page.locator("#git remote add origin input-password").fill(password)
    }

    async agreeTermsAndCondition(){
         await this.page.locator("//input[@type='checkbox' and @name='agree']").check();
    }

    async clickContinue(){
        await this.page.getByRole("button", {name: "Continue"}).click();
    }
}