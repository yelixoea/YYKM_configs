const downloadLogsBtn = document.getElementById('downloadLogsBtn');

function initLog() {
  downloadLogsBtn.addEventListener('click', async () => {
    const filename = `YYKM_logs_${Number(new Date())}.txt`;

    const a = document.createElement('a');
    a.href = `${baseServer}/api/logs?filename=${encodeURIComponent(filename)}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showMessage('downloadLogsSuccess', 'info');
  })
}

initLog();
