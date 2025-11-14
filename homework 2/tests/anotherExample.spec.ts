import { test, expect } from '@playwright/test';
import { burgerMenu } from '../page objects for anotherExample/burgerMenu';
import { LoginPage } from '../page objects for anotherExample/LoginPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

    const lp = new LoginPage(page);
    await lp.usernameInput.fill('standard_user');
    await lp.passwordInput.fill('secret_sauce');
    await lp.loginButton.click();
});

test("Check for half-working burger menu", async ({ page }) => {

    const bm = new burgerMenu(page);
    await bm.iconButton.click();


});

test("Checking if 'About option' is working", async ({ page }) => {

    const bm = new burgerMenu(page);
    await bm.iconButton.click();
    await bm.aboutHref.click();
    expect('https://saucelabs.com/');

    //We should expect seeing another page of the site.
    
});

test("Checking if 'All items' is working", async ({ page }) => {

    const bm = new burgerMenu(page);
    await bm.iconButton.click();
    await bm.allItems.click();
    expect('https://www.saucedemo.com/inventory.html');
    
});

test("Checking if 'Logout' is working", async ({ page }) => {

    const bm = new burgerMenu(page);
    await bm.iconButton.click();
    await bm.logOut.click();
    expect('https://www.saucedemo.com/');
    
});

test("Checking if 'Reset App State' is working", async ({ page }) => {

    const bm = new burgerMenu(page);
    await bm.iconButton.click();
    await bm.reset.click();
    expect('https://www.saucedemo.com/inventory.html');
    
});