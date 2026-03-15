const loadingIndicator = document.getElementById('loadingIndicator');

function showLoading() {
  loadingIndicator.classList.remove('hidden');
}

function hideLoading() {
  loadingIndicator.classList.add('hidden');
}
