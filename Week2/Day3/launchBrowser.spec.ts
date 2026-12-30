/* 
browser - atcual browser engine 
context - isolated session
page- tab inside specific context

*/


import {chromium, test} from "@playwright/test"


//Manual Page Creation using browser instance

// test('launch browser using browser instance',async () => {

// //launch the browser
// const browser =await chromium.launch({headless:false,channel:'msedge'}) //edge and chrome as built on top of chromium 

// //create the new context
// const context=await browser.newContext()

// //create the new page
// const page=await context.newPage()

// await page.goto('https://www.amazon.in/')

// await page.waitForTimeout(4000)


// //print the title of page

// const pageTitle=await page.title()
// console.log(pageTitle);

// //print the url of page

// const pageurl=page.url()
// console.log(pageurl);

    
// })

//page fixture:A built-in Playwright Test Runner fixture that automatically provides a ready-to-use
//  browser page (tab) to interact with web elements without manually creating the Page object

 test('launch browser using page fixture',async ({page}) => {

 await page.goto('https://www.amazon.in/')


 })