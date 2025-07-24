require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe.only("тестирование корзины", function () {
  it.skip("добавление товара в корзину", async function () {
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

    const tdNameLocator = By.css("td.product-name"); //ячейка с названием товара
    const tdPriceLocator = By.css("td.product-price"); //ячейка с ценой товара

    // проверка названия товара в корзине
    const actualName = await driver.findElement(tdNameLocator).getText();
    expect(actualName.toLocaleLowerCase()).to.be.equal(
      titleTablet.toLocaleLowerCase()
    );

    // проверка цены товара в корзине
    const actualPrice = await driver.findElement(tdPriceLocator).getText();
    expect(actualPrice.toLocaleLowerCase()).to.be.equal(
      priceTablet.toLocaleLowerCase()
    );

    // применение купона
    const coupon = "sert500";
    const couponLocator = By.css("[name = coupon_code]"); // строка ввода купона
    const buttonAddCouponLocator = By.css("[name=apply_coupon]"); // кнопка применения купона
    const strictUseCouponLocator = By.css(".cart-discount"); // строка с примененным купоном
    const сouponNameLocator = By.css('.cart-discount th'); // название скидки

    const useCoupon = await driver.findElement(couponLocator).sendKeys(coupon);
    const buttonAddCoupon = await driver.findElement(buttonAddCouponLocator);
    await buttonAddCoupon.click();

    const strictUseCoupon = await driver.findElement(strictUseCouponLocator);
    const сouponName = await driver.findElement(сouponNameLocator).getText();

    expect(strictUseCoupon).to.be.equal; // поверка наличия строки со скидкой
       expect(сouponName.toLocaleLowerCase()).to.be.equal(
      `скидка: ${coupon}`.toLocaleLowerCase()
    );
  });
});
