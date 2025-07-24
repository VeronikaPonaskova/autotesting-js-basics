require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe("тестирование страницы каталога товаров", function () {
  it.skip("выбор категории товара", async function () {
    const booksLocator = By.css(".cat-item.cat-item-28 a");
    const titleLocator = By.css("h1.entry-title.ak-container");
    await driver.get(
      "https://intershop5.skillbox.ru/product-category/catalog/"
    );
    const countLocator = By.css(".products.columns-4 li");

    const booksElement = await driver.findElement(booksLocator);
    await booksElement.click();
    const count = await driver.findElements(countLocator);

    await waitForUrl(
      "https://intershop5.skillbox.ru/product-category/catalog/books/",
      15000
    );

    //отображение заголовка
    const actualTitle = await driver.findElement(titleLocator).getText();
    expect(actualTitle.toLocaleLowerCase()).to.be.equal(
      "Книги".toLocaleLowerCase()
    );
    //отображение количества товара
    expect(count.length).to.be.equal(5);
    console.log(count);

    //добавление товара в корзину
    const toCartLocator = By.css(
      ".products.columns-4>:nth-child(3) [data-quantity='1']"
    );
    const addtoCart = await driver.findElement(toCartLocator);
    await addtoCart.click();

  });
});
