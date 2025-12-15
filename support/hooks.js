import {Before ,After,setDefaultTimeout} from '@cucumber/cucumber';
import { chromium } from '@playwright/test';    
setDefaultTimeout(60 * 1000); // ⏱️ VERY IMPORTANT
let browser;

Before (async function() {
    this.browser = await chromium.launch({ headless: false ,slowMo:800});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After (async function() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
});