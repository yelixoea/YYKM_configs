const messageToast = document.getElementById('messageToast');

function showMessage(text, type = 'info', params = {}) {
  const messageEl = document.createElement('div');
  messageEl.className = 'bg-black/70 text-white px-8 py-4 rounded-lg shadow-lg whitespace-normal break-words max-w-sm w-fit';
  if (type === 'error') {
    messageEl.classList.add('bg-red-500');
  }
  messageEl.textContent = t(text, params);
  messageToast.appendChild(messageEl);

  let timeout = 1500;
  if (type === 'error') {
    timeout = 3000;
  }
  setTimeout(() => {
    messageEl.remove();
  }, timeout);
}
