const channelSourceNameInput = document.getElementById('channelSourceNameInput');
const channelSourceUriInput = document.getElementById('channelSourceUriInput');
const channelSourceFileInput = document.getElementById('channelSourceFileInput');
const channelSourceCacheTimeInput = document.getElementById('channelSourceCacheTimeInput');
const channelSourceEpgUriInput = document.getElementById('channelSourceEpgUriInput');
const channelSourceUaInput = document.getElementById('channelSourceUaInput');
const channelSourceVideoPlayerUaInput = document.getElementById('channelSourceVideoPlayerUaInput');
const channelSourceProxyInput = document.getElementById('channelSourceProxyInput');
const channelSourceVideoPlayerProxyInput = document.getElementById('channelSourceVideoPlayerProxyInput');
const addChannelSourceBtn = document.getElementById('addChannelSourceBtn');
const addChannelSourceAdvancedSettings = document.getElementById('addChannelSourceAdvancedSettings');
const addChannelSourceAdvancedSettingsToggle = document.getElementById('addChannelSourceAdvancedSettingsToggle');

function initAddChannelSource() {
  addChannelSourceBtn.addEventListener('click', async () => {
    let name = channelSourceNameInput.value.trim();
    const uri = channelSourceUriInput.value.trim();
    const cacheTime = parseInt(channelSourceCacheTimeInput.value) ?? 6;
    const epgUri = channelSourceEpgUriInput.value.trim();
    const ua = channelSourceUaInput.value.trim();
    const videoPlayerUa = channelSourceVideoPlayerUaInput.value.trim();
    const proxy = channelSourceProxyInput.value.trim();
    const videoPlayerProxy = channelSourceVideoPlayerProxyInput.value.trim();

    if (!name) {
      let i = globalConfigs.channelSourceList ? globalConfigs.channelSourceList.length + 1 : 1;
      while (true) {
        const defaultName = t('channelSource') + i;
        if (!globalConfigs.channelSourceList?.find(s => s.name === defaultName)) {
          name = defaultName;
          break;
        }
        i++;
      }
    }

    if (!name || !uri) {
      showMessage('channelSourceParamsMissing', 'error');
      return;
    }

    let specParams = {};
    if (cacheTime == 0) {
      specParams['cache-time'] = 0;
    } else if (cacheTime <= -1) {
      specParams['cache-time'] = -1;
    } else {
      specParams['cache-time'] = cacheTime;
    }

    if (ua) {
      specParams['ua'] = ua;
    }

    if (videoPlayerUa) {
      specParams['vp-ua'] = videoPlayerUa;
    }

    if (proxy) {
      specParams['proxy'] = proxy;
    }

    if (videoPlayerProxy) {
      specParams['vp-proxy'] = videoPlayerProxy;
    }

    const fullUri = buildUriSpec(uri, specParams);

    const source = {
      name: name,
      uri: fullUri,
      epgUriList: epgUri ? [epgUri] : [],
    }

    try {
      showLoading();
      await loadConfigs();
      globalConfigs.channelSourceList = [...globalConfigs.channelSourceList, source];
      await saveConfigs();
      showMessage('addChannelSourceSuccess', 'info');
    } catch (error) {
      console.error('Error adding source:', error);
      showMessage('addChannelSourceFailed', 'error', { message: error.message });
      return;
    } finally {
      hideLoading();
    }
  });

  channelSourceFileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        showLoading();
        const formData = new FormData();
        formData.append('file', file);
        const response = await fetch(`${baseServer}/api/upload/file`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error(response.status);
        }

        const filePath = await response.text();
        channelSourceUriInput.value = `file://${filePath}`;

        showMessage('uploadChannelSourceFileSuccess', 'info');
      } catch (error) {
        console.error('Error uploading source file:', error);
        showMessage('uploadChannelSourceFileFailed', 'error', { message: error.message });
      } finally {
        hideLoading();
        channelSourceFileInput.value = '';
      }
    }
  });

  addChannelSourceAdvancedSettingsToggle.addEventListener('click', () => {
    addChannelSourceAdvancedSettings.classList.toggle('hidden');
  });
}

initAddChannelSource();
