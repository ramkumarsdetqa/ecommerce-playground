import {test, expect, Page} from "@playwright/test";
import RegisterPage from "../Pages/registerPage";
import loginPage from "../Pages/loginPage";
import ProductPage from "../Pages/productPage";
import checkOutPage from "../Pages/checkOutPage";

const emailAddress = "testuser2308@example1.org";
const loginPassword = 'Test@123'
const registerPageRoute = 'index.php?route=account/register'
const loginPageRoute = '?route=account/login&language=en-gb';


test("Tc_01. Register Page", async({page,baseURL}) => {

    const register = new RegisterPage(page);

    await page.goto(baseURL+registerPageRoute)

    await register.enterFirstName("Test");
    await register.enterLastName("User2308");
    await register.enterEmailAddress(emailAddress);
    await register.enterPassword(loginPassword);
    await register.agreeTermsAndCondition();
    await expect(register.agreeCheckBox).toBeChecked();
    await register.clickToContinue();
})

test("Tc_02. Login page test", async({page, baseURL}) => {

    const login = new loginPage(page);
    await page.goto(baseURL + loginPageRoute);

    await login.loginValidUser(emailAddress, loginPassword);
    await expect(login.page).toHaveTitle(/My Account/);
})

test("Tc_03. Adding Item to Cart", async({page, baseURL}) => {

    const login = new loginPage(page);
    const productPage = new ProductPage(page);

    await page.goto(baseURL+loginPageRoute);
    await login.loginValidUser(emailAddress, loginPassword);
    await expect(page).toHaveTitle(/My Account/);

    await productPage.searchForProduct('iPod Touch');
    await productPage.addToCartProduct();
    await productPage.isToastVisible();
})

test("Tc_04. Validate Cart Item", async({page, baseURL}) => {

    const login = new loginPage(page);
    const productPage = new ProductPage(page);
    const checkOut = new checkOutPage(page);

    await page.goto(baseURL + loginPageRoute);
    await login.loginValidUser(emailAddress, loginPassword);
    await expect(page).toHaveTitle(/My Account/);

    await productPage.searchForProduct('iPod Touch');
    await productPage.addToCartProduct();
    await productPage.isToastVisible();

    await checkOut.clickOnCartButton();

    const count = checkOut.page.locator("//span[@class='position-absolute top-0 start-100 translate-middle px-2 rounded-pill text-bg-secondary']")
    console.log (await count.allInnerTexts())


})