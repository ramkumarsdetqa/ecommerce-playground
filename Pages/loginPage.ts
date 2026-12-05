import { Page } from "@playwright/test";
export  default class loginPage{
    
    constructor(public page: Page){
        this.page = page;
    }

    async enterEmailAddress(email: string){
        await this.page.locator('#input-email').fill(email)
    }

    async enterPassword(password: string){
        await this.page.locator("#input-password").fill(password)
    }

    async loginButton(){
        await this.page.getByRole("button",{name: 'Login'}).click();
    }
}