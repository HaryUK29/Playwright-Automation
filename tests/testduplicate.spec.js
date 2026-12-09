const {test, expect, request} = require('@playwright/test');

const loginPayLoad = {userEmail:"hukurniawan@gmail.com",userPassword:"haryutama1"};
 
let token;


test.beforeAll( async()=>{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayLoad
        });
    // expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    const token = await loginResponseJson.token;
    console.log(token);

})

test('test using token', async({page})=>
{
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token',value)
    },token);
    
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.pause();
});