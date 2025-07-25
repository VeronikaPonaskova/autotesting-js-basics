require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe.only("тестирование авторизации и регистрации", function () {
  it.skip("ввод валидных данных для регистрации", async function () {
    await driver.get("https://intershop5.skillbox.ru/");

    const name = "Клавдия";
    const password = "1234";
    const email = "klava@mail.ru";

    const loginButtonMainLocator = By.css("a.account"); // кнопка входа
    const loginButtonMain = await driver.findElement(loginButtonMainLocator);
    await loginButtonMain.click();

    await waitForUrl("https://intershop5.skillbox.ru/my-account/");

    const buttonRegistrationLocator = By.css(".custom-register-button"); //кнопка регистрации
    const buttonRegistration = await driver.findElement(
      buttonRegistrationLocator
    );
    await buttonRegistration.click();

    await waitForUrl("https://intershop5.skillbox.ru/register/");

    const inputNameLocator = By.css("#reg_username"); //найти инпут ввода имени
    const inputEmailLocator = By.css("#reg_email"); //найти инпут ввода имени
    const inputPasswordLocator = By.css("#reg_password"); //найти инпут ввода пароля
    const registerButtonLocator = By.css("#reg_password"); //найти кнопку "войти"


    const inputName = await driver.findElement(inputNameLocator).sendKeys(name); // ввод имени
    const inputEmail = await driver.findElement(inputNameLocator).sendKeys(email); // ввод почты
    const inputPassword = await driver
      .findElement(inputPasswordLocator)
      .sendKeys(password); // ввод пароля

    const registerButton = await driver.findElement(registerButtonLocator);
    registerButton.click();

     await waitForUrl("https://intershop5.skillbox.ru/my-account/"); // ожидание входа 
  });

  it.skip("ввод валидных данных для авторизации", async function () {
    await driver.get("https://intershop5.skillbox.ru/");

    const name = "alexr";
    const password = "1234";
    const email = "alexr@mail.ru";

    const loginButtonMainLocator = By.css("a.account"); // кнопка входа
    const loginButtonMain = await driver.findElement(loginButtonMainLocator);
    await loginButtonMain.click();

    await waitForUrl("https://intershop5.skillbox.ru/my-account/");

    const inputNameLocator = By.css("#username"); //найти инпут ввода имени
    const inputPasswordLocator = By.css("#password"); //найти инпут ввода пароля
    const loginButtonLocator = By.css("button[name='login']"); //найти кнопку "войти"

    const inputName = await driver.findElement(inputNameLocator).sendKeys(name); // ввод имени
    const inputPassword = await driver
      .findElement(inputPasswordLocator)
      .sendKeys(password); // ввод пароля
    const loginButton = await driver.findElement(loginButtonLocator);
    loginButton.click();

    await waitForUrl("https://intershop5.skillbox.ru/my-account/"); // ожидание входа 
  });
});
