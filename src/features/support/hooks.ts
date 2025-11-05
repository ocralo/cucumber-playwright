import { BeforeAll, Before, After, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { PlaywrightWorld } from './custom-world';
import { config } from '../../../playwright.config';

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch(config);
});


Before(async function (this: PlaywrightWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: PlaywrightWorld) {
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close(); // Close browser after all tests
});
