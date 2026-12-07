import {test, expect} from '@playwright/test';

const searchItems: string[] = ['Laptop', 'Gift card', 'Smartphone','Sneaker','Denim short']
const url = 'https://demowebshop.tricentis.com/' 

for (const item of searchItems){
    test(`Searching for ${item}`, async({page}) => {
        await page.goto(url);
        await page.locator("#small-searchterms").fill(item);
        await page.locator("//input[@type='submit' and @value='Search'][1]").click();
        await expect(page.locator('h2 a').first()).toContainText(item, { ignoreCase: true });
    })
}