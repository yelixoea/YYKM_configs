const startupProgramTypeInput = document.getElementById('startupProgramTypeInput');
const startupProgramNameInput = document.getElementById('startupProgramNameInput');
const startupProgramUriInput = document.getElementById('startupProgramUriInput');
const startupProgramFileInput = document.getElementById('startupProgramFileInput');
const startupProgramArgsInput = document.getElementById('startupProgramArgsInput');
const addStartupProgramBtn = document.getElementById('addStartupProgramBtn');

function initAddStartupProgram() {
  addStartupProgramBtn.addEventListener('click', async () => {
    const type = startupProgramTypeInput.value;
    const name = startupProgramNameInput.value.trim();
    const uri = startupProgramUriInput.value.trim();
    const args = startupProgramArgsInput.value.trim();

    if (!type || !name || !uri) {
      showMessage('startupProgramParamsMissing', 'error');
      return;
    }

    let scheme = '';
    if (type === 'native') {
      scheme = 'native';
    } else if (type === 'linux') {
      scheme = 'linux';
    }

    const program = {
      name: name,
      uri: `${scheme}://${uri}`,
      args: args ? [args] : [],
    }

    try {
      showLoading();
      await loadConfigs();
      globalConfigs.startupPrograms = [...globalConfigs.startupPrograms, program];
      await saveConfigs();
      showMessage('addStartupProgramSuccess', 'info');
    } catch (error) {
      console.error('Error adding startup program:', error);
      showMessage('addStartupProgramFailed', 'error', { message: error.message });
      return;
    }
    finally {
      hideLoading();
    }
  });

  startupProgramFileInput.addEventListener('change', async (e) => {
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
        startupProgramUriInput.value = `file://${filePath}`;

        showMessage('uploadStartupProgramFileSuccess', 'info');
      } catch (error) {
        console.error('Error uploading startup program file:', error);
        showMessage('uploadStartupProgramFileFailed', 'error', { message: error.message });
      } finally {
        hideLoading();
        startupProgramFileInput.value = '';
      }
    }
  });
}

initAddStartupProgram();
