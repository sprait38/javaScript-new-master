export function initLocation() {
  const location = document.querySelector('.location');
  const cityBtn = location?.querySelector('.location__city');
  const sublist = location?.querySelector('.location__sublist');
  const sublinks = sublist?.querySelectorAll('.location__sublink');

  if (!location || !cityBtn || !sublist) return;

  const toggleMenu = (show) => {
    if (show) {
      cityBtn.classList.add('location__city--active');
    } else {
      cityBtn.classList.remove('location__city--active');
    }
  };

  cityBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu(!cityBtn.classList.contains('location__city--active'));
  });


  sublinks?.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cityName = link.textContent.trim();
      const nameSpan = cityBtn.querySelector('.location__city-name');
      if (nameSpan) nameSpan.textContent = cityName;
      toggleMenu(false);
    });
  });


  document.addEventListener('click', (e) => {
    if (!location.contains(e.target)) {
      toggleMenu(false);
    }
  });
}