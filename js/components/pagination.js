export function initPagination(renderCallback) {
  const ITEMS_PER_PAGE = 9;
  let products = [];
  let currentPage = 1;
  let totalPages = 0;
  const container = document.querySelector('.catalog__pagination');
  if (!container) return null;

  function renderPagination() {
    if (totalPages <= 1) {
      container.innerHTML = '';
      return;
    }

    let html = '';
    for (let i = 1; i <= totalPages; i++) {
      html += `<li class="catalog__pagination-item">
        <button class="catalog__pagination-link ${i === currentPage ? 'catalog__pagination-link--active' : ''}" data-page="${i}">${i}</button>
      </li>`;
    }
    container.innerHTML = html;

    container.querySelectorAll('.catalog__pagination-link').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const page = Number(btn.dataset.page);
        if (page !== currentPage) {
          currentPage = page;
          updatePage();
          renderPagination();
        }
      });
    });
  }

  function updatePage() {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    renderCallback(products.slice(start, end));
  }

  function update(newProducts) {
    products = newProducts;
    totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
    currentPage = 1;
    renderPagination();
    updatePage();
  }

  return { update };
}