import { test, expect, request, APIRequestContext } from '@playwright/test';

test('GET products list from automationexercise API', async ({ request }) => {
  const response = await request.get('https://automationexercise.com/api/productsList');

  console.log('Status:', response.status());
  expect(response.status()).toBe(200);

  const data = await response.json();
  console.log('Response:', data);

  // Basic structure checks
  expect(data).toHaveProperty('products');
  expect(Array.isArray(data.products)).toBeTruthy();
  expect(data.products.length).toBeGreaterThan(0);
});



test('POST To All Products List', async ({ request }) => {
  const response = await request.get("https://automationexercise.com/api/productsList");

  console.log('Status:', response.status());
  expect(response.status()).toBe(200);

  const data = await response.json();
  console.log('Response:', data);

  expect(data).toHaveProperty('products');
  expect(data.responseCode).toBe(200); 
  expect(Array.isArray(data.products)).toBeTruthy();
   
  
});

test('POST To Search Product without search_product parameter', async ({ request }) => {
  
  const response = await request.get("https://automationexercise.com/api/searchProduct");

  console.log('Status:', response.status());
  expect(response.status()).toBe(200);

  const data = await response.json();
  console.log('Response:', data);

  expect(data.responseCode).toBe(405);
  expect(data.message).toContain('This request method is not supported.')

});

test('POST To Verify Login without email parameter', async ({ request }) => {
  
  const response = await request.get("https://automationexercise.com/api/searchProduct");

  console.log('Status:', response.status());
  expect(response.status()).toBe(200);

  const data = await response.json();
  console.log('Response:', data);

  expect(data.responseCode).toBe(405);
  expect(data.message).toContain('This request method is not supported.')


});