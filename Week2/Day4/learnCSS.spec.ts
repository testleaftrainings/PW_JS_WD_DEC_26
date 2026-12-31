import {test} from "@playwright/test"

test('CSS selectors',async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

//for id, we use css as #idattributevalue
//await page.locator('#username').fill('democsr2')

//nth method, playwright locator method
//.first() or nth(0)  -> first match(nth method index starts from 0)
//nth(1) -> 2nd match
//.
//.last() or nth(n) -> last match

//await page.locator('input').nth(0).fill('democsr2')
await page.locator('input').first().fill('democsr2')

//attribute based css selector
//await page.locator('[name="PASSWORD"]').fill('crmsfa')
await page.locator('input').nth(1).fill('crmsfa')

//class attribute for login button(.)
//await page.locator('.decorativeSubmit').click()
//await page.locator('input').nth(2).click()
await page.locator('input').last().click()

   
})