const jsonPreview = document.getElementById('jsonPreview');

function refreshJsonPreview() {
  jsonPreview.value = JSON.stringify(globalConfigs, null, 2);
  jsonPreview.style.height = 'auto';
  jsonPreview.style.height = (jsonPreview.scrollHeight) + 'px';
}

function initJsonPreview() {
  jsonPreview.addEventListener('blur', (e) => {
    try {
      globalConfigs = JSON.parse(e.target.value);
    } catch (error) { }

    jsonPreview.style.height = 'auto';
    jsonPreview.style.height = (jsonPreview.scrollHeight) + 'px';
  });
}

initJsonPreview();
