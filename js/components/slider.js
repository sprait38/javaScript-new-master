import { renderProductCard } from './renderProducts.js';

export function initSlider(products) {
  if (typeof Swiper === 'undefined' || !document.querySelector('.day-products__slider')) {
    return;
  }

  const sliderWrapper = document.querySelector('.day-products__list');
  if (!sliderWrapper) return;

  const dayProducts = products.filter((p) => p.goodsOfDay);
  sliderWrapper.innerHTML = dayProducts.map((product) => createSlide(product)).join('');

  new Swiper('.day-products__slider', {
    slidesPerView: 4,
    spaceBetween: 20,
    navigation: {
      prevEl: '.day-products__navigation-btn--prev',
      nextEl: '.day-products__navigation-btn--next',
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
  });
}

function createSlide(product) {
  return `
    <li class="day-products__item swiper-slide">
      ${renderProductCard(product, true)}
    </li>
  `;
}