export function sortProducts(products, sortValue) {
  const sorted = [...products];
  switch (sortValue) {
    case 'price-min':
      sorted.sort((a, b) => a.price.new - b.price.new);
      break;
    case 'price-max':
      sorted.sort((a, b) => b.price.new - a.price.new);
      break;
    case 'rating-max':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      sorted.sort((a, b) => a.id - b.id);
  }
  return sorted;
}