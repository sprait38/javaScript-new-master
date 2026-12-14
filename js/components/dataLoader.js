export async function loadProducts() {
  try {
    const response = await fetch('data/data.json');
    if (!response.ok) throw new Error('Ошибка загрузки данных');
    return await response.json();
  } catch (error) {
    console.error('loadProducts error:', error);
    return [];
  }
}