const uriConfigModal = document.getElementById('uriConfigModal');
const uriConfigRawUriInput = document.getElementById('uriConfigRawUriInput');
const uriConfigContent = document.getElementById('uriConfigContent');
const uriConfigConfirmBtn = document.getElementById('uriConfigConfirmBtn');
const uriConfigCancelBtn = document.getElementById('uriConfigCancelBtn');
let uriConfigOnUriChanged = null;
let uriConfigParams = {};

function showUriConfig(specParams, uri, onUriChanged) {
  const { raw, params } = parseUriSpec(uri);
  uriConfigParams = params;
  uriConfigOnUriChanged = onUriChanged;

  uriConfigModal.classList.remove('hidden');

  uriConfigRawUriInput.value = raw || '';
  uriConfigContent.innerHTML = '';

  specParams.forEach(key => {
    const paramDiv = document.createElement('div');
    paramDiv.className = 'form-control';
    uriConfigContent.appendChild(paramDiv);

    const title = document.createElement('label');
    title.className = 'title';
    title.textContent = t(`specParam_${key}`);
    title.dataset.i18n = `specParam_${key}`;
    paramDiv.appendChild(title);

    const desc = document.createElement('label');
    desc.className = 'desc';
    desc.textContent = t(`specParam_${key}Desc`);
    desc.dataset.i18n = `specParam_${key}Desc`;
    paramDiv.appendChild(desc);

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input input-bordered';
    input.value = params[key] ?? '';
    input.addEventListener('input', (e) => {
      const value = e.target.value.trim();
      params[key] = value;
    });
    paramDiv.appendChild(input);
  });

  document.body.style.overflow = 'hidden';
}

function initUriConfig() {
  uriConfigConfirmBtn.addEventListener('click', () => {
    const newUri = buildUriSpec(uriConfigRawUriInput.value.trim(), uriConfigParams);
    uriConfigOnUriChanged(newUri);
    uriConfigModal.classList.add('hidden');
  });

  uriConfigCancelBtn.addEventListener('click', () => {
    uriConfigModal.classList.add('hidden');
    uriConfigOnUriChanged = null;
    uriConfigParams = {};
    document.body.style.overflow = '';
  });
}

initUriConfig();
