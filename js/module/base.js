const baseServer = (location.search.match(/[\?&]server=([^&]+)/)?.[1] || '').replace(/\/+$/, '');

function checkServerReachable() {
  return new Promise((resolve) => {
    fetch(`${baseServer}/api/configs/all`)
      .then(response => resolve(response.ok))
      .catch(() => resolve(false));

    setTimeout(() => resolve(false), 1000);
  });
}

async function initBase() {
  const serverReachable = await checkServerReachable();
  if (!serverReachable) {
    hideLoading();
    showMessage('serverUnreachable', 'error');
    selectMenu('discovery');
  }
}

initBase();
