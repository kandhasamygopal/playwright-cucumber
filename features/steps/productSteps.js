import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductPage } from '../../pages/ProductPage.js';
import { CartPage } from '../../pages/cartPage.js';

Given('I open the GreenKart page', async function () {
  this.productPage = new ProductPage(this.page);
  await this.productPage.open();
});

When(
  'I add {string} with quantity {int}',
  async function (productName, quantity) {
    await this.productPage.addProductWithQuantity(productName, quantity);
  }
);

Then('The cart should have {int} unique items', async function (count) {
  const cartPage = new CartPage(this.page);

  await cartPage.goToCart();

  const itemCount = await this.page
    .locator('.cart-preview .product-name')
    .count();

  expect(itemCount).toBe(count);
});

Then('place order successfully', async function () {
  this.cartPage = new CartPage(this.page);
  await this.cartPage.proceedToCheckout();
  await this.cartPage.placeOrder();
});

Then(
  'I select country as {string} and proceed to payment',
  async function (country) {
    await this.cartPage.selectCountry(country);
  }
);

Then('agree to terms and conditions', async function () {
  await this.cartPage.agreeToTerms();
});

Then('click on proceed button', async function () {
  await this.cartPage.clickProceedButton();
});

Then('I should see order confirmation message', async function () {

  const confirmationText =
    await this.cartPage.getOrderConfirmationMessage();

  expect(confirmationText).toContain(
    'Thank you, your order has been placed successfully'
  );
});

