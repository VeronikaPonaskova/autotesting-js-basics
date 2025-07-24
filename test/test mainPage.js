require("chromedriver");
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const { waitForUrl } = require("../utils/helper");

describe.only("тестирование главной страницы", function () {
  it.skip("поиск товаров через строку поиска", async function () {
    await driver.get("https://intershop5.skillbox.ru/");
    const product = "телевизор";

    const searсhLocator = By.css(".search-field");
    const searchsubmitLocator = By.css(".searchsubmit");
    const resultTitleLocator = By.css(".entry-title.ak-container");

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
    await driver.get("https://intershop5.skillbox.ru/");
    const basketLocator = By.css("#menu-item-29");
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
    await driver.get("https://intershop5.skillbox.ru/");
    const allProductsInFooterLocator = By.css("li.page_item.page-item-33 a");
    const footerLink = await driver.findElement(allProductsInFooterLocator);
    // скролл
    await driver.executeScript(
      "arguments[0].scrollIntoView({block:'center'})",
      footerLink
    );

    await footerLink.click();

    // ожидание загрузки страницы
    await waitForUrl("https://intershop5.skillbox.ru/shop/", 10000);

    //отображение заголовка
    const element = await driver.findElement(
      By.css(".entry-title.ak-container")
    );
    const actualTitle = await element.getText();
    expect(actualTitle.toLocaleLowerCase()).to.equal("все товары");
  }); 

  it.skip("переход в категорию товаров 'книги' с главной страницы", async function () {
    await driver.get("https://intershop5.skillbox.ru/");
    const sectionProductsLocator = By.css(".caption.wow.fadeIn");
    const titleSectionLocator = By.css(".entry-title.ak-container");
    const sectionProducts = await driver
      .findElement(sectionProductsLocator)
      .click();

    // ожидание загрузки страницы
    await waitForUrl(
      "https://intershop5.skillbox.ru/product-category/catalog/books/"
    );

    //отображение страницы
    expect(await driver.getCurrentUrl()).to.be.equal(
      "https://intershop5.skillbox.ru/product-category/catalog/books/"
    );

    //отображение заголовка
    const actualTitle = await driver.findElement(titleSectionLocator).getText();
    expect(await actualTitle.toLocaleLowerCase()).to.equal(
      `Книги`.toLocaleLowerCase()
    );
  });

  it.skip("выбор товара из раздела 'распродажа'", async function () {
    await driver.get("https://intershop5.skillbox.ru/");

    const firstSaleCardLocator = By.css(
      "#accesspress_store_product-2 div .slick-track >:nth-child(5)"
    ); // карточка товара
    const titleCardLocator = By.css(
      "#accesspress_store_product-2 div .slick-track >:nth-child(5) h3"
    ); // название товара

    const firstSaleCard = await driver.findElement(firstSaleCardLocator);

    // скролл
    await driver.executeScript(
      "arguments[0].scrollIntoView({block:'center'})",
      firstSaleCard
    );
    const titleCard = await driver.findElement(titleCardLocator).getText();
    await firstSaleCard.click();

    // ожидание загрузки страницы
    await waitForUrl(
      "https://intershop5.skillbox.ru/product/gibson-les-paul-studio-2018-vintage-sunburst/",
      15000
    );

    const titleProductLocator = By.css(
      ".woocommerce-breadcrumb.accesspress-breadcrumb span"
    );
    const titleProduct = await driver
      .findElement(titleProductLocator)
      .getText();

    expect(titleProduct.toLocaleLowerCase()).to.be.equal(
      "Электрогитара Gibson Les Paul Studio 2018 Vintage Sunburst 3".toLocaleLowerCase()
    );
  });
});
