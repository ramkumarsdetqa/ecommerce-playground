import { Page } from "@playwright/test";
export  default class loginPage{
    
    constructor(public page: Page){
        this.page = page;
    }

    async loginValidUser(emailAddress: string ,loginPassword: string ){
        await this.enterEmailAddress(emailAddress);
        await this.enterPassword(loginPassword);
        await this.loginButton();
    }

    async enterEmailAddress(email: string){
        await this.page.locator('#input-email').fill(email)
    }

    async enterPassword(password: string){
        await this.page.locator("#input-password").fill(password)
    }

    async loginButton(){
        await Promise.all([
            this.page.waitForLoadState(),
            this.page.getByRole("button",{name: 'Login'}).click()
        ])
    }
}