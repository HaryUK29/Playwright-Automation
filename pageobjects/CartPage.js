const { expect } = require("@playwright/test");

class CartPage
{
constructor(page)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.buttonCheckOut = page.locator("button[type*='button']").nth(1);
}

async VerifyProductIsDisplayed(productName)
{
    await this.cartProducts.waitFor();
    const bool = await this.getProductLocator(productName).isVisible();
    expect(bool).toBeTruthy();
}


async CheckOut()
{
    await this.buttonCheckOut.click();
}

getProductLocator(productName)
{
    return this.page.locator("h3:has-text('"+productName+"')");
}
}

module.exports = {CartPage};