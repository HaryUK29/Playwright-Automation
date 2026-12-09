import {test, expect} from '@playwright/test';
import path from 'node:path';


test ('Playwright Special Locator', async ({page})=>{

    const slowExpect = expect.configure({timeout: 9000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Password").fill("test123");
    await page.getByRole("button", {name : 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.screenshot({path:'test.jpg'})
    

    //5 seconds default timeout for expect assertions --{timeout: 10000} step level
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();

    await page.getByRole('link', {name : 'Shop'}).click();
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    await page.screenshot({path:'screenshoot 2.png'});
    
});

//Test screenshoot
test.only('test screenshoot', async ({page})=>{
    await page.goto('https://www.google.com/');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})


