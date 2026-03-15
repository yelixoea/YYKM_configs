const messageToast = document.getElementById('messageToast');

function showMessage(text, type = 'info', params = {}) {
  const alertEl = document.createElement('div');
  alertEl.className = `alert alert-${type} shadow-lg whitespace-normal break-words max-w-md w-fit gap-0`;
  alertEl.innerHTML = `<span data-i18n="${text}">${t(text, params)}</span>`;
  messageToast.appendChild(alertEl);
  setTimeout(() => {
    alertEl.remove();
  }, 3000);
}
