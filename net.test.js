const { clickElement, putText, getText } = require("./lib/commands.js");

let page;

describe("Micky Mouse 18:00 test", () => {
    beforeAll(async () => {
    page = await browser.newPage();
    await page.setDefaultNavigationTimeout(0);
});

afterAll(async () => {
    if (page) {
    await page.close();
    }
});

beforeEach(async () => {
    await page.goto("https://qamid.tmweb.ru/client/index.php");
    await clickElement(page, ".movie-seances__time[href='#'][data-seance-id='199']");
});

test("VIP seat booking 1/1", async () => {
    await clickElement(page, "div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(1)");
    await clickElement(page, "button");
    const actual = await getText(page, "span.ticket__details.ticket__chairs");
    const expected = "1/1";
    expect(actual).toEqual(expected);
});

test("usual seat booking 1/2", async () => {
    await page.focus("div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(2)");
    await clickElement(page, "div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(2)");
    await clickElement(page, "button");
    const actual = await getText(page, "span.ticket__details.ticket__chairs");
    const expected = "1/2";
    expect(actual).toEqual(expected);
});


test("busy seat booking 2/8 - not clickable should throw", async () => {
    const notClickableSelector = "div[class='buying-scheme'] div:nth-child(2) span:nth-child(8)";

    try {
        await clickElement(page, notClickableSelector);
        throw new Error("Expected error was not thrown");
    } catch (err) {
        expect(err).toBeInstanceOf(Error);
        expect(err.message).toBe("Selector is not clickable: " + notClickableSelector);
    }
});

test("usual seat booking 1/4", async () => {
    const seatSelector = "div[class='buying-scheme__wrapper'] div:nth-child(1) span:nth-child(4)";
    const notClickableSelector = `button:has-text("Забронировать")`;
    await page.focus(seatSelector);
    await clickElement(page, seatSelector);
    await clickElement(page, "button");
    await clickElement(page, ".acceptin-button");

    await page.goto("https://qamid.tmweb.ru/client/index.php");
    await clickElement(page, ".movie-seances__time[href='#'][data-seance-id='199']");
    try {
        await clickElement(page, 'span:nth-child(4)');
        await clickElement(page, notClickableSelector);
        throw new Error("Expected error was not thrown");
    } catch (err) {
        if (err.message.includes("Selector is not clickable")) {
            expect(err.message).toBe("Selector is not clickable: " + notClickableSelector);
        } else {
            throw err;
        }
    }
});
});

