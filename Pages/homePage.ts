import {Page} from '@playwright/test';
export default class HomePage{

    constructor(public page:Page){

    }

    async searchForProduct(){
        await this.page.locator("//input[@name='search']").fill('iPod Touch');
        await this.page.getByRole("button",{name: "Search"}).click();
    }

    async addToCartProduct(){
        await this.page.getByRole("link",{name: /iPod Touch/}).click();
        await this.page.waitForLoadState();
        await this.page.click("#button-cart");
    }

    async isToastVisible(){
        const toast = this.page.getByRole("link", {name: /shopping cart/})
        await toast.waitFor({state: "visible"});
        return toast;
    }
}