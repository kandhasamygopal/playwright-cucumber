export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async goToCart() {
    await this.page.click('a.cart-icon');
    await this.page.waitForSelector('.cart-preview.active');
  }

  async proceedToCheckout() {
    await this.page.click('text=PROCEED TO CHECKOUT');
  }

  async placeOrder() {
    await this.page.click('text=Place Order');
  }

  async selectCountry(country) {
    await this.page.selectOption('select', { label: country });
  }

  async agreeToTerms() {
    await this.page.check('input[type="checkbox"]');
  }

  async clickProceedButton() {
    await this.page.click('button:has-text("Proceed")');
  }
async getOrderConfirmationMessage() {

  // Wait for ANY confirmation text (faster & safer)
  await this.page.waitForSelector(
    'text=Thank you, your order has been placed successfully',
    { timeout: 60000 }
  );

  return await this.page.textContent(
    'text=Thank you, your order has been placed successfully'
  );
}

  
  
}
