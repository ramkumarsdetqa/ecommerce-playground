import {test, expect, Page} from "@playwright/test";
import RegisterPage from "../Pages/registerPage";
import loginPage from "../Pages/loginPage";
import HomePage from "../Pages/homePage";

const emailAddress = "testuser2308@example1.org";
const loginPassword = 'Test@123'


test("Tc_01. Register Page", async({page,baseURL}) => {

    const register = new RegisterPage(page);
    const loginPageRoute = 'index.php?route=account/register'

    await page.goto(baseURL+loginPageRoute)
    await register.enterFirstName("Test");
    await register.enterLastName("User2308");
    await register.enterEmailAddress(emailAddress);
    await register.enterPassword(loginPassword);
    await register.agreeTermsAndCondition();
    await expect(register.agreeCheckBox).toBeChecked();
    await register.clickToContinue();
})