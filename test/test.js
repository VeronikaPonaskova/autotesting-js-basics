require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe.only("тестирование главной страницы", function () {
  const searсhLocator = By.css(".search-field");
  const searchsubmitLocator = By.css(".searchsubmit");
  const resultTitleLocator = By.css(".entry-title.ak-container");
  const basketLocator = By.css("#menu-item-29");
  const allProductsInFooterLocator = By.css(".page_item.page-item-33 a"); //нужно добираться к ссылке 'a'? или только к 'li'
  const allProductsTitleLocator = By.css(".entry-title.ak-container");
  const sectionProductsLocator = By.css(".caption.wow.fadeIn");
  const titleSectionLocator = By.css(".entry-title.ak-container");
  const saleSectionProductLocator = By.css('.woocommerce-breadcrumb.accesspress-breadcrumb span'); // заголовок на странице с товаром
  const saleProductLocator = By.css(
    ".span3.wow.flipInY.slick-slide.slick-active"
  ); // карточка 1-го акционного товара
  const saleProductTitleLocator = By.css(
    ".span3.wow.flipInY.slick-slide.slick-active h3"
  ); // заголовок товара в карточке товара

  it.skip("поиск товаров через строку поиска", async function () {
    const testURL = "https://intershop5.skillbox.ru/";
    await driver.get(testURL);
    const product = "телевизор";

    const searh = await driver.findElement(searсhLocator).sendKeys(product);
    const searchsubmit = await driver.findElement(searchsubmitLocator).click();
    const resultTitle = await driver.findElement(resultTitleLocator);

    // ожидание загрузки страницы
    await waitForUrl(
      "https://intershop5.skillbox.ru/?s=%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80&post_type=product"
    );

    //отображение страницы с найденными товарами
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/?s=%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80&post_type=product"
    );
    //отображение заголовка
    const actualTitle = await driver.findElement(resultTitleLocator).getText();
    expect(await actualTitle.toLocaleLowerCase()).to.equal(
      `Результаты поиска: “${product}”`.toLocaleLowerCase()
    );
  });

  it.skip("переход в раздел 'корзина' через строку навигации", async function () {
    const testURL = "https://intershop5.skillbox.ru/";
    await driver.get(testURL);

    const searchsubmit = await driver.findElement(basketLocator).click();

    // ожидание загрузки страницы
    await waitForUrl("https://intershop5.skillbox.ru/cart/");

    //отображение страницы с корзиной
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/cart/"
    );
  });

  it.skip("переход в раздел 'все товары' через навигацию в футере", async function () {
    // ошибка
    const testURL = "https://intershop5.skillbox.ru/";
    await driver.get(testURL);

    // скролл
    await driver.executeScript(
      "arguments[0].scrollIntoView(true)",
      await driver.findElement(allProductsTitleLocator)
    );
    const footerLink = await driver
      .findElement(allProductsInFooterLocator)
      .click();

    // ожидание загрузки страницы
    await waitForUrl("https://intershop5.skillbox.ru/shop/", 15000);

    //отображение страницы с найденными товарами
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/shop/"
    );
    //отображение заголовка
    const actualTitle = await driver
      .findElement(allProductsTitleLocator)
      .getText();
    expect(await actualTitle.toLocaleLowerCase()).to.equal(
      "Все товары".toLocaleLowerCase()
    );
  });

  it.skip("переход в категорию товаров 'книги' с главной страницы", async function () {
    const testURL = "https://intershop5.skillbox.ru/";
    await driver.get(testURL);

    const sectionProducts = await driver
      .findElement(sectionProductsLocator)
      .click();

    // ожидание загрузки страницы
    await waitForUrl(
      "https://intershop5.skillbox.ru/product-category/catalog/books/"
    );

    //отображение страницы с первой категорией товаров с главной страницы
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/product-category/catalog/books/"
    );

    //отображение заголовка
    const actualTitle = await driver.findElement(titleSectionLocator).getText();
    expect(await actualTitle.toLocaleLowerCase()).to.equal(
      `Книги`.toLocaleLowerCase()
    );
  });

  it("выбор товара из раздела 'распродажа'", async function () {
    const testURL = "https://intershop5.skillbox.ru/";
    await driver.get(testURL);
    
    // скролл
    await driver.executeScript(
      "arguments[0].scrollIntoView(true)",
      await driver.findElement(saleProductLocator)
    );
    const saleProducts = await driver.findElement(saleProductLocator).click();

    // ожидание загрузки страницы
    await waitForUrl(
      "https://intershop5.skillbox.ru/product/gibson-les-paul-studio-2018-vintage-sunburst/"
    );

    //отображение страницы с первым акционным товаром с главной страницы
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/product/gibson-les-paul-studio-2018-vintage-sunburst/"
    );

    //отображение заголовка
    const saleProductTitle = await driver
      .findElement(saleProductTitleLocator)
      .getText();
    const actualTitle = await driver.findElement(saleSectionProductLocator).getText();
    expect(await actualTitle.toLocaleLowerCase()).to.equal(
      `${saleProductTitle}`.toLocaleLowerCase()
    );
  });// ошибка
});
