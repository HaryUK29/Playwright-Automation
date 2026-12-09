class DashboardPage {

constructor(page)
{
    this.products = page.locator(".card-body");
    this.productsName = page.locator(".card-body b");
    this.cart = page.locator("[routerlink*='cart']");

}

async searchProductAddCart(productName)
{

    const title = this.products.allTextContents();
    console.log(title);
    const count = await this.products.count();
    for(let i = 0; i < count; ++i)
    {
       if(await this.products.nth(i).locator("b").textContent() === productName) // select product by productName as a title (chaining locator)
        {
            //add to cart
            await this.products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
}

async navigateToCart()
{
    await this.cart.click();
}
}

module.exports = {DashboardPage};