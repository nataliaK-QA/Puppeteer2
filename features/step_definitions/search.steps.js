const puppeteer = require('puppeteer');
const chai = require('chai');
const expect = chai.expect;
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { clickElement, getText } = require('../../lib/commands');

Before(async function() {
  this.browser = await puppeteer.launch({ headless: false, slowMo: 50 });
  this.page = await this.browser.newPage();
});

After(async function() {
  if (this.browser) {
    await this.browser.close();
  }
});

Given('I open the cinema page', async function() {
  await this.page.goto('https://qamid.tmweb.ru/client/index.php', { timeout: 20000 });
});

Given('I choose a session Micky Mouse', async function() {
  await clickElement(this.page, '.movie-seances__time[data-seance-id="199"]');
});

When('I select the VIP seat', async function() {
  await clickElement(this.page, '.buying-scheme__chair_vip:not(.buying-scheme__chair_taken):first-of-type');
});

When('I select the regular seat', async function() {  
  await clickElement(this.page, '.buying-scheme__chair:not(.buying-scheme__chair_vip, .buying-scheme__chair_taken):first-of-type');
});

When('I select the regular seat for retry booking', async function() {  
  await clickElement(this.page, "div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(4)");
});

When('I select the occupied seat', async function() {
  await clickElement(this.page, "div[class='buying-scheme__wrapper'] div:nth-child(2) span:nth-child(8)", { timeout: 20000 });
});

When('I click the book button', async function() {
  try {
    await clickElement(this.page, 'button', { timeout: 20000 });
    this.latestClickError = null;
  } catch (error) {
    this.latestClickError = error && error.message ? error.message : String(error);
    }
});

When('I re-click the book button', async function() {
  try {
    await clickElement(this.page, 'button:has-text("Забронировать")', { timeout: 20000 });
    this.latestClickError = null;
  } catch (error) {
    this.latestClickError = error && error.message ? error.message : String(error);
    }
});

When('I get a booking code', async function() {
   await clickElement(this.page, ".acceptin-button", { timeout: 20000 }); 
});

When('I reopen the cinema page', async function() {
  await this.page.goto('https://qamid.tmweb.ru/client/index.php', { timeout: 20000 });
});

When('I select the same regular seat again', async function() { 
  await this.page.waitForSelector("div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(4)");
  await clickElement(this.page, "div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(4)");
});

Then('I see the name of seance {string}', async function(string) {
  const actualSeat = await getText(this.page, '.ticket__details.ticket__title');
  expect(actualSeat).to.contain(string);
});



Then('I see the error message that contains {string}', async function (string) {
  const errorMessage = this.latestClickError;

  if (errorMessage == null) {
    throw new Error('Expected button to be unclickable, but it was clickable');
  } else (errorMessage) => {
    expect(errorMessage).to.contain(string);
    };  
});