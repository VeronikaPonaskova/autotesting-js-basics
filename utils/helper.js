const { By } = require("selenium-webdriver");
const fsp = require("fs").promises;

const waitForUrl = async (url, timeout = 5000) => {
  await driver.wait(async () => {
    return (await driver.getCurrentUrl()) === url;
  }, timeout);
};

async function takeScreenshot(fileName = "failedTest") {
  const image = await driver.takeScreenshot();
  await fsp.writeFile(`${fileName}.png`, image, "base64");
}

module.exports = {waitForUrl, takeScreenshot, fsp}