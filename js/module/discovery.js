const discoveryListEl = document.getElementById('discoveryList');
const discoverDevicesBtn = document.getElementById('discoverDevicesBtn');
const discoveryIpStartInput = document.getElementById('discoveryIpStartInput');
let discoveryInProgress = false;

async function fetchWithTimeout(url, timeout = 500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (e) {
    clearTimeout(id);
    throw e;
  }
}

async function startDiscovery() {
  const ipStart = discoveryIpStartInput.value.trim();
  if (!/^(\d{1,3}\.)(\d{1,3}\.)(\d{1,3})$/.test(ipStart)) {
    showMessage('discoveryInvalidIpStart', 'error');
    return;
  }
  const workers = 10;
  const total = 254;
  let completed = 0;

  async function worker(start) {
    for (let i = start; i <= 254; i += workers) {
      const ip = `${ipStart}.${i}`;
      const url = `http://${ip}:10481/api/sync/data`;

      try {
        const res = await fetchWithTimeout(url, 1000);
        if (!res.ok) continue;

        const data = await res.json();

        const li = document.createElement('li');
        li.className = 'card bg-base-200 p-4';
        li.innerHTML = `
              <div class="flex items-center justify-between">
                <div class="flex flex-col">
                  <div class="font-mono mb-1">
                    <span class="text-blue-600">${ip}</span>
                  </div>
                  <span>${data.syncFrom || 'Unknown Device'} ${data.version ? `v${data.version}` : ''}</span>
                </div>
                <a href="${`${location.origin}?server=http://${ip}:10481`}" target="_blank" class="text-blue-600 underline" data-i18n="discoveryOpenDevice">${t('discoveryOpenDevice')}</a>
              </div>
            `;
        discoveryListEl.appendChild(li);
      } catch { }
      finally {
        completed++;
        discoverDevicesBtn.textContent = t('discoveryProcess', { count: completed, total });
      }
    }
  }

  if (discoveryInProgress) return;
  discoveryInProgress = true;
  discoveryListEl.innerHTML = '';
  discoverDevicesBtn.textContent = t('discoveryProcess', { count: 0, total });

  const tasks = [];
  for (let i = 1; i <= workers; i++) {
    await new Promise(resolve => setTimeout(resolve, 100 * i));
    tasks.push(worker(i));
  }
  await Promise.all(tasks);

  showMessage('discoveryCompleted', 'info');
  discoverDevicesBtn.textContent = t('discoverDevices');
  discoveryInProgress = false;
}

function initDiscovery() {
  discoverDevicesBtn.addEventListener('click', () => {
    startDiscovery()
  });
}

initDiscovery();
