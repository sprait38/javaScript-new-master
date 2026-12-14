export function updateFilterCounts(products) {
  const typeCounts = {
    pendant: 0,
    ceiling: 0,
    overhead: 0,
    point: 0,
    nightlights: 0,
  };
  let inStockCount = 0;

  products.forEach((product) => {
    const types = Array.isArray(product.type) ? product.type : [];
    types.forEach((t) => {
      if (Object.prototype.hasOwnProperty.call(typeCounts, t)) typeCounts[t]++;
    });

    const availability = product.availability || {};
    const hasStock = Object.values(availability).some((count) => count > 0);
    if (hasStock) inStockCount++;
  });

  document.querySelectorAll('.custom-checkbox').forEach((checkbox) => {
    const input = checkbox.querySelector('input');
    if (input && Object.prototype.hasOwnProperty.call(typeCounts, input.value)) {
      const countSpan = checkbox.querySelector('.custom-checkbox__count');
      if (countSpan) countSpan.textContent = typeCounts[input.value];
    }
  });

  // Сохраняем для дальнейшего использования (опционально)
  window.__filterCounts = { typeCounts, inStockCount, total: products.length };
}

export function filterProducts(products) {
  const form = document.querySelector('.catalog-form') || document;

  const selectedTypes = Array.from(
    form.querySelectorAll('.custom-checkbox__field:checked')
  ).map((cb) => cb.value);

  const statusRadio = form.querySelector('.custom-radio__field:checked');
  const status = statusRadio ? statusRadio.value : 'all-item';

  return products.filter((product) => {
    const types = Array.isArray(product.type) ? product.type : [];
    const typeMatch =
      selectedTypes.length === 0 || types.some((t) => selectedTypes.includes(t));

    let stockMatch = true;
    if (status === 'instock') {
      const availability = product.availability || {};
      stockMatch = Object.values(availability).some((count) => count > 0);
    }
    return typeMatch && stockMatch;
  });
}

export function initFilters(onFilterChange) {
  const form = document.querySelector('.catalog-form');
  if (!form) return;

  form.addEventListener('change', () => onFilterChange());

  // Событие reset срабатывает до фактического сброса значений,
  // поэтому пересчитываем каталог в следующем тике.
  form.addEventListener('reset', () => {
    setTimeout(() => onFilterChange(), 0);
  });
}