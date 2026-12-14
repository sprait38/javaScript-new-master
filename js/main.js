import { initBurgerMenu } from './components/burgerMenu.js';
import { initLocation } from './components/location.js';
import { loadProducts } from './components/dataLoader.js';
import { renderProducts } from './components/renderProducts.js';
import { initFilters, filterProducts, updateFilterCounts } from './components/filters.js';
import { sortProducts } from './components/sort.js';
import { initCart, addToCart } from './components/cart.js';
import { initAccordion } from './components/accordion.js';
import { initSlider } from './components/slider.js';
import { initForm } from './components/form.js';
import { initPagination } from './components/pagination.js';
import { initTooltips } from './components/tooltips.js';    

window.addEventListener('DOMContentLoaded', async () => {
  initBurgerMenu();
  initLocation();
  initAccordion();
  initForm();
  initCart();

  const products = await loadProducts();
  if (!products.length) {
    console.error('Не удалось загрузить товары');
    return;
  }

  let paginationController = null;

  function updateCatalog() {
    const form = document.querySelector('.catalog-form');
    const statusRadio = form?.querySelector('.custom-radio__field:checked');
    const status = statusRadio ? statusRadio.value : 'all-item';

    const productsByStatus =
      status === 'instock'
        ? products.filter((p) =>
            Object.values(p.availability || {}).some((count) => count > 0)
          )
        : products;

    updateFilterCounts(productsByStatus);

    const filtered = filterProducts(products);

    const sortValue = document.querySelector('.catalog__sort-select')?.value;
    const sorted = sortProducts([...filtered], sortValue);

    if (paginationController) {
      paginationController.update(sorted);
    } else {
      renderProducts(sorted);
      initTooltips();
    }
  }

  const sortSelect = document.querySelector('.catalog__sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', updateCatalog);
  }

  initFilters(updateCatalog);

  paginationController = initPagination((pageProducts) => {
    renderProducts(pageProducts);
    initTooltips();
  });


  initSlider(products);

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart');
    if (addBtn) {
      e.preventDefault();
      const id = Number(addBtn.dataset.id);
      const product = products.find(p => p.id === id);
      if (product) addToCart(product);
    }
  });

  updateCatalog();
});