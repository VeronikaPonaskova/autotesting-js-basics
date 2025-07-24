require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe.only("тестирование корзины", function () {
  it.skip("оформление заказа", async function () {
    //  вход в аккаунт
    const name = "alexr";
    const password = "1234";
    const email = "alexr@mail.ru";

    const loginButtonMainLocator = By.css("a.account"); // кнопка входа
    const loginButtonMain = await driver.findElement(loginButtonMainLocator);
    await loginButtonMain.click();

    await waitForUrl("https://intershop5.skillbox.ru/my-account/");

    const inputNameAuthorLocator = By.css("#username"); //найти инпут ввода имени
    const inputPasswordLocator = By.css("#password"); //найти инпут ввода пароля
    const loginButtonLocator = By.css("button[name='login']"); //найти кнопку "войти"

    const inputNameAuthor = await driver
      .findElement(inputNameAuthorLocator)
      .sendKeys(name); // ввод имени
    const inputPassword = await driver
      .findElement(inputPasswordLocator)
      .sendKeys(password); // ввод пароля
    const loginButton = await driver.findElement(loginButtonLocator);
    loginButton.click();

    await waitForUrl("https://intershop5.skillbox.ru/my-account/"); // ожидание входа

    //переход на главную
    const buttonMainPageLocator = By.css("#menu-item-26 a"); //кнопка на главную
    const buttonMainPage = await driver.findElement(buttonMainPageLocator);
    await buttonMainPage.click();

    await waitForUrl("https://intershop5.skillbox.ru/"); // ожидание перехода на главную

    // добавление товара
    
    await driver.get("https://intershop5.skillbox.ru/");

    const tabletsLocator = By.css(".promo-product1.clearfix>:nth-child(2)");
    const tablets = await driver.findElement(tabletsLocator);
    await tablets.click();

    await waitForUrl(
      "https://intershop5.skillbox.ru/product-category/catalog/electronics/pad/"
    );

    const toCartLocator = By.css(
      ".products.columns-4>:nth-child(2) [data-quantity='1']"
    ); //найти карточку товара
    const titleTabletLocator = By.css(".products.columns-4>:nth-child(2) h3"); // получить заголовок товара
    const priceTabletLocator = By.css(".products.columns-4>:nth-child(2) bdi"); // получить цену товара
    const titleTablet = await driver.findElement(titleTabletLocator).getText(); // получить текст заголовка товара
    const priceTablet = await driver.findElement(priceTabletLocator).getText(); // получить текст цены товара
    const addtoCart = await driver.findElement(toCartLocator); // найти кнопку "в корзину"
    await addtoCart.click(); // нажать на "В корзину"
    const cartLocator = By.css("#menu-item-29 a"); // найти раздел "корзина"
    const add = await driver.findElement(cartLocator);
    await add.click(); // перейти в корзину

    await waitForUrl("https://intershop5.skillbox.ru/cart/"); // ожидание загрузки корзины

    const orderButtonLocator = By.css(".checkout-button.button.alt.wc-forward"); // кнопка оформить заказ
    const orderButton = await driver.findElement(orderButtonLocator);
    await orderButton.click();

    await waitForUrl("https://intershop5.skillbox.ru/checkout/");

    const inputNameLocator = By.css("#billing_first_name"); // инпут ввода имени
    const inputLastNameLocator = By.css("#billing_last_name"); // инпут ввода фамилии
    // const inputCountryLocator = By.css("#select2-billing_country-container"); // инпут ввода страны
    const inputStreetLocator = By.css("#billing_address_1"); // инпут ввода улицы
    const inputCityLocator = By.css("#billing_city"); // инпут ввода города
    const inputStateLocator = By.css("#billing_state"); // инпут ввода области
    const inputPostcodetLocator = By.css("#billing_postcode"); // инпут ввода индекса
    const inputPhoneLocator = By.css("#billing_phone"); // инпут ввода телефона
    const orderCartLocator = By.css("#place_order"); // инпут ввода телефона

    const inputName = await driver
      .findElement(inputNameLocator)
      .sendKeys("Алекс");
    const inputLastName = await driver
      .findElement(inputLastNameLocator)
      .sendKeys("Алексеев");
    const inputStreet = await driver
      .findElement(inputStreetLocator)
      .sendKeys("Центральная");
    const inputCity = await driver
      .findElement(inputCityLocator)
      .sendKeys("Ивановск");
    const inputState = await driver
      .findElement(inputStateLocator)
      .sendKeys("Ивановская");
    const inputPostcodet = await driver
      .findElement(inputPostcodetLocator)
      .sendKeys("251225");
    const inputPhone = await driver
      .findElement(inputPhoneLocator)
      .sendKeys("572584656");

    const orderCart = await driver.findElement(orderCartLocator);
    await orderCart.click();
  });
});
