let globalConfigs = {}

async function loadConfigs() {
  const response = await fetch(`${baseServer}/api/configs/all`, {
    method: 'GET',
    headers: { 'Accept': 'application/json', },
  });

  if (!response.ok) {
    throw new Error(response.status);
  }

  globalConfigs = await response.json();
}

async function saveConfigs() {
  const response = await fetch(`${baseServer}/api/configs/all`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(globalConfigs),
  });

  if (!response.ok) {
    throw new Error(response.status);
  }
}

function initConfigs() {
  const refreshBtn = document.getElementById('refreshBtn');
  refreshBtn.addEventListener('click', async () => {
    try {
      showLoading();
      await loadConfigs();
      selectConfigGroup(currentConfigGroupIndex);
      refreshJsonPreview();
      hideLoading();
      showMessage('configsRefreshed', 'info');
    } catch (error) {
      console.error('Error refreshing configs:', error);
      hideLoading();
      showMessage('configsRefreshFailed', 'error', { message: error.message });
    }
  });

  const saveBtn = document.getElementById('saveBtn');
  saveBtn.addEventListener('click', async () => {
    try {
      showLoading();
      await saveConfigs();
      hideLoading();
      showMessage('configsSaved', 'info');
    } catch (error) {
      console.error('Error saving configs:', error);
      hideLoading();
      showMessage('configsSaveFailed', 'error', { message: error.message });
    }
  });
}

async function initConfigsData() {
  showLoading();
  initConfigs();
  await loadConfigs();
  generateConfigGroups();
  selectConfigGroup(currentConfigGroupIndex)
  refreshJsonPreview();
  hideLoading();
}

initConfigsData();
