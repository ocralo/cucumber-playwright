import { Given, Then } from '@cucumber/cucumber';

import { Homepage } from '../../pages/homepage';
import { config } from '../../../playwright.config';
let homepage: { navigate: () => any; getTitle: () => any };

import { PlaywrightWorld } from '../support/custom-world';

Given(
  'I open the homepage',
  { timeout: 20000, },
  async function (this: PlaywrightWorld) {
    const baseURL =
      config.use && config.use.baseURL
        ? config.use.baseURL
        : 'https://playwright.dev';

    if (!this.page) {
      throw new Error(
        'No page found in World. Check your hooks and World setup.'
      );
    }
    homepage = new Homepage(this.page, baseURL);
    await homepage.navigate();
  }
);

Then('I should see the page title as {string}', async function (expectedTitle) {
  const title = await homepage.getTitle();
  if (title !== expectedTitle) {
    throw new Error(`Expected "${expectedTitle}", but got "${title}"`);
  }
});
