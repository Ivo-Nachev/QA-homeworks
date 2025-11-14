import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  
  //Given the user goes on the login page from the main one

  await page.goto('https://practicesoftwaretesting.com');

  await page.getByRole("link", {name: "Sign in" }).click();
 
  
  //When the user enters a valid username or password
  
  await page.locator("css=#email").fill("admin@gmail.com");

  await page.locator("css=#password").fill("E,re567865");


  //And clicks the "Login" button

  await page.getByRole("button", {name: "Login"}).click();

  
  //Then should be displayed the account page
  
});

test("Login with invalid credentials", async ({page}) =>{
  
  
  //Given the user switches over to the login page

  await page.goto('https://practicesoftwaretesting.com');

  await page.getByRole("link", {name: "Sign in"}).click();
  
  
  //When the user enters an invalid username or password
  
  await page.locator("css=#email").fill("admin@mail.com");

  await page.locator("css=#password").fill("15561616");



  //And clicks the "Login" button

  await page.getByRole("button", {name: "Login"}).click();


  //Then an error message should be displayed

  expect("Invalid email or password");


  //And the user should remain on the login page
});





test("Searching for hammers (positive outcome)", async({page}) =>{
  
  //Given we are at the main page
  await page.goto('https://practicesoftwaretesting.com');

  //And locate the search bar entering the word hammer
  await page.locator("css=#search-query").fill("hammer");

  
  // When click 'Search'

  await page.getByRole("button", {name: "Search"}).click();

  //Then I see the results of 'hammer'
});

test("Searching for hammers (negative outcome)", async({page}) =>{
  
  //Given we are at the main page
  await page.goto('https://practicesoftwaretesting.com');

  //And locate the search bar entering the word hammer
  await page.locator("css=#search-query").fill("hammr");

  
  // When click 'Search'

  await page.getByRole("button", {name: "Search"}).click();

  //Then I see the message 'There are no products found.'
});



test('Changing the password (unsuccessful)', async ({ page }) => {
  
  //Given the user goes on the login page from the main one

  await page.goto('https://practicesoftwaretesting.com');

  await page.getByRole("link", {name: "Sign in" }).click();
 
  
  //When the user enters a valid username 
  
  await page.locator("css=#email").fill("admin@gmail.com");


  //And clicks the 'Forgotten password' button

  await page.getByRole("link", {name: "Forgot your Password?"}).click();

  
  //When I enter 'admin@gmail.com'

  await page.locator("css=#email").fill("admin@gmail.com");


  //And I click set new password

  await page.getByRole("button", {name: "Set New Password"}).click();

  // Then I see the message 'Invalid email'
  
});