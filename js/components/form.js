export function initForm() {
  const form = document.querySelector('.questions__form');
  if (!form || typeof window.JustValidate === 'undefined') return;

  const validator = new window.JustValidate(form, {
    validateBeforeSubmitting: true,
  });

  validator
    .addField('#name', [
      { rule: 'required', errorMessage: 'Введите имя' },
      { rule: 'minLength', value: 2, errorMessage: 'Минимум 2 символа' },
    ])
    .addField('#email', [
      { rule: 'required', errorMessage: 'Введите email' },
      { rule: 'email', errorMessage: 'Некорректный email' },
    ])
    .addField('#agree', [{ rule: 'required', errorMessage: 'Необходимо согласие' }]);

  validator.onSuccess(async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        showMessage('Заявка успешно отправлена!');
        form.reset();
        if (typeof validator.refresh === 'function') {
          validator.refresh();
        }
      } else {
        showMessage('Ошибка отправки. Попробуйте позже.');
      }
    } catch (error) {
      showMessage('Ошибка соединения.');
    }
  });
}

let messageTimer = null;

function showMessage(text) {
  let message = document.querySelector('.message');

  if (!message) {
    message = document.createElement('div');
    message.className = 'message';
    message.innerHTML = `
      <div class="message__content">
        <span class="message__text"></span>
        <button class="message__close" type="button" aria-label="Закрыть">
          <svg width="24" height="24" aria-hidden="true">
            <use xlink:href="images/sprite.svg#icon-close"></use>
          </svg>
        </button>
      </div>
    `;
    document.body.appendChild(message);

    const closeBtn = message.querySelector('.message__close');
    closeBtn.addEventListener('click', () => {
      clearTimeout(messageTimer);
      message.remove();
    });
  }

  const textSpan = message.querySelector('.message__text');
  if (textSpan) textSpan.textContent = text;
  message.style.display = 'flex';

  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => message.remove(), 3000);
}