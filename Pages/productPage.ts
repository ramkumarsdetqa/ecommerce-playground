import { Page } from '@playwright/test';
export default class ProductPage {

    constructor(public page: Page) {}

    async searchForProduct(product: string) {
        await this.page.locator("//input[@name='search']").fill(product);
        await this.page.getByRole("button", { name: "Search" }).click()
    }

    async addToCartProduct() {
        await this.page.getByRole('img', { name: 'iPod Touch' }).nth(0).click();
        await this.page.waitForLoadState('networkidle')
        await this.page.click("#button-cart");
    }

    async isToastVisible() {
        const toast = this.page.getByRole("link", { name: /shopping cart/ })
        await toast.waitFor({ state: "visible" });
        return toast;
    }
}