const CITY_NAMES = {
  moscow: 'Москва',
  orenburg: 'Оренбург',
  saintPetersburg: 'Санкт-Петербург',
};

export function renderProductCard(product, isSmall = false) {
  const { id, name, price, image, availability } = product;

  const oldPrice = price?.old ? price.old.toLocaleString('ru-RU') : '';
  const newPrice = price?.new?.toLocaleString('ru-RU') ?? '';

  const availabilityData = availability && typeof availability === 'object' ? availability : {};

  const tooltipList = Object.entries(availabilityData)
    .map(([city, count]) => {
      const cityName = CITY_NAMES[city] || city;
      return `<li class="tooltip__item"><span class="tooltip__text">${cityName}: <span class="tooltip__count">${count}</span></span></li>`;
    })
    .join('');

  return `
    <div class="product-card ${isSmall ? 'product-card--small' : ''}">
      <div class="product-card__visual">
        <img class="product-card__img" src="${image}" height="${isSmall ? '344' : '436'}" width="290" alt="${name}">
        <div class="product-card__more">
          <a href="#" class="product-card__link btn btn--icon add-to-cart" data-id="${id}">
            <span class="btn__text">В корзину</span>
            <svg width="24" height="24" aria-hidden="true">
              <use xlink:href="images/sprite.svg#icon-basket"></use>
            </svg>
          </a>
          <a href="#" class="product-card__link btn btn--secondary">
            <span class="btn__text">Подробнее</span>
          </a>
        </div>
      </div>
      <div class="product-card__info">
        <h2 class="product-card__title">${name}</h2>
        ${oldPrice ? `<span class="product-card__old"><span class="product-card__old-number">${oldPrice}</span><span class="product-card__old-add">₽</span></span>` : ''}
        <span class="product-card__price"><span class="product-card__price-number">${newPrice}</span><span class="product-card__price-add">₽</span></span>
        <div class="product-card__tooltip tooltip" data-id="${id}">
          <button class="tooltip__btn" aria-label="Показать подсказку">
            <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
              <use xlink:href="images/sprite.svg#icon-i"></use>
            </svg>
          </button>
          <div class="tooltip__content">
            <span class="tooltip__text">Наличие товара по городам:</span>
            <ul class="tooltip__list">${tooltipList}</ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderProducts(products) {
  const catalogList = document.querySelector('.catalog__list');
  if (!catalogList) return;

  // Уничтожаем старые тултипы, чтобы не копить их в DOM при перерисовке
  catalogList.querySelectorAll('.tooltip__btn').forEach((btn) => {
    if (btn._tippy) btn._tippy.destroy();
  });

  if (products.length === 0) {
    catalogList.innerHTML = '<li class="catalog__item">Товары не найдены</li>';
    return;
  }

  catalogList.innerHTML = products.map((p) => renderProductCard(p)).join('');
}