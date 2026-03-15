const apiList = [
  {
    method: 'GET',
    url: '/api/configs/all',
    desc: 'apiGetAllConfigs',
  },
  {
    method: 'POST',
    url: '/api/configs/all',
    desc: 'apiUpdateAllConfigs',
  },
  {
    method: 'GET',
    url: '/api/configs/{key}?value={value}',
    desc: 'apiGetOrUpdateConfig',
  },
  {
    method: 'POST',
    url: '/api/push',
    desc: 'apiPushArg',
  },
  {
    method: 'GET',
    url: '/api/sync/data',
    desc: 'apiGetSyncData',
  },
  {
    method: 'GET',
    url: '/api/logs',
    desc: 'apiDownloadLogs',
  },
  {
    method: 'POST',
    url: '/api/upload/file',
    desc: 'apiUploadFile',
  },
  {
    method: 'POST',
    url: '/api/upload/apk',
    desc: 'apiUploadApk',
  },
  {
    method: 'GET',
    url: '/api/services',
    desc: 'apiGetServices',
  },
  {
    method: 'POST',
    url: '/api/services/register',
    desc: 'apiRegisterService',
  },
]

const apiListEl = document.getElementById('apiList');

function initApiList() {
  apiList.forEach(api => {
    const li = document.createElement('li');
    li.className = 'card bg-base-200 p-4';
    li.innerHTML = `
          <div class="font-mono mb-1 flex items-center gap-2">
            <span class="font-bold w-8">${api.method}</span>
            <span class="text-blue-600">${api.url}</span>
          </div>
          <div data-i18n="${api.desc}">${t(api.desc)}</div>
        `;
    apiListEl.appendChild(li);
  });
}

initApiList();
