const pushArgInput = document.getElementById('pushArg');
const pushBtn = document.getElementById('pushBtn');
const pushApkBtn = document.getElementById('pushApkBtn');
const pushApkInput = document.getElementById('pushApkInput');

function initPush() {
  pushArgInput.value = decodeURIComponent(location.search.match(/[\?&]value=([^&]+)/)?.[1] || '');
  pushArgInput.addEventListener('input', (e) => {
    pushArgInput.style.height = 'auto';
    pushArgInput.style.height = (pushArgInput.scrollHeight) + 'px';
  });

  pushArgInput.style.height = 'auto';
  pushArgInput.style.height = (pushArgInput.scrollHeight) + 'px';

  pushBtn.addEventListener('click', async () => {
    try {
      showLoading();
      const response = await fetch(`${baseServer}/api/push`, {
        method: 'POST',
        body: pushArgInput.value,
      });

      if (!response.ok) {
        throw new Error(response.status);
      }

      showMessage('pushSuccess', 'info');
    } catch (error) {
      console.error('Error pushing config:', error);
      showMessage('pushFailed', 'error', { message: error.message });
    } finally {
      hideLoading();
    }
  });

  pushApkBtn.addEventListener('click', () => {
    pushApkInput.click();
  });

  pushApkInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        showLoading();
        const formData = new FormData();
        formData.append('file', file);
        const response = await fetch(`${baseServer}/api/upload/apk`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error(response.status);
        }

        showMessage('pushSuccess', 'info');
      } catch (error) {
        console.error('Error pushing APK:', error);
        showMessage('pushFailed', 'error', { message: error.message });
      } finally {
        hideLoading();
        pushApkInput.value = '';
      }
    }
  });
}

initPush();
