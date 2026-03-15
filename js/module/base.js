const baseServer = (location.search.match(/[\?&]server=([^&]+)/)?.[1] || '').replace(/\/+$/, '');

function isServerReachable() {
  return new Promise((resolve) => {
    fetch(`${baseServer}/api/configs/all`)
      .then(response => resolve(response.ok))
      .catch(() => resolve(false));

    setTimeout(() => resolve(false), 1000);
  });
}
