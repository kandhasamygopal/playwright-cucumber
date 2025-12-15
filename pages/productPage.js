// ✅ MUST be exactly like this
export class ProductPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(
      'https://rahulshettyacademy.com/seleniumPractise/#/',
      { waitUntil: 'domcontentloaded',timeout: 60000  }
    );
    // Wait for a visible product element
    await this.page.waitForSelector('.product', { timeout: 60000 });
  }

  async addProductWithQuantity(productName, quantity) {
    const productCard = this.page
      .locator('.product')
      .filter({ hasText: productName });

    for (let i = 1; i < quantity; i++) {
      await productCard.locator('.increment').click();
    }

    await productCard.locator('text=ADD TO CART').click();
  }
}
