import {Page} from '@playwright/test';
export default class checkOutPage{

    constructor(public page: Page){}

    async clickOnCartButton(){
        await this.page.locator("//*[@class='fas fa-shopping-cart']").click();
        await this.page.getByRole("link", {name: 'Checkout'}).click();
        await this.page.waitForLoadState('networkidle');
    }
}