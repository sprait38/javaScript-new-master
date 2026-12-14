export function initTooltips() {
  if (typeof tippy === 'undefined') {
    console.warn('Tippy.js не загружен');
    return;
  }

  document.querySelectorAll('.tooltip__btn').forEach(btn => {
    if (btn._tippy) return;

    const tooltip = btn.closest('.tooltip');
    if (!tooltip) return;

    const contentElement = tooltip.querySelector('.tooltip__content');
    if (!contentElement) return;

    const contentHTML = contentElement.innerHTML;
    contentElement.remove();

    tippy(btn, {
      content: contentHTML,
      allowHTML: true,
      placement: 'top',
      theme: 'lightwhite',
      interactive: true,
      trigger: 'mouseenter',
      hideOnClick: 'toggle',
      maxWidth: 400,
    });
  });
}