const exportBackupBtn = document.getElementById('exportBackupBtn');
const importBackupInput = document.getElementById('importBackupInput');

function initBackup() {
  exportBackupBtn.addEventListener('click', async () => {
    try {
      showLoading();
      const response = await fetch(`${baseServer}/api/sync/data?all=true`, {
        method: 'GET',
        headers: { 'Accept': 'application/json', },
      });

      if (!response.ok) {
        throw new Error(response.status);
      }

      const syncData = await response.json();

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(syncData, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", `YYKM_backup_${Number(new Date())}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
    } catch (error) {
      console.error('Error exporting backup:', error);
      showMessage('backupDataExportFailed', 'error', { message: error.message });
    } finally {
      hideLoading();
    }
  });

  importBackupInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          globalConfigs = {
            ...globalConfigs,
            ...(data.configs ?? data)
          };
          selectMenu('json');
          showMessage('backupDataImportSuccess', 'info');
        } catch (error) {
          console.error('Error importing backup:', error);
          showMessage('backupDataImportFailed', 'error', { message: error.message });
        }
        importBackupInput.value = '';
      };
      reader.readAsText(file);
    }
  });
}

initBackup();
