export function initContactForm() {
  const form = document.querySelector('#contact-form');

  if (!form) return;

  const statusElement = form.querySelector('#contact-form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    setButtonLoading(submitButton, true);
    showStatus(statusElement, '');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      showStatus(statusElement, 'Dziękujemy! Twoja wiadomość została wysłana. Skontaktujemy się wkrótce.', 'success');
      form.reset();
    } catch (error) {
      const message = error instanceof TypeError
        ? 'Problem z połączeniem internetowym. Sprawdź sieć i spróbuj ponownie.'
        : 'Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie lub zadzwoń do nas.';
      showStatus(statusElement, message, 'error');
    } finally {
      setButtonLoading(submitButton, false, originalText);
    }
  });
}

function setButtonLoading(button, isLoading, originalText = '') {
  button.textContent = isLoading ? 'Wysyłanie...' : originalText;
  button.disabled = isLoading;
  button.classList.toggle('opacity-75', isLoading);
  button.classList.toggle('cursor-not-allowed', isLoading);
}

const statusStyles = {
  success: 'border-brand-green/40 bg-brand-green/10 text-brand-green',
  error: 'border-red-500/40 bg-red-500/10 text-red-400',
};

function showStatus(container, message, type) {
  if (!container) {
    if (message) alert(message);
    return;
  }

  if (!message) {
    container.replaceChildren();
    return;
  }

  const messageElement = document.createElement('p');
  messageElement.className = `rounded-xl border px-4 py-3 text-sm ${statusStyles[type]}`;
  messageElement.textContent = message;
  container.replaceChildren(messageElement);
}
