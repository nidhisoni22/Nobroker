// tests/home.spec.js
import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/login.js';
import {getTestData} from '../utils/excelreader.js';
import { Homepage } from '../pages/Home.js'
import { address } from '../utils/bookmyslot.js';    
import { BookSlot } from '../pages/BookSlot.js';

test.beforeEach('Login ', async({page})=> {
        const testData = getTestData('TC001');
        const loginPage = new LoginPage(page);
        await page.goto(testData.url)
        await loginPage.login(testData.phone);
        await  page.waitForTimeout(9000);


        const home = new Homepage(page);
        await home.openPaintAndClean();
        await page.waitForTimeout(5000);

});
//test-1
test('Book Paint and Clean Slot', async({page})=> {
    //const bookData=address('Wakad');
     const slotbook=new BookSlot(page)
     await slotbook.bookingCleanSlot()
    
     await page.waitForTimeout(20000)
});