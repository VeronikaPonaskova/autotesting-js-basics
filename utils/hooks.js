const { Builder } = require("selenium-webdriver");
const { takeScreenshot } = require("./helper");

exports.mochaHooks = {
  beforeEach: async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().setTimeouts({ implicit: 10000 });
  },
  afterEach: async function () {
    if (this.currentTest.state == "failed") {
     await takeScreenshot(this.driver, this.currentTest.title);
    }
    await driver.quit();
  },
};


