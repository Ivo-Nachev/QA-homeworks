import { test, expect } from '@playwright/test';
import { LoginPage } from '../page objects for example/logInPage';
import { hammerSearch } from '../page objects for example/hammerSearch';
import { passwordChange } from '../page objects for example/passwordChange';



test.beforeEach(async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');
});

test("Log in with valid credentials", async ({ page }) => {

  await page.getByRole("link", { name: "Sign in" }).click();

  const lp = new LoginPage(page);


  await lp.userNameInput.fill('admin@gmail.com');
  await lp.passwordInput.fill('E,re567865');
  await page.getByRole("button", { name: "Login" }).click();


});



//Ползвах имейла и паролата от първото задание и ми показва, че са неправилни. В първото задание, 
//като ги направих пак тези два теста, всичко си беше точно.

test("Login with invalid credentials", async ({ page }) => {




  await page.getByRole("link", { name: "Sign in" }).click();


  //When the user enters an invalid username or password
  //And clicks the "Login" button


  const lp = new LoginPage(page);

  await lp.userNameInput.fill('admin@gmail.com');
  await lp.passwordInput.fill('E,re567865');
  await page.getByRole("button", { name: "Login" }).click();

  //Then an error message should be displayed

  expect("Invalid email or password");

  //And the user should remain on the login page
});





test("Searching for hammers (positive outcome)", async ({ page }) => {

  //Given we are at the main page
  
  const hs = new hammerSearch(page);

  //And locate the search bar entering the word hammer

  await hs.searchBar.fill("hammer");
  
  // When click 'Search'

  await page.getByRole("button", { name: "Search" }).click();

  //Then I see the results of 'hammer'
});

test("Searching for hammers (negative outcome)", async ({ page }) => {

  //Given we are at the main page
  
  const hs = new hammerSearch(page);

  //And locate the search bar entering the word hammer

  await hs.searchBar.fill("hammr");
  
  // When click 'Search'

  await page.getByRole("button", { name: "Search" }).click();




  //Then I see the message 'There are no products found.'
});



test('Changing the password (unsuccessful)', async ({ page }) => {

  //Given the user goes on the login page from the main one

  await page.getByRole("link", { name: "Sign in" }).click();


  //When the user clicks the 'Forgotten password' button

  

  await page.getByRole("link", { name: "Forgot your Password?" }).click();

  const pc = new passwordChange(page);

  //When I enter 'admin@gmail.com'

  pc.emailInput.fill("admin@gmail.com");

  //And I click set new password

  await page.getByRole("button", { name: "Set New Password" }).click();

  // Then I see the message 'Invalid email'

});
